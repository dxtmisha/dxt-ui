<script setup lang="ts">
import { ref } from 'vue'
import type { ChatChoicesValue } from '@dxtmisha/constructor/ChatChoices'
import type {
  ChatMessageFeedback,
  ChatMessageLayout,
  ChatMessageRole,
  ChatMessageStatus
} from '@dxtmisha/constructor/ChatMessage'
import type { ChatQuoteItem } from '@dxtmisha/constructor/ChatQuote'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()
const aiFeedback = ref<ChatMessageFeedback>(undefined)
const choiceAnswer = ref<ChatChoicesValue>(undefined)
const choiceResolved = ref<boolean>(false)
const lastQuoted = ref<string>('Select text inside a message or click Reply to test quoting')

const interactiveLayout = ref<ChatMessageLayout>('bubbles')
const interactiveRole = ref<ChatMessageRole>('assistant')
const interactiveStatus = ref<ChatMessageStatus>('sent')
const interactiveGrouped = ref<boolean>(false)
const interactiveHighlighted = ref<boolean>(false)

const onQuote = (item: ChatQuoteItem): void => {
  onEvent('quote', item)
  lastQuoted.value = `${item.author ?? 'Unknown'}: "${item.text}"`
}

const onFeedback = (value: ChatMessageFeedback, id?: string): void => {
  onEvent('feedback', { value, id })
  aiFeedback.value = value
}

const onChoiceSubmit = (value: ChatChoicesValue): void => {
  onEvent('choiceSubmit', value)
  choiceAnswer.value = value
  choiceResolved.value = true
}
</script>

