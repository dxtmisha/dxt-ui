<script setup lang="ts">
import { onUnmounted, ref, useTemplateRef } from 'vue'
import type { ChatExpose } from '@dxtmisha/constructor/Chat'
import type { ChatChoiceOption, ChatChoicesValue } from '@dxtmisha/constructor/ChatChoices'
import type {
  ChatAttachmentItem,
  ChatComposerExpose,
  ChatComposerSubmitData
} from '@dxtmisha/constructor/ChatComposer'
import type { ChatMessageFeedback, ChatMessageItem } from '@dxtmisha/constructor/ChatMessage'
import type { ChatQuoteItem } from '@dxtmisha/constructor/ChatQuote'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()

// =========================================================================
// 1. Full AI Assistant Chat (Feed layout, inline quote, model selector,
//    streaming + Stop, file upload/drop/paste, clarifying ChatChoices)
// =========================================================================
const aiChatReference = useTemplateRef<ChatExpose>('aiChatReference')
const aiComposerReference = useTemplateRef<ChatComposerExpose>('aiComposerReference')
const aiDraft = ref<string>('')
const aiQuotes = ref<ChatQuoteItem[]>([
  {
    id: 'ai-q-init',
    messageId: 'ai-m2',
    author: 'Gemini Neon',
    text: 'считан и обновлён 00-constructors-dependencies.md'
  }
])
const aiAttachments = ref<ChatAttachmentItem[]>([
  { id: 'ai-f1', name: 'chat-architecture.md', size: 18_420, type: 'text/markdown', status: 'uploaded' }
])
const aiModel = ref<string>('Gemini Neon High')
const aiModels = [
  { value: 'Gemini Neon High', label: 'Gemini Neon High' },
  { value: 'Gemini Neon Medium', label: 'Gemini Neon Medium' },
  { value: 'Gemini Flash', label: 'Gemini Flash' }
]
const aiStreaming = ref<boolean>(false)
let aiMessageCounter = 4
let aiStreamTimer: ReturnType<typeof setInterval> | undefined

const createInitialAiMessages = (): ChatMessageItem[] => [
  {
    id: 'ai-m1',
    role: 'user',
    authorName: 'Tung',
    content: 'Update the constructor status table and suggest what we should verify next.',
    time: '25m ago',
    editable: true,
    quotable: true
  },
  {
    id: 'ai-m2',
    role: 'assistant',
    authorName: 'Gemini Neon',
    authorBadge: 'AI',
    avatar: { label: 'GN' },
    content: 'Done — считан и обновлён 00-constructors-dependencies.md. All 5 chat constructors pass unit and SSR checks. You can highlight any part of this message to quote it inline.',
    time: '24m ago',
    copyable: true,
    quotable: true,
    regeneratable: true,
    feedbackable: true,
    choices: {
      question: 'Which next step would you like to run?',
      description: 'Pick a ready-made action or type a custom instruction below.',
      mode: 'single',
      allowCustom: true,
      customLabel: 'Write my own instruction...',
      options: [
        { value: 'visual', label: 'Run visual QA checks', description: 'Verify light, dark, and RTL layouts', recommended: true },
        { value: 'operator', label: 'Test operator handoff', description: 'Switch this thread to live support' },
        { value: 'attachments', label: 'Attach sample spec PDF' }
      ]
    }
  }
]

const aiMessages = ref<ChatMessageItem[]>(createInitialAiMessages())

const stopAiStream = (): void => {
  if (aiStreamTimer !== undefined) {
    clearInterval(aiStreamTimer)
    aiStreamTimer = undefined
  }

  aiStreaming.value = false
  const lastMessage = aiMessages.value[aiMessages.value.length - 1]

  if (lastMessage && lastMessage.status === 'streaming') {
    lastMessage.status = 'sent'
  }

  onEvent('ai:stop')
}

