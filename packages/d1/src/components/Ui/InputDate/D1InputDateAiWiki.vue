<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1InputDate } from './index'
import { InputDateWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1InputDateAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="InputDateWikiStorybook"
    :component="D1InputDate"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
        <D1InputDate label="Date" today="2026-05-14" locale="en-GB" />
      </div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
