<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChatChoices } from './index'
import { ChatChoicesWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChatChoicesAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChatChoicesWikiStorybook"
    :component="D1ChatChoices"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1ChatChoices
    question="Choose next step"
    :options="[{ value: 'docs', label: 'Read docs' }, { value: 'support', label: 'Contact operator' }]"
  />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
