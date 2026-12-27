<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1CalendarMultiple } from './index'
import { CalendarMultipleWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CalendarMultipleAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CalendarMultipleWikiStorybook"
    :component="D1CalendarMultiple"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
        <D1CalendarMultiple layout="desktop" view-date="2026-05-01" today="2026-05-14" locale="en-GB" />
      </div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
