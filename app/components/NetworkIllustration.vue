<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'

interface NetworkNode {
  id: string
  x: number
  y: number
  r: number
}
interface NetworkConnection {
  start: string
  end: string
}
interface PointerPosition {
  x: number
  y: number
}

const nodes: NetworkNode[] = [
  { id: 'a', x: 46, y: 86, r: 8 },
  { id: 'b', x: 180, y: 38, r: 12 },
  { id: 'c', x: 281, y: 130, r: 16 },
  { id: 'd', x: 407, y: 76, r: 9 },
  { id: 'e', x: 473, y: 200, r: 13 },
  { id: 'f', x: 365, y: 292, r: 9 },
  { id: 'g', x: 249, y: 294, r: 12 },
  { id: 'h', x: 122, y: 230, r: 16 },
  { id: 'i', x: 61, y: 325, r: 8 },
]
const connections: NetworkConnection[] = [
  { start: 'a', end: 'b' },
  { start: 'b', end: 'c' },
  { start: 'c', end: 'd' },
  { start: 'd', end: 'e' },
  { start: 'e', end: 'f' },
  { start: 'f', end: 'g' },
  { start: 'g', end: 'i' },
  { start: 'i', end: 'a' },
  { start: 'a', end: 'h' },
  { start: 'h', end: 'c' },
  { start: 'c', end: 'f' },
  { start: 'b', end: 'h' },
  { start: 'h', end: 'g' },
  { start: 'g', end: 'd' },
  { start: 'a', end: 'g' },
]

const svg = ref<SVGSVGElement | null>(null)
const nodesById = new Map(nodes.map((node) => [node.id, node]))
const positions = reactive<Record<string, PointerPosition>>(
  Object.fromEntries(nodes.map((node) => [node.id, { x: node.x, y: node.y }])),
)
const pointer = ref<PointerPosition | null>(null)
const positionFor = (id: string): PointerPosition => positions[id] ?? { x: 0, y: 0 }
const nodeFor = (id: string) => nodesById.get(id)
let animationFrame: number | undefined

const distanceToPointer = (node: NetworkNode) =>
  pointer.value
    ? Math.hypot(pointer.value.x - node.x, pointer.value.y - node.y)
    : Number.POSITIVE_INFINITY
const lineOpacity = (connection: NetworkConnection) => {
  if (!pointer.value) return 0.7
  const start = nodeFor(connection.start)
  const end = nodeFor(connection.end)
  const closest = Math.min(
    start ? distanceToPointer(start) : Infinity,
    end ? distanceToPointer(end) : Infinity,
  )
  const influence = Math.max(0, 1 - closest / 240)
  return 0.7 + influence * 0.3
}
const renderedConnections = computed(() =>
  connections.map((connection) => ({
    ...connection,
    startPosition: positionFor(connection.start),
    endPosition: positionFor(connection.end),
    opacity: lineOpacity(connection),
  })),
)

const targetFor = (node: NetworkNode): PointerPosition => {
  if (!pointer.value) {
    return { x: node.x, y: node.y }
  }
  const offsetX = pointer.value.x - node.x
  const offsetY = pointer.value.y - node.y
  const distance = Math.hypot(offsetX, offsetY)

  if (distance < 0.01 || distance >= 240) {
    return { x: node.x, y: node.y }
  }

  const influence = 1 - distance / 240
  const movement = Math.min(28 * influence, distance)

  return {
    x: node.x + (offsetX / distance) * movement,
    y: node.y + (offsetY / distance) * movement,
  }
}
const animate = () => {
  animationFrame = undefined
  let unsettled = false
  nodes.forEach((node) => {
    const current = positions[node.id]
    if (!current) return
    const target = targetFor(node)
    const deltaX = target.x - current.x
    const deltaY = target.y - current.y
    if (Math.abs(deltaX) > 0.04 || Math.abs(deltaY) > 0.04) unsettled = true
    current.x += deltaX * 0.14
    current.y += deltaY * 0.14
  })
  if (unsettled) animationFrame = window.requestAnimationFrame(animate)
}
const settle = () => {
  if (animationFrame === undefined) animationFrame = window.requestAnimationFrame(animate)
}
const updatePointer = (event: PointerEvent) => {
  if (
    event.pointerType !== 'mouse' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return
  }

  const element = svg.value
  const transform = element?.getScreenCTM()
  if (!element || !transform) return
  const point = element.createSVGPoint()
  point.x = event.clientX
  point.y = event.clientY
  const localPoint = point.matrixTransform(transform.inverse())
  pointer.value = { x: localPoint.x, y: localPoint.y }
  settle()
}
const clearPointer = () => {
  pointer.value = null
  settle()
}
let reducedMotion: MediaQueryList | undefined
const resetForReducedMotion = () => {
  if (!reducedMotion?.matches) return
  if (animationFrame !== undefined) window.cancelAnimationFrame(animationFrame)
  animationFrame = undefined
  pointer.value = null
  nodes.forEach((node) => {
    const current = positions[node.id]
    if (current) {
      current.x = node.x
      current.y = node.y
    }
  })
}
onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  reducedMotion.addEventListener('change', resetForReducedMotion)
})
onUnmounted(() => {
  reducedMotion?.removeEventListener('change', resetForReducedMotion)
  if (animationFrame !== undefined) window.cancelAnimationFrame(animationFrame)
})
</script>

<template>
  <div class="network-art" aria-label="Abstract network illustration" role="img">
    <svg
      ref="svg"
      viewBox="0 0 520 420"
      aria-hidden="true"
      @pointermove="updatePointer"
      @pointerleave="clearPointer"
      @pointercancel="clearPointer"
    >
      <defs>
        <linearGradient id="network-line" x1="0" x2="1">
          <stop offset="0" stop-color="currentColor" stop-opacity=".12" />
          <stop offset="1" stop-color="currentColor" stop-opacity=".75" />
        </linearGradient>
      </defs>
      <rect
        class="network-art__interaction"
        x="0"
        y="0"
        width="520"
        height="420"
        fill="transparent"
        pointer-events="all"
        aria-hidden="true"
      />
      <g class="network-art__lines" fill="none" stroke="url(#network-line)" stroke-width="1.5">
        <line
          v-for="(connection, index) in renderedConnections"
          :key="index"
          :x1="connection.startPosition.x"
          :y1="connection.startPosition.y"
          :x2="connection.endPosition.x"
          :y2="connection.endPosition.y"
          :stroke-opacity="connection.opacity"
        />
      </g>
      <g class="network-art__nodes">
        <circle
          v-for="node in nodes"
          :key="node.id"
          :cx="positionFor(node.id).x"
          :cy="positionFor(node.id).y"
          :r="node.r"
        />
      </g>
      <circle class="network-art__core" :cx="positionFor('c').x" :cy="positionFor('c').y" r="5" />
    </svg>
    <p>interfaces · systems · people</p>
  </div>
</template>
