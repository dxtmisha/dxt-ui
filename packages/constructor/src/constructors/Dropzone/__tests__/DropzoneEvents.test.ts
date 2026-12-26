import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { reactive } from 'vue'

import { DropzoneEvents } from '../DropzoneEvents'
import type { DropzoneProps } from '../props'

describe('DropzoneEvents', () => {
  describe('Initial state and event bindings', () => {
    it('should initialize with enter set to false and expose drag event handlers including onDragover', () => {
      const props = reactive<DropzoneProps>({})
      const events = new DropzoneEvents(props)

      expect(events.enter.value).toBe(false)

      const binds = events.binds
      expect(typeof binds.onDragenter).toBe('function')
      expect(typeof binds.onDragover).toBe('function')
      expect(typeof binds.onDragleave).toBe('function')
      expect(typeof binds.onDrop).toBe('function')
    })
  })

  describe('Drag-and-drop state transitions and default prevention', () => {
    it('should toggle enter to true on dragenter and dragover, prevent default on dragover, and reset on dragleave', () => {
      const props = reactive<DropzoneProps>({})
      const events = new DropzoneEvents(props)
      const preventDefault = vi.fn()
      const dragOverEvent = { preventDefault } as unknown as DragEvent

      ;(events.binds.onDragenter as (event?: DragEvent) => void)(dragOverEvent)
      expect(preventDefault).toHaveBeenCalledTimes(1)
      expect(events.enter.value).toBe(true)

      ;(events.binds.onDragleave as () => void)()
      expect(events.enter.value).toBe(false)

      ;(events.binds.onDragover as (event?: DragEvent) => void)(dragOverEvent)
      expect(preventDefault).toHaveBeenCalledTimes(2)
      expect(events.enter.value).toBe(true)

      ;(events.binds.onDragleave as () => void)()
      expect(events.enter.value).toBe(false)
    })

    it('should ignore non-file drags (e.g., plain text) and accept drags with Files type', () => {
      const props = reactive<DropzoneProps>({})
      const events = new DropzoneEvents(props)
      const preventText = vi.fn()
      const textDragEvent = {
        preventDefault: preventText,
        dataTransfer: { types: ['text/plain'] }
      } as unknown as DragEvent

      ;(events.binds.onDragenter as (event?: DragEvent) => void)(textDragEvent)
      ;(events.binds.onDragover as (event?: DragEvent) => void)(textDragEvent)
      expect(events.enter.value).toBe(false)
      expect(preventText).not.toHaveBeenCalled()

      const preventFiles = vi.fn()
      const fileDragEvent = {
        preventDefault: preventFiles,
        dataTransfer: { types: ['Files'] }
      } as unknown as DragEvent

      ;(events.binds.onDragenter as (event?: DragEvent) => void)(fileDragEvent)
      expect(events.enter.value).toBe(true)
      expect(preventFiles).toHaveBeenCalledTimes(1)
    })

    it('should prevent default on drop when interactive and reset enter to false', () => {
      const props = reactive<DropzoneProps>({})
      const events = new DropzoneEvents(props)
      const preventDefault = vi.fn()
      const dropEvent = { preventDefault } as unknown as DragEvent

      ;(events.binds.onDragenter as () => void)()
      expect(events.enter.value).toBe(true)

      ;(events.binds.onDrop as (event?: DragEvent) => void)(dropEvent)
      expect(preventDefault).toHaveBeenCalledTimes(1)
      expect(events.enter.value).toBe(false)
    })
  })

  describe('Disabled and readonly guards', () => {
    it('should ignore dragenter and dragover and skip preventDefault when disabled is true', () => {
      const props = reactive<DropzoneProps>({ disabled: true })
      const events = new DropzoneEvents(props)
      const preventDefault = vi.fn()
      const dragEvent = { preventDefault } as unknown as DragEvent

      ;(events.binds.onDragenter as () => void)()
      ;(events.binds.onDragover as (event?: DragEvent) => void)(dragEvent)
      ;(events.binds.onDrop as (event?: DragEvent) => void)(dragEvent)

      expect(events.enter.value).toBe(false)
      expect(preventDefault).not.toHaveBeenCalled()
    })

    it('should ignore dragenter and dragover and skip preventDefault when readonly is true', () => {
      const props = reactive<DropzoneProps>({ readonly: true })
      const events = new DropzoneEvents(props)
      const preventDefault = vi.fn()
      const dragEvent = { preventDefault } as unknown as DragEvent

      ;(events.binds.onDragenter as () => void)()
      ;(events.binds.onDragover as (event?: DragEvent) => void)(dragEvent)
      ;(events.binds.onDrop as (event?: DragEvent) => void)(dragEvent)

      expect(events.enter.value).toBe(false)
      expect(preventDefault).not.toHaveBeenCalled()
    })

    it('should still reset active enter state on dragleave or drop if disabled changes dynamically', () => {
      const props = reactive<DropzoneProps>({ disabled: false })
      const events = new DropzoneEvents(props)

      ;(events.binds.onDragenter as () => void)()
      expect(events.enter.value).toBe(true)

      props.disabled = true
      ;(events.binds.onDragleave as () => void)()
      expect(events.enter.value).toBe(false)

      props.disabled = false
      ;(events.binds.onDragenter as () => void)()
      expect(events.enter.value).toBe(true)

      props.readonly = true
      ;(events.binds.onDrop as () => void)()
      expect(events.enter.value).toBe(false)
    })
  })

  describe('Instance isolation', () => {
    it('should maintain independent enter state across multiple instances', () => {
      const first = new DropzoneEvents(reactive<DropzoneProps>({}))
      const second = new DropzoneEvents(reactive<DropzoneProps>({}))

      ;(first.binds.onDragenter as () => void)()

      expect(first.enter.value).toBe(true)
      expect(second.enter.value).toBe(false)
    })
  })
})
