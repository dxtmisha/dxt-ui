<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ClockInput } from './index'
import { ClockInputWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ClockInputAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ClockInputWikiStorybook"
    :component="D1ClockInput"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
        <D1ClockInput model-value="10:15" hour-format="24"/>
      </div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
