<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1MapControls } from './index'
import { MapControlsWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1MapControlsAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="MapControlsWikiStorybook"
    :component="D1MapControls"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item" style="position: relative; height: 140px;">
  <D1MapControls position="topEnd" show-zoom show-fullscreen />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
