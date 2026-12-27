<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1InputTime } from './index'
import { InputTimeWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1InputTimeAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="InputTimeWikiStorybook"
    :component="D1InputTime"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
        <D1InputTime label="Time" />
      </div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
