<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1InputCodeItem } from './index'
import { InputCodeItemWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1InputCodeItemAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="InputCodeItemWikiStorybook"
    :component="D1InputCodeItem"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
        <D1InputCodeItem v-bind="args" :index="0" text-symbol="Digit [index]" placeholder="0"/>
      </div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
