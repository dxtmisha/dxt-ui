<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import type {
  ChatAttachmentItem,
  ChatAttachmentRejectReason,
  ChatComposerExpose,
  ChatComposerSubmitData
} from '@dxtmisha/constructor/ChatComposer'
import type { ChatQuoteItem } from '@dxtmisha/constructor/ChatQuote'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()

const inlineDraft = ref<string>('и какой-то текст')
const inlineQuotes = ref<ChatQuoteItem[]>([
  { id: 'q1', messageId: 'msg-1', author: 'Gemini', text: 'считан и обновлён 00-constructors-dependencies.md' }
])
const selectedModel = ref<string>('Gemini Neon High')
const modelMenuList = [
  { value: 'Gemini Neon High', label: 'Gemini Neon High' },
  { value: 'Gemini Neon Medium', label: 'Gemini Neon Medium' },
  { value: 'Operator Handoff', label: 'Live Operator' }
]

const multiQuotes = ref<ChatQuoteItem[]>([
  { id: 'mq1', messageId: 'm1', author: 'AI Assistant', text: 'First quoted passage from the specification.' },
  { id: 'mq2', messageId: 'm2', author: 'Operator Anna', text: 'Second quoted message from support.' }
])

const attachments = ref<ChatAttachmentItem[]>([
  { id: 'f1', name: 'architecture-spec.pdf', size: 248_500, type: 'application/pdf', status: 'uploaded' },
  { id: 'f2', name: 'screen-capture.png', size: 92_100, type: 'image/png', status: 'uploading', progress: 64 },
  { id: 'f3', name: 'oversized-log.zip', size: 12_400_000, type: 'application/zip', status: 'error', error: 'Upload failed' }
])

const interactiveDraft = ref<string>('')
const interactiveQuoteInline = ref<boolean>(true)
const interactiveStreaming = ref<boolean>(false)
const interactiveDisabled = ref<boolean>(false)
const interactiveReadonly = ref<boolean>(false)
const interactiveAttachable = ref<boolean>(true)
const lastSubmitted = ref<string>('None')

const composerReference = useTemplateRef<ChatComposerExpose>('composerReference')

const onSubmit = (data: ChatComposerSubmitData): void => {
  onEvent('submit', data)
  lastSubmitted.value = JSON.stringify({
    text: data.text,
    quotes: data.quotes.length,
    attachments: data.attachments.map(item => item.name)
  })
}

const onStop = (): void => {
  onEvent('stop')
  interactiveStreaming.value = false
}

const onAttach = (files: File[]): void => {
  onEvent('attach', files.map(file => file.name))
  for (const file of files) {
    attachments.value.push({
      id: `file-${attachments.value.length + 1}-${file.name}`,
      name: file.name,
      size: file.size,
      type: file.type,
      file,
      status: 'uploaded'
    })
  }
}

const onAttachReject = (files: File[], reason: ChatAttachmentRejectReason): void => {
  onEvent('attachReject', { reason, files: files.map(file => file.name) })
}

const onRemoveAttachment = (item: ChatAttachmentItem, index: number): void => {
  onEvent('removeAttachment', item.name)
  attachments.value.splice(index, 1)
}

const onRetryAttachment = (item: ChatAttachmentItem): void => {
  onEvent('retryAttachment', item.name)
  item.status = 'uploaded'
  item.error = undefined
}

const onRemoveInlineQuote = (_item: ChatQuoteItem, index: number): void => {
  onEvent('removeQuote', index)
  inlineQuotes.value.splice(index, 1)
}

const onRemoveMultiQuote = (_item: ChatQuoteItem, index: number): void => {
  onEvent('removeQuote', index)
  multiQuotes.value.splice(index, 1)
}

const onSelectModel = (event: { value?: unknown }): void => {
  if (typeof event.value === 'string') {
    selectedModel.value = event.value
  }
}

const restoreSamples = (): void => {
  inlineDraft.value = 'и какой-то текст'
  inlineQuotes.value = [
    { id: 'q1', messageId: 'msg-1', author: 'Gemini', text: 'считан и обновлён 00-constructors-dependencies.md' }
  ]
  multiQuotes.value = [
    { id: 'mq1', messageId: 'm1', author: 'AI Assistant', text: 'First quoted passage from the specification.' },
    { id: 'mq2', messageId: 'm2', author: 'Operator Anna', text: 'Second quoted message from support.' }
  ]
  attachments.value = [
    { id: 'f1', name: 'architecture-spec.pdf', size: 248_500, type: 'application/pdf', status: 'uploaded' },
    { id: 'f2', name: 'screen-capture.png', size: 92_100, type: 'image/png', status: 'uploading', progress: 64 },
    { id: 'f3', name: 'oversized-log.zip', size: 12_400_000, type: 'application/zip', status: 'error', error: 'Upload failed' }
  ]
}
</script>

