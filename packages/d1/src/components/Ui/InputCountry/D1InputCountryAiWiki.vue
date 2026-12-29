<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1InputCountry } from './index'
import { InputCountryWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1InputCountryAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="InputCountryWikiStorybook"
    :component="D1InputCountry"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1InputCountry label="Country" model-value="VN" />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
