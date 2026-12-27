<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Calendar } from './index'
import { CalendarWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CalendarAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CalendarWikiStorybook"
    :component="D1Calendar"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
        <D1Calendar view-date="2026-05-01" today="2026-05-14" locale="en-GB" />
      </div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
