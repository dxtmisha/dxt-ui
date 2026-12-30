<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1FormattedFileSize } from './index'
import { FormattedFileSizeWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1FormattedFileSizeAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="FormattedFileSizeWikiStorybook"
    :component="D1FormattedFileSize"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1FormattedFileSize :value="512" language="en-US" v-bind="args"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
