<script setup lang="ts" generic="Value extends string | number | boolean | undefined">
import DemoFlex from '../DemoFlex.vue'

defineProps<{
  label: string
  options: readonly Value[]
  testid: string
}>()

const model = defineModel<Value>()

const toText = (value: unknown): string => value === undefined ? 'default' : String(value)
</script>

<template>
  <DemoFlex>
    <span>{{ label }}:</span>
    <D1Button
      v-for="option in options"
      :key="toText(option)"
      :label="toText(option)"
      :selected="model === option"
      size="sm"
      outline
      :data-testid="`${testid}-${toText(option)}`"
      @click="model = option"
    />
  </DemoFlex>
</template>
