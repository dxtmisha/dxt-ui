<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1InputPlace } from './index'
import { InputPlaceWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1InputPlaceAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="InputPlaceWikiStorybook"
    :component="D1InputPlace"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1InputPlace label="City" place-type="city" country="Vietnam" />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