const startAiStream = (replyText: string): void => {
  stopAiStream()
  aiStreaming.value = true
  aiMessageCounter++
  const messageId = `ai-m${aiMessageCounter}`
  const tokens = replyText.split(' ')
  let tokenIndex = 0

  const streamingMessage: ChatMessageItem = {
    id: messageId,
    role: 'assistant',
    authorName: aiModel.value,
    authorBadge: 'AI',
    avatar: { label: 'GN' },
    content: '',
    status: 'streaming',
    time: 'Just now',
    copyable: true,
    quotable: true,
    regeneratable: true,
    feedbackable: true
  }

  aiMessages.value.push(streamingMessage)

  aiStreamTimer = setInterval(() => {
    if (tokenIndex >= tokens.length) {
      stopAiStream()
      return
    }

    const nextWord = tokens[tokenIndex]
    streamingMessage.content = streamingMessage.content
      ? `${streamingMessage.content} ${nextWord}`
      : nextWord
    tokenIndex++
  }, 90)
}

const onAiSubmit = (data: ChatComposerSubmitData): void => {
  onEvent('ai:submit', data)
  aiMessageCounter++
  aiMessages.value.push({
    id: `ai-m${aiMessageCounter}`,
    role: 'user',
    authorName: 'Tung',
    content: data.text,
    quotes: data.quotes,
    attachments: data.attachments,
    time: 'Just now',
    editable: true,
    quotable: true
  })

  aiQuotes.value = []
  aiAttachments.value = []

  startAiStream(
    `Received your message with ${data.quotes.length} quote(s) and ${data.attachments.length} attachment(s). Streaming reply from ${aiModel.value} — press Stop anytime to abort.`
  )
}

const onAiQuote = (item: ChatQuoteItem): void => {
  onEvent('ai:quote', item)
  aiQuotes.value.push({
    ...item,
    id: `ai-q-${aiQuotes.value.length + 1}`
  })
  aiComposerReference.value?.focus()
}

const onAiAttach = (files: File[]): void => {
  onEvent('ai:attach', files.map(file => file.name))
  for (const file of files) {
    aiAttachments.value.push({
      id: `ai-f-${aiAttachments.value.length + 1}-${file.name}`,
      name: file.name,
      size: file.size,
      type: file.type,
      file,
      status: 'uploaded'
    })
  }
}

const onAiFeedback = (value: ChatMessageFeedback, id?: string): void => {
  onEvent('ai:feedback', { value, id })
  const target = aiMessages.value.find(item => item.id === id)

  if (target) {
    target.feedback = value
  }
}

const onAiChoiceSubmit = (value: ChatChoicesValue, options: ChatChoiceOption[], id?: string): void => {
  onEvent('ai:choiceSubmit', { value, id })
  const source = aiMessages.value.find(item => item.id === id)

  if (source?.choices) {
    source.choices = {
      ...source.choices,
      value,
      resolved: true
    }
  }

  const label = options.map(item => item.label).join(', ') || String(value ?? '')

  aiMessageCounter++
  aiMessages.value.push({
    id: `ai-m${aiMessageCounter}`,
    role: 'user',
    authorName: 'Tung',
    content: label,
    time: 'Just now'
  })

  if (value === 'operator') {
    aiMessageCounter++
    aiMessages.value.push({
      id: `ai-m${aiMessageCounter}`,
      role: 'system',
      content: 'Transferred from AI Assistant to Live Operator Anna'
    })
    aiMessageCounter++
    aiMessages.value.push({
      id: `ai-m${aiMessageCounter}`,
      role: 'operator',
      authorName: 'Anna',
      authorBadge: 'Operator',
      avatar: { label: 'AN' },
      content: 'Hi! I received the full AI summary and am ready to assist you directly.',
      time: 'Just now',
      copyable: true,
      quotable: true
    })
    return
  }

  if (value === 'attachments') {
    aiAttachments.value.push({
      id: `ai-f-${aiAttachments.value.length + 1}`,
      name: 'visual-qa-checklist.pdf',
      size: 164_000,
      type: 'application/pdf',
      status: 'uploaded'
    })
  }

  startAiStream(`Confirmed "${label}". Proceeding with the selected step now.`)
}

const onAiChoiceCustom = (): void => {
  onEvent('ai:choiceCustom')
  aiComposerReference.value?.focus()
}

