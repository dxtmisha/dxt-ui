<script setup lang="ts">
import { computed, mergeProps, useAttrs, useSlots, useTemplateRef } from 'vue'

import { ComponentStorage } from '../../classes/ComponentStorage'

import type { ComponentStorageReturn } from '../../types/componentStorageTypes'
import {
  ComponentStorageOutletDefaults,
  type ComponentStorageOutletEmits,
  type ComponentStorageOutletExpose,
  type ComponentStorageOutletProps,
  type ComponentStorageOutletSlots
} from './types'

defineOptions({
  name: 'ComponentStorageOutlet',
  inheritAttrs: false
})

const props = withDefaults(
  defineProps<ComponentStorageOutletProps>(),
  ComponentStorageOutletDefaults
)
defineEmits<ComponentStorageOutletEmits>()
defineSlots<ComponentStorageOutletSlots>()

const attrs = useAttrs()
const slots = useSlots()
const element = useTemplateRef<Element>('element')

/** Resolved component definition and merged default properties from `ComponentStorage` / Разрешённый компонент и объединённые свойства по умолчанию из `ComponentStorage` */
const resolved = computed<ComponentStorageReturn | undefined>(() => {
  if (props.name) {
    return ComponentStorage.get(props.name, props.props)
  }

  return undefined
})

/** Merged fallthrough attributes and resolved component properties / Объединённые внешние атрибуты и свойства разрешённого компонента */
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

defineExpose<ComponentStorageOutletExpose>({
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
