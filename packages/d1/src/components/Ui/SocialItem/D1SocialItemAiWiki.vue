<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1SocialItem } from './index'
import { SocialItemWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1SocialItemAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="SocialItemWikiStorybook"
    :component="D1SocialItem"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1SocialItem type="github" value="dxtmisha"/>
  <D1SocialItem type="telegram" value="dxtmisha" label="Telegram"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
