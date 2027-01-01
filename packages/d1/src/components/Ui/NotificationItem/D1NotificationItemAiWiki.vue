<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1NotificationItem } from './index'
import { NotificationItemWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1NotificationItemAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="NotificationItemWikiStorybook"
    :component="D1NotificationItem"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1NotificationItem icon="notifications" headline="Order shipped" description="It is on its way." unread removable/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
