<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Timeline } from './index'
import { TimelineWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1TimelineAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="TimelineWikiStorybook"
    :component="D1Timeline"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1Timeline :items="[{ label: 'Ordered', timestamp: '09:15', status: 'success' }, { label: 'In transit', timestamp: '14:20', status: 'active' }]" />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
