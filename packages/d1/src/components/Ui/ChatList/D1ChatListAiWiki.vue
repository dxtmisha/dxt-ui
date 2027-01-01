<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChatList } from './index'
import { ChatListWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChatListAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChatListWikiStorybook"
    :component="D1ChatList"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1ChatList :list="[{ id: 'anna', name: 'Anna', message: 'See you tomorrow!', time: '12:30', unread: 2 }, { id: 'boris', name: 'Boris', message: 'Invoice attached', time: '11:02' }]" selected="anna"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
