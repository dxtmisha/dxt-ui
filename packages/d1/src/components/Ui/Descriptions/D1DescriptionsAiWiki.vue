<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Descriptions } from './index'
import { DescriptionsWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1DescriptionsAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="DescriptionsWikiStorybook"
    :component="D1Descriptions"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1Descriptions :items="[{ label: 'SKU', value: 'APL-4092', copyable: true }, { label: 'Weight', value: '1.2 kg' }]" />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
