<script setup lang="ts">
import { computed, ref, useTemplateRef } from 'vue'
import type { SnippetExpose } from '@dxtmisha/constructor/Snippet'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const command = 'npm install @dxtmisha/d1'
const markup = '<p>Hello Vite!</p>'
const multiline = [
  '<script type="module">',
  '  import { createApp } from \'vue\'',
  '  createApp({}).mount(\'#app\')',
  '</' + 'script>'
].join('\n')
const longLine = 'https://example.com/a-very-long-address-without-any-spaces/0123456789-abcdefghijklmnopqrstuvwxyz-ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const multilingual = 'Học tiếng Việt — Привет, мир — مرحبا — 🚀'
const unicode = 'e\u0301 n\u0303 👨‍👩‍👧‍👦 🇻🇳 漢字'
const injection = '<img src=x onerror=alert(1)> & "quotes"'

const { eventName, onEvent } = useDemoEvent()
const copiedValue = ref<string>('Nothing copied yet')
const copyCount = ref<number>(0)

const onCopy = (value: string): void => {
  onEvent('copy', value)
  copiedValue.value = value
  copyCount.value++
}

const interactiveCode = ref<boolean>(true)
const interactiveValue = ref<string>(markup)
const isSkeleton = ref<boolean>(false)
const isMounted = ref<boolean>(true)

const exposed = useTemplateRef<SnippetExpose>('exposed')
const copyByExpose = (): void => {
  exposed.value?.copy()
}

const interactiveState = computed<string>(() => JSON.stringify({
  code: interactiveCode.value,
  isSkeleton: isSkeleton.value,
  value: interactiveValue.value
}))

const reset = (): void => {
  interactiveCode.value = true
  interactiveValue.value = markup
  isSkeleton.value = false
  isMounted.value = true
}
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="Snippet">
    <D1Section description="Text or code with a button that copies it to the clipboard">
      <D1Group label="Basic Usage (Text)">
        <D1Snippet :value="command" data-testid="basic-text" @copy="onCopy"/>
      </D1Group>

      <D1Group label="Code">
        <D1Snippet code :value="markup" data-testid="basic-code" @copy="onCopy"/>
      </D1Group>

      <D1Group label="Multiline (Text and Code)">
        <D1Snippet :value="multiline" data-testid="multiline-text" @copy="onCopy"/>
        <D1Snippet code :value="multiline" data-testid="multiline-code" @copy="onCopy"/>
      </D1Group>

      <D1Group label="Long Line (text wraps, code scrolls)">
        <DemoBox style="max-width: 320px">
          <DemoFlex direction="column">
            <D1Snippet :value="longLine" data-testid="long-text" @copy="onCopy"/>
            <D1Snippet code :value="longLine" data-testid="long-code" @copy="onCopy"/>
          </DemoFlex>
        </DemoBox>
      </D1Group>

      <D1Group label="Data Formats (number, zero, multilingual, empty)">
        <D1Snippet :value="1234567.89" data-testid="number" @copy="onCopy"/>
        <D1Snippet code :value="0" data-testid="zero" @copy="onCopy"/>
        <D1Snippet :value="multilingual" data-testid="multilingual" @copy="onCopy"/>
        <D1Snippet :value="unicode" data-testid="unicode" @copy="onCopy"/>
        <D1Snippet code :value="injection" data-testid="injection" @copy="onCopy"/>
        <D1Snippet value="" data-testid="empty"/>
      </D1Group>

      <D1Group label="Custom Icons, Labels and Delay">
        <D1Snippet
          code
          :value="command"
          icon-copy="assignment"
          icon-copied="done_all"
          text-copy="Copy command"
          text-copied-clipboard="Command copied"
          :delay-hide="6000"
          data-testid="custom"
          @copy="onCopy"
        />
      </D1Group>

      <D1Group label="Button Attributes and Code Block Name">
        <D1Snippet
          code
          :value="command"
          text-code-sample="Terminal command"
          :button-attrs="{ id: 'demo-snippet-button' }"
          data-testid="attributes"
          @copy="onCopy"
        />
      </D1Group>

      <D1Group label="Slot (custom content, value is copied)">
        <D1Snippet code :value="command" data-testid="slot" @copy="onCopy">
          <template #default="{ code, value }">
            <span aria-hidden="true">{{ code ? '$ ' : '' }}</span>{{ value }}
          </template>
        </D1Snippet>
        <D1Snippet :value="command" data-testid="slot-text" @copy="onCopy">
          <template #default="{ code, value }">
            <b>{{ value }}</b> (code: {{ code }})
          </template>
        </D1Snippet>
      </D1Group>

      <D1Group label="Skeleton">
        <D1Skeleton active>
          <DemoFlex direction="column">
            <D1Snippet :value="command" is-skeleton data-testid="skeleton-text"/>
            <D1Snippet code :value="multiline" is-skeleton data-testid="skeleton-code"/>
          </DemoFlex>
        </D1Skeleton>
      </D1Group>

      <D1Group label="Interactive">
        <DemoFlex>
          <D1Button
            :label="interactiveCode ? 'View: Code' : 'View: Text'"
            size="sm"
            outline
            @click="interactiveCode = !interactiveCode"
          />
          <D1Button
            :label="isSkeleton ? 'Skeleton: On' : 'Skeleton: Off'"
            size="sm"
            outline
            @click="isSkeleton = !isSkeleton"
          />
          <D1Button label="Change value" size="sm" outline @click="interactiveValue = command"/>
          <D1Button label="Clear value" size="sm" outline @click="interactiveValue = ''"/>
          <D1Button label="Copy by expose" size="sm" outline @click="copyByExpose"/>
          <D1Button
            :label="isMounted ? 'Unmount' : 'Mount'"
            size="sm"
            outline
            @click="isMounted = !isMounted"
          />
          <D1Button label="Reset" size="sm" text @click="reset"/>
        </DemoFlex>
        <D1Skeleton :active="isSkeleton">
          <D1Snippet
            v-if="isMounted"
            ref="exposed"
            :code="interactiveCode"
            :value="interactiveValue"
            :is-skeleton="isSkeleton"
            data-testid="interactive"
            @copy="onCopy"
          />
        </D1Skeleton>
        <DemoValue label="Props" :value="interactiveState"/>
        <DemoValue label="Last event" :value="eventName"/>
        <DemoValue label="Copy events" :value="copyCount"/>
        <DemoValue label="Copied value" :value="copiedValue"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
