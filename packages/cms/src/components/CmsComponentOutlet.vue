<script setup lang="ts">
import { computed, mergeProps, useAttrs, useSlots, useTemplateRef } from 'vue'
import { ComponentStorage, type ComponentStorageReturn } from '@dxtmisha/functional'

import type {
  CmsComponentOutletExpose,
  CmsComponentOutletProps,
  CmsComponentOutletSlots
} from '../types/cmsComponentOutletTypes'

defineOptions({
  name: 'CmsComponentOutlet',
  inheritAttrs: false
})

const props = defineProps<CmsComponentOutletProps>()
const attrs = useAttrs()
const slots = useSlots()
const element = useTemplateRef<Element>('element')

const resolved = computed<ComponentStorageReturn | undefined>(() => {
  if (props.name) {
    return ComponentStorage.get(props.name, props.props)
  }

  return undefined
})

const mergedProps = computed(() => mergeProps(
  attrs,
  resolved.value?.props ?? {}
))

/**
 * Returns the resolved component instance or DOM element.
 *
 * Возвращает экземпляр разрешённого компонента или DOM-элемент.
 * @returns component instance or DOM element / экземпляр компонента или DOM-элемент
 */
const getElement = <T = Element>(): T | undefined => {
  return (element.value ?? undefined) as T | undefined
}

defineSlots<CmsComponentOutletSlots>()
defineExpose<CmsComponentOutletExpose>({
  getElement
})
</script>

<template>
  <component
    :is="resolved.component"
    v-if="resolved"
    ref="element"
    v-bind="mergedProps"
  >
    <template
      v-for="(_, slotName) in slots"
      :key="slotName"
      #[slotName]="slotProps"
    >
      <slot
        :name="slotName"
        v-bind="slotProps ?? {}"
      />
    </template>
  </component>
  <slot v-else/>
</template>
