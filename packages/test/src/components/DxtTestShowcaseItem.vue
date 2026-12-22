<script setup lang="ts">
import { computed } from 'vue'
import { isFilled, isFilledOrNumber } from '@dxtmisha/functional-basic'

import type {
  TestShowcaseItemProps,
  TestShowcaseItemSlots
} from '../types/showcaseTypes'

defineOptions({
  name: 'DxtTestShowcaseItem'
})

const props = defineProps<TestShowcaseItemProps>()
defineSlots<TestShowcaseItemSlots>()

/** Whether a non-empty label is provided / Задан ли непустой заголовок */
const hasLabel = computed<boolean>(() => isFilledOrNumber(props.label))

/** Whether a non-empty description is provided / Задано ли непустое описание */
const hasDescription = computed<boolean>(() => Boolean(props.description))

/** Whether header metadata should be rendered / Нужно ли отображать шапку с заголовком или описанием */
const hasHeader = computed<boolean>(() => hasLabel.value || hasDescription.value)

/** Formatted component name and props JSON text for the code block / Форматированный текст имени компонента и параметров для блока кода */
const codeText = computed<string>(() => {
  const parts: string[] = []

  if (isFilled(props.name)) {
    parts.push(`component: ${props.name}`)
  }

  if (isFilled(props.binds)) {
    parts.push(`props: ${JSON.stringify(props.binds, null, 2)}`)
  }

  return parts.join('\n')
})
</script>

<template>
  <div class="dxt-test-showcase-item">
    <div v-if="hasHeader" class="dxt-test-showcase-item__header">
      <div v-if="hasLabel" class="dxt-test-showcase-item__label">
        {{ label }}
      </div>
      <div v-if="hasDescription" class="dxt-test-showcase-item__description">
        {{ description }}
      </div>
    </div>

    <div class="dxt-test-showcase-item__preview">
      <component
        :is="component"
        v-if="component"
        v-bind="binds"
      />
      <slot v-else/>
    </div>

    <pre v-if="codeText" class="dxt-test-showcase-item__code">{{ codeText }}</pre>
  </div>
</template>

<style lang="scss">
@use "@dxtmisha/styles" as dxt;

.dxt-test-showcase-item {
  border-style: solid;
  border-width: 1px;
  border-color: oklch(92.8% 0.006 264.531);
  border-radius: 8px;
  overflow: hidden;

  &__header {
    @include dxt.flexStretchY;
    gap: 4px;

    @include dxt.paddingX(16px);
    @include dxt.paddingY(12px);

    border-bottom-style: solid;
    border-bottom-width: 1px;
    border-bottom-color: oklch(92.8% 0.006 264.531);
  }

  &__label {
    @include dxt.fontSize(14px);
    @include dxt.lineHeight(20px);
    font-weight: 500;
    color: oklch(21% 0.034 264.665);
  }

  &__description {
    @include dxt.fontSize(12px);
    @include dxt.lineHeight(16px);
    color: oklch(44.6% 0.03 256.802);
  }

  &__preview {
    @include dxt.paddingX(16px);
    @include dxt.paddingY(16px);
    background-color: oklch(98.5% 0.002 247.839);
  }

  &__code {
    margin: 0;
    @include dxt.paddingX(16px);
    @include dxt.paddingY(12px);

    @include dxt.fontSize(12px);
    @include dxt.lineHeight(16px);
    @include dxt.wrapAnywhere;

    color: oklch(27.8% 0.033 256.848);
    background-color: oklch(96.7% 0.003 264.542);
    border-top-style: solid;
    border-top-width: 1px;
    border-top-color: oklch(92.8% 0.006 264.531);

    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    white-space: pre-wrap;
  }
}
</style>
