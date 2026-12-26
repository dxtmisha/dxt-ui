import { nextTick, ref } from 'vue'
import { vi } from 'vitest'

import type { ModelInclude } from '../../../classes/ModelInclude'
import type { SidebarAdaptive } from '../SidebarAdaptive'
import type { SidebarProps } from '../props'
import { SidebarState } from '../SidebarState'

/** Creates the state of the panel with controlled collaborators / Создаёт состояние панели с управляемыми зависимостями */
export const createState = (props: SidebarProps, mounted = true) => {
  const screen = ref(false)
  const emit = vi.fn()
  const isMounted = ref(mounted)
  const state = new SidebarState(
    props,
    () => ({ isStatic: () => screen.value }) as SidebarAdaptive,
    () => ({ emit }) as unknown as ModelInclude<boolean>,
    isMounted
  )

  return { state, screen, emit, isMounted, tick: () => nextTick() }
}
