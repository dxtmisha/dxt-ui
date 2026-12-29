<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Steps } from './index'
import { StepsWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1StepsAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="StepsWikiStorybook"
    :component="D1Steps"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1Steps :value="1" :items="[{ label: 'Cart' }, { label: 'Delivery' }, { label: 'Payment' }]" />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
