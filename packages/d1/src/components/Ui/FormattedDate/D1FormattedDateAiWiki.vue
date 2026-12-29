<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1FormattedDate } from './index'
import { FormattedDateWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1FormattedDateAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="FormattedDateWikiStorybook"
    :component="D1FormattedDate"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
