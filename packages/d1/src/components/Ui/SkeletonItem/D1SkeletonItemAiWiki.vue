<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1SkeletonItem } from './index'
import { SkeletonItemWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
import { D1Skeleton } from '../Skeleton'
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1SkeletonItemAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="SkeletonItemWikiStorybook"
    :component="D1SkeletonItem"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1Skeleton :active="true">
    <D1SkeletonItem v-bind="args" text/>
  </D1Skeleton>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
