<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1CalendarEvent } from './index'
import { CalendarEventWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CalendarEventAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CalendarEventWikiStorybook"
    :component="D1CalendarEvent"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
