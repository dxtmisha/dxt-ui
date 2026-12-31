<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1InputFile } from './index'
import { InputFileWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1InputFileAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="InputFileWikiStorybook"
    :component="D1InputFile"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div
  :class="classDemo.item"
  style="width: 360px;"
>
  <D1InputFile
    label="Attachments"
    helper-message="Drop or choose several files"
    crop
    counter-show
    :maxlength="8"
    :value="[
      { id: 'idle', name: 'contract.pdf', type: 'application/pdf', size: 245760 },
      { id: 'image', name: 'landscape.svg', type: 'image/svg+xml', size: 1840, value: 'data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22600%22 height=%22400%22><rect width=%22600%22 height=%22400%22 fill=%22%232563eb%22/></svg>' },
      { id: 'progress', name: 'progress.mp4', size: 10485760, status: 'uploading', loading: { value: 65, max: 100 } },
      { id: 'done', name: 'uploaded.zip', size: 4096, status: 'uploaded' },
      { id: 'broken', name: 'broken.docx', size: 2048, status: 'error' }
    ]"
    v-bind="args"
  />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