<template>
  <D1Page label="ChatComposer">
    <D1Section description="Chat input card with autosize textarea, inline or header quotes, file uploads, clipboard paste, and send/stop toggle">
      <D1Group label="Basic Usage">
        <D1ChatComposer
          placeholder="Write a message or paste a screenshot (Ctrl+V)..."
          data-testid="basic"
          @submit="onSubmit"
          @attach="onAttach"
        />
      </D1Group>

      <D1Group label="Inline Quote + Model Selector (Screenshot Style — Light & Dark)">
        <DemoFlex direction="column">
          <D1ChatComposer
            v-model="inlineDraft"
            quote-inline
            :quotes="inlineQuotes"
            :quote-max-length="28"
            data-testid="inline-light"
            @submit="onSubmit"
            @remove-quote="onRemoveInlineQuote"
            @attach="onAttach"
          >
            <template #toolbarStart>
              <D1MenuChip
                :label="selectedModel"
                icon="auto_awesome"
                size="sm"
                :list="modelMenuList"
                @click="onSelectModel"
              />
            </template>
          </D1ChatComposer>

          <DemoBox class="d1-dark d1-background--surface d1-color--onSurface">
            <D1ChatComposer
              v-model="inlineDraft"
              quote-inline
              :quotes="inlineQuotes"
              :quote-max-length="28"
              palette="blue"
              data-testid="inline-dark"
              @submit="onSubmit"
              @remove-quote="onRemoveInlineQuote"
              @attach="onAttach"
            >
              <template #toolbarStart>
                <D1MenuChip
                  :label="selectedModel"
                  icon="auto_awesome"
                  size="sm"
                  :list="modelMenuList"
                  @click="onSelectModel"
                />
              </template>
            </D1ChatComposer>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Header Multi-Quotes + Attachment Queue (Uploaded, Uploading, Error + Retry)">
        <D1ChatComposer
          :quotes="multiQuotes"
          :attachments="attachments"
          :max-files="5"
          :max-file-size="5000000"
          data-testid="attachments-and-quotes"
          @submit="onSubmit"
          @attach="onAttach"
          @attach-reject="onAttachReject"
          @remove-attachment="onRemoveAttachment"
          @retry-attachment="onRetryAttachment"
          @remove-quote="onRemoveMultiQuote"
        >
          <template #footer>
            <span>Drop files anywhere on the input or press Enter to send (Shift+Enter for new line).</span>
          </template>
        </D1ChatComposer>
        <D1Button label="Restore quotes & files" size="sm" outline @click="restoreSamples"/>
      </D1Group>

      <D1Group label="Streaming (Stop Button), Disabled, Readonly & No-Attach States">
        <DemoFlex direction="column">
          <D1ChatComposer
            streaming
            value="AI is currently generating a response..."
            data-testid="streaming"
            @stop="onStop"
          />
          <D1ChatComposer
            disabled
            value="Composer is disabled while reconnecting"
            data-testid="disabled"
          />
          <D1ChatComposer
            readonly
            value="Readonly archived conversation draft"
            data-testid="readonly"
          />
          <D1ChatComposer
            :attachable="false"
            placeholder="Text-only composer without file upload button"
            data-testid="no-attach"
            @submit="onSubmit"
          />
        </DemoFlex>
      </D1Group>

      <D1Group label="Interactive & Expose">
        <DemoFlex>
          <D1Button :label="interactiveQuoteInline ? 'Quote: Inline' : 'Quote: Header'" size="sm" outline @click="interactiveQuoteInline = !interactiveQuoteInline"/>
          <D1Button :label="interactiveStreaming ? 'Streaming: On' : 'Streaming: Off'" size="sm" outline @click="interactiveStreaming = !interactiveStreaming"/>
          <D1Button :label="interactiveDisabled ? 'Disabled: On' : 'Disabled: Off'" size="sm" outline @click="interactiveDisabled = !interactiveDisabled"/>
          <D1Button :label="interactiveReadonly ? 'Readonly: On' : 'Readonly: Off'" size="sm" outline @click="interactiveReadonly = !interactiveReadonly"/>
          <D1Button :label="interactiveAttachable ? 'Attachable: On' : 'Attachable: Off'" size="sm" outline @click="interactiveAttachable = !interactiveAttachable"/>
          <D1Button label="Expose: focus()" size="sm" outline @click="composerReference?.focus()"/>
          <D1Button label="Expose: clear()" size="sm" outline @click="composerReference?.clear()"/>
          <D1Button label="Expose: openFilePicker()" size="sm" outline @click="composerReference?.openFilePicker()"/>
          <D1Button label="Expose: submit()" size="sm" outline @click="composerReference?.submit()"/>
        </DemoFlex>
        <D1ChatComposer
          ref="composerReference"
          v-model="interactiveDraft"
          :quote-inline="interactiveQuoteInline"
          :streaming="interactiveStreaming"
          :disabled="interactiveDisabled"
          :readonly="interactiveReadonly"
          :attachable="interactiveAttachable"
          :quotes="inlineQuotes"
          data-testid="interactive"
          @submit="onSubmit"
          @stop="onStop"
          @attach="onAttach"
          @remove-quote="onRemoveInlineQuote"
        >
          <template #toolbarEnd>
            <D1Button icon="mic" text rounded-full size="sm" aria-label="Voice input"/>
          </template>
        </D1ChatComposer>
        <DemoValue label="Last event" :value="eventName"/>
        <DemoValue label="Last submit" :value="lastSubmitted"/>
        <DemoValue label="Current draft" :value="interactiveDraft"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
