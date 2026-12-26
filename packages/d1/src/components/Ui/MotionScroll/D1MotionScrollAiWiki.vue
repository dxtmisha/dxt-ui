<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1MotionScroll } from './index'
import { MotionScrollWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1MotionScrollAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="MotionScrollWikiStorybook"
    :component="D1MotionScroll"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
        <D1MotionScroll
          v-bind="args"
          style="height: 200px;"
        >
          <div style="height: 400px;">Scrollable content</div>
        </D1MotionScroll>
      </div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
