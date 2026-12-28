<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1CalendarBoard } from './index'
import { CalendarBoardWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CalendarBoardAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CalendarBoardWikiStorybook"
    :component="D1CalendarBoard"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render>
    <D1CalendarBoard view="month" view-date="2026-12-27" />
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