const onAiRegenerate = (): void => {
  onEvent('ai:regenerate')
  startAiStream('Regenerated response: all 5 chat components support light mode, dark mode, palettes, RTL, and keyboard navigation.')
}

const resetAiChat = (): void => {
  stopAiStream()
  aiMessages.value = createInitialAiMessages()
  aiQuotes.value = [
    {
      id: 'ai-q-init',
      messageId: 'ai-m2',
      author: 'Gemini Neon',
      text: 'считан и обновлён 00-constructors-dependencies.md'
    }
  ]
  aiAttachments.value = [
    { id: 'ai-f1', name: 'chat-architecture.md', size: 18_420, type: 'text/markdown', status: 'uploaded' }
  ]
  aiDraft.value = ''
}

// =========================================================================
// 2. Live Operator Support Chat (Bubbles layout, grouped messages, delivery
//    receipts, quote-jump highlight, typing bar, unread scroll-to-bottom)
// =========================================================================
const operatorChatReference = useTemplateRef<ChatExpose>('operatorChatReference')
const operatorDraft = ref<string>('')
const operatorQuotes = ref<ChatQuoteItem[]>([])
const operatorAttachments = ref<ChatAttachmentItem[]>([])
const operatorTyping = ref<boolean>(true)
const operatorUnread = ref<number>(2)

const operatorMessages = ref<ChatMessageItem[]>([
  { id: 'op-sys-1', role: 'system', content: 'Today — Order #4821 Support' },
  {
    id: 'op-1',
    role: 'user',
    authorName: 'Client',
    content: 'Hello! My parcel #4821 has been stuck in transit since yesterday.',
    time: '11:42',
    status: 'read',
    quotable: true
  },
  { id: 'op-sys-2', role: 'system', content: 'Operator Anna joined the chat' },
  {
    id: 'op-2',
    role: 'operator',
    authorName: 'Anna',
    authorBadge: 'Operator',
    avatar: { label: 'AN' },
    quotes: [{ id: 'oq1', messageId: 'op-1', author: 'Client', text: 'My parcel #4821 has been stuck in transit since yesterday.' }],
    content: 'Hi! I checked with the local depot — the courier already picked up parcel #4821 this morning.',
    time: '11:43',
    copyable: true,
    quotable: true
  },
  {
    id: 'op-3',
    role: 'operator',
    authorName: 'Anna',
    avatar: { label: 'AN' },
    attachments: [{ id: 'op-att-1', name: 'tracking-4821.pdf', size: 95_400, status: 'uploaded' }],
    content: 'Attached your updated courier receipt. Would you like SMS notifications enabled?',
    time: '11:43',
    quotable: true,
    choices: {
      mode: 'confirm',
      question: 'Enable SMS delivery alerts?',
      confirmLabel: 'Enable SMS',
      cancelLabel: 'No thanks',
      options: [
        { value: 'sms-yes', label: 'Yes, send SMS updates' },
        { value: 'sms-email', label: 'Email updates only' }
      ]
    }
  },
  {
    id: 'op-4',
    role: 'user',
    authorName: 'Client',
    content: 'Failed test message (click Retry)',
    time: '11:44',
    status: 'error',
    retryable: true
  }
])

const onOperatorSubmit = (data: ChatComposerSubmitData): void => {
  onEvent('operator:submit', data)
  operatorMessages.value.push({
    id: `op-${operatorMessages.value.length + 1}`,
    role: 'user',
    authorName: 'Client',
    content: data.text,
    quotes: data.quotes,
    attachments: data.attachments,
    time: '11:45',
    status: 'delivered',
    quotable: true
  })
  operatorQuotes.value = []
  operatorAttachments.value = []
}

const onOperatorRetry = (id?: string): void => {
  onEvent('operator:retry', id)
  const target = operatorMessages.value.find(item => item.id === id)

  if (target) {
    target.status = 'read'
    target.content = 'Retried and delivered successfully!'
  }
}

const onOperatorQuote = (item: ChatQuoteItem): void => {
  onEvent('operator:quote', item)
  operatorQuotes.value = [{ ...item, id: `oq-${operatorQuotes.value.length + 1}` }]
}

