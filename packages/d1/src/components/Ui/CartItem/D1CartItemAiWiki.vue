<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1CartItem } from './index'
import { CartItemWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CartItemAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CartItemWikiStorybook"
    :component="D1CartItem"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1CartItem label="Organic Milk" meta="1 L" :price="120" currency="USD" :quantity="1" />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
