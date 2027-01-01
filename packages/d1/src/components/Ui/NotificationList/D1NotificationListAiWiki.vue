<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1NotificationList } from './index'
import { NotificationListWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1NotificationListAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="NotificationListWikiStorybook"
    :component="D1NotificationList"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1NotificationList :list="[{ id: 1, headline: 'Order shipped', unread: true, removable: true }, { id: 2, headline: 'Payment received' }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
