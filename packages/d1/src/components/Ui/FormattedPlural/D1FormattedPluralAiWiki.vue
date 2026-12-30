<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1FormattedPlural } from './index'
import { FormattedPluralWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1FormattedPluralAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="FormattedPluralWikiStorybook"
    :component="D1FormattedPlural"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1FormattedPlural :value="1" words="file|files" language="en-US" v-bind="args"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
