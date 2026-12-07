<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  TableDesign,
  type TableEmits,
  type TableSlots
} from '@dxtmisha/constructor/Table'

import { D1ScrollSticky } from '../ScrollSticky'
import { D1TableRecord } from '../TableRecord'

import { defaults, type TableProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Table',
  inheritAttrs: false
})

const emits = defineEmits<TableEmits>()
const props = withDefaults(defineProps<TableProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-table': true,
    'd1-table--headerTop': props.headerTop,
    'd1-table--captionBottom': props.captionBottom,
    'd1-table--bleed': props.bleed
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new TableDesign(
  'd1.table',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      tableRecord: D1TableRecord,
      scrollSticky: D1ScrollSticky
    }
  }
)

const render = design.render()

defineSlots<TableSlots>()
defineExpose(design.expose())
</script>

<template>
  <render/>
</template>
