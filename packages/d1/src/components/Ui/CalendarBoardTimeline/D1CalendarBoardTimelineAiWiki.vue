<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1CalendarBoardTimeline } from './index'
import { CalendarBoardTimelineWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CalendarBoardTimelineAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CalendarBoardTimelineWikiStorybook"
    :component="D1CalendarBoardTimeline"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
