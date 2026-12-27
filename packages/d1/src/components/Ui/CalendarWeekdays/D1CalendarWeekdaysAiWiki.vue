<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1CalendarWeekdays } from './index'
import { CalendarWeekdaysWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CalendarWeekdaysAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CalendarWeekdaysWikiStorybook"
    :component="D1CalendarWeekdays"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
        <D1CalendarWeekdays locale="en-GB" weekday-format="short" />
      </div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
