<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1CalendarBoardWeek } from './index'
import { CalendarBoardWeekWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CalendarBoardWeekAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CalendarBoardWeekWikiStorybook"
    :component="D1CalendarBoardWeek"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render>
    <div style="height: 360px;">
        <D1CalendarBoardWeek view-date="2026-12-27" :start-hour="8" :end-hour="16" />
      </div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
