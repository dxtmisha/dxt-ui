<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1DatePicker } from './index'
import { DatePickerWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1DatePickerAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="DatePickerWikiStorybook"
    :component="D1DatePicker"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
        <D1DatePicker today="2026-05-14" locale="en-GB" />
      </div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
