<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1CalendarBoardViews } from './index'
import { CalendarBoardViewsWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CalendarBoardViewsAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CalendarBoardViewsWikiStorybook"
    :component="D1CalendarBoardViews"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
