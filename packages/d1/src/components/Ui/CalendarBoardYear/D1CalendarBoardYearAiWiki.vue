<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1CalendarBoardYear } from './index'
import { CalendarBoardYearWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CalendarBoardYearAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CalendarBoardYearWikiStorybook"
    :component="D1CalendarBoardYear"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render>
    <D1CalendarBoardYear view-date="2026-12-27" />
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
