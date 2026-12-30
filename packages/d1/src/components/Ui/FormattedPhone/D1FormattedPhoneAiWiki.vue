<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1FormattedPhone } from './index'
import { FormattedPhoneWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1FormattedPhoneAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="FormattedPhoneWikiStorybook"
    :component="D1FormattedPhone"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1FormattedPhone value="84912345678" v-bind="args"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
