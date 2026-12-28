<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1CalendarBoardMonth } from './index'
import { CalendarBoardMonthWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CalendarBoardMonthAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CalendarBoardMonthWikiStorybook"
    :component="D1CalendarBoardMonth"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render>
    <D1CalendarBoardMonth view-date="2026-12-27" />
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
