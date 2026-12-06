import { useSyncExternalStore } from 'react'

// One shared on/off switch, so the hero button, the overlay and the panel stay in step.
let enabled = false
const listeners = new Set<() => void>()

function emit() {
  document.documentElement.toggleAttribute('data-xray-mode', enabled)
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function setXRay(next: boolean) {
  if (next === enabled) return
  enabled = next
  emit()
}

const toggle = () => setXRay(!enabled)
const close = () => setXRay(false)

/** Whether X-ray mode is on, plus a toggle. Not saved: every visit starts with it off. */
export function useXRay() {
  const isOn = useSyncExternalStore(
    subscribe,
    () => enabled,
    () => false,
  )
  return { isOn, toggle, close }
}
