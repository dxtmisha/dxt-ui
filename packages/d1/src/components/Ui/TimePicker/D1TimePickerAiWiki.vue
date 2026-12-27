<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1TimePicker } from './index'
import { TimePickerWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1TimePickerAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="TimePickerWikiStorybook"
    :component="D1TimePicker"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
        <D1TimePicker model-value="10:15" />
      </div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
