<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1InputAddress } from './index'
import { InputAddressWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1InputAddressAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="InputAddressWikiStorybook"
    :component="D1InputAddress"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1InputAddress label="Address" country="Vietnam" city="Da Nang" show-geolocation />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
