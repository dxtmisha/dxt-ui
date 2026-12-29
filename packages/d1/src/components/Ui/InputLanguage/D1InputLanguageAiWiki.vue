<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1InputLanguage } from './index'
import { InputLanguageWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1InputLanguageAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="InputLanguageWikiStorybook"
    :component="D1InputLanguage"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1InputLanguage label="Language" model-value="en" />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