// =========================================================================
// 3. Empty State + Starter Suggestions
// =========================================================================
const emptyMessages = ref<ChatMessageItem[]>([])
const emptySuggestions: ChatChoiceOption[] = [
  { value: 'audit', label: 'Audit component styles' },
  { value: 'support', label: 'Check order status' },
  { value: 'operator', label: 'Connect to live operator' }
]

const onStarterSelect = (option: ChatChoiceOption): void => {
  onEvent('suggestionSelect', option)
  emptyMessages.value.push(
    { id: 'em-1', role: 'user', content: option.label, time: 'Just now' },
    { id: 'em-2', role: 'assistant', authorName: 'AI', authorBadge: 'AI', content: `Starting "${option.label}" flow...`, time: 'Just now', copyable: true }
  )
}

onUnmounted(() => {
  stopAiStream()
})
</script>

<template>
  <D1Page label="Chat">
    <D1Section description="Complete AI assistant, live operator, and hybrid chat workspace combining Chat, ChatMessage, ChatComposer, ChatQuote, and ChatChoices">
      <D1Group label="1. Full AI Assistant Chat (Feed Layout + Inline Quote + Model Selector + Streaming/Stop + Choices + Drop Files)">
        <DemoFlex>
          <D1Button label="Jump to quoted message (ai-m2)" size="sm" outline @click="aiChatReference?.scrollToMessage('ai-m2')"/>
          <D1Button label="Simulate AI streaming" size="sm" outline @click="startAiStream('Streaming live tokens so you can test the Stop button and auto-scroll behavior.')"/>
          <D1Button label="Reset AI demo" size="sm" text @click="resetAiChat"/>
        </DemoFlex>
        <DemoBox style="height: 540px">
          <D1Chat
            ref="aiChatReference"
            layout="feed"
            full-height
            :messages="aiMessages"
            :typing="aiStreaming"
            :typing-text="aiStreaming ? `${aiModel} is generating...` : undefined"
            data-testid="ai-chat"
            @attach="onAiAttach"
            @quote="onAiQuote"
            @regenerate="onAiRegenerate"
            @feedback="onAiFeedback"
            @choice-submit="onAiChoiceSubmit"
            @choice-custom="onAiChoiceCustom"
          >
            <template #header>
              <DemoFlex justify="between" align="center">
                <strong>AI Assistant Workspace (Feed)</strong>
                <D1Badge label="AI" overlap="static" secondary size="sm"/>
              </DemoFlex>
            </template>
            <template #footer>
              <D1ChatComposer
                ref="aiComposerReference"
                v-model="aiDraft"
                quote-inline
                :quotes="aiQuotes"
                :quote-max-length="28"
                :attachments="aiAttachments"
                :streaming="aiStreaming"
                placeholder="Ask AI or paste a screenshot (Ctrl+V)..."
                @submit="onAiSubmit"
                @stop="stopAiStream"
                @attach="onAiAttach"
                @remove-quote="(_item, index) => aiQuotes.splice(index, 1)"
                @remove-attachment="(_item, index) => aiAttachments.splice(index, 1)"
                @quote-click="(item) => item.messageId && aiChatReference?.scrollToMessage(item.messageId)"
              >
                <template #toolbarStart>
                  <D1MenuChip
                    :label="aiModel"
                    icon="auto_awesome"
                    size="sm"
                    :list="aiModels"
                    @click="(event: { value?: unknown }) => { if (typeof event.value === 'string') aiModel = event.value }"
                  />
                </template>
              </D1ChatComposer>
            </template>
          </D1Chat>
        </DemoBox>
      </D1Group>

      <D1Group label="2. Full Live Operator Support Chat (Bubbles Layout + Grouping + Receipts + Quote Jump + Typing + Unread Badge)">
        <DemoFlex>
          <D1Button :label="operatorTyping ? 'Typing: On' : 'Typing: Off'" size="sm" outline @click="operatorTyping = !operatorTyping"/>
          <D1Button label="Unread: 0" size="sm" outline @click="operatorUnread = 0"/>
          <D1Button label="Unread: 4" size="sm" outline @click="operatorUnread = 4"/>
          <D1Button label="Jump to client message (op-1)" size="sm" outline @click="operatorChatReference?.scrollToMessage('op-1')"/>
        </DemoFlex>
        <DemoBox style="height: 540px">
          <D1Chat
            ref="operatorChatReference"
            layout="bubbles"
            full-height
            :messages="operatorMessages"
            :typing="operatorTyping"
            typing-text="Operator Anna is typing..."
            :unread-count="operatorUnread"
            data-testid="operator-chat"
            @quote="onOperatorQuote"
            @retry="onOperatorRetry"
            @scroll-bottom="operatorUnread = 0"
          >
            <template #header>
              <DemoFlex justify="between" align="center">
                <DemoFlex align="center">
                  <D1Avatar label="Anna" size="sm" reduction/>
                  <strong>Anna — Live Support</strong>
                </DemoFlex>
                <D1Badge label="Online" overlap="static" secondary palette="emerald" size="sm"/>
              </DemoFlex>
            </template>
            <template #footer>
              <D1ChatComposer
                v-model="operatorDraft"
                :quotes="operatorQuotes"
                :attachments="operatorAttachments"
                placeholder="Reply to Operator Anna..."
                @submit="onOperatorSubmit"
                @attach="(files) => files.forEach(file => operatorAttachments.push({ id: file.name, name: file.name, size: file.size, file, status: 'uploaded' }))"
                @remove-quote="(_item, index) => operatorQuotes.splice(index, 1)"
                @remove-attachment="(_item, index) => operatorAttachments.splice(index, 1)"
              />
            </template>
          </D1Chat>
        </DemoBox>
      </D1Group>

      <D1Group label="3. Empty State + Starter Suggestions + Embedded Composer (showComposer)">
        <DemoFlex>
          <D1Button label="Clear back to empty" size="sm" outline @click="emptyMessages = []"/>
        </DemoFlex>
        <DemoBox style="height: 380px">
          <D1Chat
            layout="feed"
            full-height
            show-composer
            empty-title="How can we help you today?"
            empty-description="Choose a starter prompt below or drop files directly into the chat."
            :suggestions="emptySuggestions"
            :messages="emptyMessages"
            data-testid="empty-chat"
            @suggestion-select="onStarterSelect"
            @submit="(data) => emptyMessages.push({ id: `em-${emptyMessages.length + 1}`, role: 'user', content: data.text, time: 'Just now' })"
          />
        </DemoBox>
      </D1Group>

      <D1Group label="4. Dark Mode (Screenshot Aesthetic), Compact, Borderless, Palettes, Narrow 320px & RTL">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox class="d1-dark d1-background--surface d1-color--onSurface" style="height: 440px">
              <D1Chat
                layout="feed"
                full-height
                palette="blue"
                :messages="aiMessages"
                data-testid="dark-chat"
              >
                <template #footer>
                  <D1ChatComposer
                    value="и какой-то текст"
                    quote-inline
                    :quotes="[{ id: 'dq1', text: 'считан и обновлён 00-constructors-dependencies.md' }]"
                    :quote-max-length="28"
                    palette="blue"
                  >
                    <template #toolbarStart>
                      <D1Chip label="Gemini Neon High" icon="auto_awesome" size="sm"/>
                    </template>
                  </D1ChatComposer>
                </template>
              </D1Chat>
            </DemoBox>
          </D1GridItem>

          <D1GridItem base="12" md="6">
            <DemoBox style="max-width: 320px; height: 440px">
              <D1Chat
                dir="rtl"
                layout="bubbles"
                compact
                full-height
                palette="emerald"
                :messages="[
                  { id: 'rtl-1', role: 'system', content: 'اليوم' },
                  { id: 'rtl-2', role: 'operator', authorName: 'أحمد', authorBadge: 'الدعم', content: 'مرحباً! كيف يمكنني مساعدتك اليوم؟', time: '12:00', quotable: true },
                  { id: 'rtl-3', role: 'user', content: 'أريد متابعة الطلب رقم 4821', time: '12:01', status: 'read' }
                ]"
                show-composer
                data-testid="rtl-narrow-chat"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Event Diagnostics">
        <DemoValue label="Last event" :value="eventName"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