<template>
  <D1Page label="ChatMessage">
    <D1Section description="Universal chat message for AI assistants, users, live operators, and system events across bubbles and feed layouts">
      <D1Group label="All Roles in Bubbles Layout (System, AI, User, Operator + Grouped)">
        <DemoFlex direction="column">
          <D1ChatMessage role="system" content="Today — December 29" data-testid="role-system"/>
          <D1ChatMessage
            id="msg-ai-1"
            role="assistant"
            author-name="Gemini Neon"
            author-badge="AI"
            :avatar="{ label: 'GN' }"
            content="I analyzed your repository and found 5 new chat constructors ready for testing. Try selecting any part of this sentence to see the floating Quote button!"
            time="24m ago"
            copyable
            quotable
            regeneratable
            feedbackable
            :feedback="aiFeedback"
            data-testid="role-assistant"
            @quote="onQuote"
            @copy="onEvent('copy', $event)"
            @regenerate="onEvent('regenerate', $event)"
            @feedback="onFeedback"
          />
          <D1ChatMessage
            id="msg-user-1"
            role="user"
            author-name="Tung"
            content="Can we connect a live operator to check order #4821?"
            time="12:04"
            status="read"
            editable
            quotable
            data-testid="role-user"
            @quote="onQuote"
            @edit="onEvent('edit', $event)"
          />
          <D1ChatMessage role="system" content="Operator Anna joined the conversation"/>
          <D1ChatMessage
            id="msg-op-1"
            role="operator"
            author-name="Anna"
            author-badge="Operator"
            :avatar="{ label: 'Anna' }"
            :quotes="[{ id: 'q1', messageId: 'msg-user-1', author: 'Tung', text: 'Can we connect a live operator to check order #4821?' }]"
            :attachments="[{ id: 'a1', name: 'delivery-receipt.pdf', size: 142000, status: 'uploaded' }]"
            content="Hi! I checked order #4821 — it is already out for delivery."
            time="12:05"
            copyable
            quotable
            data-testid="role-operator"
            @quote="onQuote"
            @quote-click="onEvent('quoteClick', $event)"
            @attachment-click="onEvent('attachmentClick', $event)"
          />
          <D1ChatMessage
            id="msg-op-2"
            role="operator"
            author-name="Anna"
            :avatar="{ label: 'Anna' }"
            grouped
            content="Let me know if you need the courier phone number."
            time="12:05"
            data-testid="role-operator-grouped"
          />
        </DemoFlex>
      </D1Group>

      <D1Group label="AI Feed Layout + Reasoning Accordion (before) + Snippet + Citations (after) + Choices">
        <DemoFlex direction="column">
          <D1ChatMessage
            id="feed-user"
            role="user"
            layout="feed"
            content="Summarize how TextInclude works and ask what I want to scaffold next."
            time="10:15"
            data-testid="feed-user"
          />
          <D1ChatMessage
            id="feed-ai"
            role="assistant"
            layout="feed"
            author-name="Gemini Neon"
            author-badge="AI"
            :avatar="{ label: 'AI' }"
            content="TextInclude resolves component labels from local props first and falls back to the SSR-safe global dictionary."
            time="24m ago"
            copyable
            quotable
            regeneratable
            feedbackable
            :feedback="aiFeedback"
            :choices="{
              question: 'What would you like to build next?',
              mode: 'single',
              value: choiceAnswer,
              resolved: choiceResolved,
              allowCustom: true,
              customLabel: 'Ask something else',
              options: [
                { value: 'wiki', label: 'Generate Wiki MDX' },
                { value: 'd1', label: 'Configure D1 tokens' },
                { value: 'demo', label: 'Open Demo page' }
              ]
            }"
            data-testid="feed-assistant"
            @quote="onQuote"
            @feedback="onFeedback"
            @choice-submit="onChoiceSubmit"
            @choice-custom="onEvent('choiceCustom')"
          >
            <template #before>
              <D1Accordion label="Thought for 3s — checked 2 files">
                <p>Verified TextInclude.ts and TextIncludeInstance.ts alphabetical ordering.</p>
              </D1Accordion>
            </template>
            <template #default>
              <DemoFlex direction="column">
                <span>TextInclude resolves labels from props first and falls back to the SSR-safe global dictionary:</span>
                <D1Snippet code value="TextInclude.initText({ send: 'Отправить', stop: 'Остановить' })"/>
              </DemoFlex>
            </template>
            <template #after>
              <D1ChipGroup
                :list="[
                  { value: 'textTypes', label: 'textTypes.ts' },
                  { value: 'textInclude', label: 'TextInclude.ts' }
                ]"
              />
            </template>
          </D1ChatMessage>
        </DemoFlex>
      </D1Group>

      <D1Group label="All Message Statuses (Thinking, Streaming, Sending, Sent, Delivered, Read, Error, Highlighted)">
        <DemoFlex direction="column">
          <D1ChatMessage role="assistant" author-name="Gemini" status="thinking" data-testid="status-thinking"/>
          <D1ChatMessage role="assistant" author-name="Gemini" status="streaming" content="Streaming partial answer tokens in real time" data-testid="status-streaming"/>
          <D1ChatMessage role="user" content="Sending..." status="sending" time="12:06"/>
          <D1ChatMessage role="user" content="Sent to server" status="sent" time="12:06"/>
          <D1ChatMessage role="user" content="Delivered to operator" status="delivered" time="12:06"/>
          <D1ChatMessage role="user" content="Read by operator" status="read" time="12:06"/>
          <D1ChatMessage role="user" content="Network error — click retry" status="error" time="12:07" data-testid="status-error" @retry="onEvent('retry')"/>
          <D1ChatMessage role="operator" author-name="Anna" content="Highlighted message jumped from a quote!" highlighted data-testid="status-highlighted"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Skeleton & Dark Mode">
        <D1Skeleton active>
          <DemoFlex direction="column">
            <D1ChatMessage role="assistant" author-name="AI" :avatar="{ label: 'AI' }" content="Loading message skeleton placeholder..." is-skeleton data-testid="skeleton"/>
          </DemoFlex>
        </D1Skeleton>
        <DemoBox class="d1-dark d1-background--surface d1-color--onSurface">
          <DemoFlex direction="column">
            <D1ChatMessage
              role="assistant"
              layout="feed"
              author-name="Gemini Neon"
              author-badge="AI"
              content="Dark mode message with screenshot-style action bar below."
              time="24m ago"
              copyable
              quotable
              regeneratable
              feedbackable
              palette="blue"
              data-testid="dark-message"
            />
          </DemoFlex>
        </DemoBox>
      </D1Group>

      <D1Group label="Interactive Controls & Event Log">
        <DemoFlex>
          <D1Button label="Layout: bubbles" size="sm" outline @click="interactiveLayout = 'bubbles'"/>
          <D1Button label="Layout: feed" size="sm" outline @click="interactiveLayout = 'feed'"/>
          <D1Button label="Role: assistant" size="sm" outline @click="interactiveRole = 'assistant'"/>
          <D1Button label="Role: user" size="sm" outline @click="interactiveRole = 'user'"/>
          <D1Button label="Role: operator" size="sm" outline @click="interactiveRole = 'operator'"/>
          <D1Button label="Role: system" size="sm" outline @click="interactiveRole = 'system'"/>
          <D1Button label="Status: streaming" size="sm" outline @click="interactiveStatus = 'streaming'"/>
          <D1Button label="Status: error" size="sm" outline @click="interactiveStatus = 'error'"/>
          <D1Button label="Status: read" size="sm" outline @click="interactiveStatus = 'read'"/>
          <D1Button :label="interactiveGrouped ? 'Grouped: On' : 'Grouped: Off'" size="sm" outline @click="interactiveGrouped = !interactiveGrouped"/>
          <D1Button :label="interactiveHighlighted ? 'Highlighted: On' : 'Highlighted: Off'" size="sm" outline @click="interactiveHighlighted = !interactiveHighlighted"/>
        </DemoFlex>
        <D1ChatMessage
          id="msg-interactive"
          :layout="interactiveLayout"
          :role="interactiveRole"
          :status="interactiveStatus"
          :grouped="interactiveGrouped"
          :highlighted="interactiveHighlighted"
          author-name="Interactive Author"
          author-badge="AI"
          :avatar="{ label: 'IA' }"
          content="Interactive message body — try toggling layout, role, status, grouped, and highlighted."
          time="Just now"
          copyable
          quotable
          regeneratable
          feedbackable
          editable
          data-testid="interactive"
          @quote="onQuote"
          @copy="onEvent('copy', $event)"
          @regenerate="onEvent('regenerate')"
          @feedback="onFeedback"
          @edit="onEvent('edit')"
          @retry="onEvent('retry')"
        />
        <DemoValue label="Last event" :value="eventName"/>
        <DemoValue label="Last quoted excerpt" :value="lastQuoted"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
