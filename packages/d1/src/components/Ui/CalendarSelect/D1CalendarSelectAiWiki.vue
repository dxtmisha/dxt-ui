<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1CalendarSelect } from './index'
import { CalendarSelectWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CalendarSelectAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CalendarSelectWikiStorybook"
    :component="D1CalendarSelect"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
        <D1CalendarSelect view-date="2026-05-01" today="2026-05-14" locale="en-GB" />
      </div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
