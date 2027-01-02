<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Hero } from './index'
import { HeroWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1HeroAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="HeroWikiStorybook"
    :component="D1Hero"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1Hero label="Interfaces in days" description="One architecture for every design system." :actions-list="[{ label: 'Get started', value: 'start' }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
