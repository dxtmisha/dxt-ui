<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1SocialList } from './index'
import { SocialListWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1SocialListAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="SocialListWikiStorybook"
    :component="D1SocialList"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1SocialList aria-label="Social networks" :list="[{ type: 'github', value: 'dxtmisha' }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
