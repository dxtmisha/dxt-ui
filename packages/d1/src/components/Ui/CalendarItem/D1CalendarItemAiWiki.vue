<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1CalendarItem } from './index'
import { CalendarItemWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CalendarItemAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CalendarItemWikiStorybook"
    :component="D1CalendarItem"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
        <D1CalendarItem value="2026-05-14" label="14" aria-label="May 14, 2026" today />
      </div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
