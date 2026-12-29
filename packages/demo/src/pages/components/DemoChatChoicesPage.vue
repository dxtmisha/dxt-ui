<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import type {
  ChatChoiceOption,
  ChatChoicesExpose,
  ChatChoicesMode,
  ChatChoicesValue
} from '@dxtmisha/constructor/ChatChoices'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()

const singleOptions: ChatChoiceOption[] = [
  { value: 'status', label: 'Check order status', description: 'Track delivery & courier ETA', recommended: true },
  { value: 'refund', label: 'Request refund', description: 'Return or exchange an item' },
  { value: 'operator', label: 'Talk to an operator', icon: 'support_agent' }
]

const multipleOptions: ChatChoiceOption[] = [
  { value: 'attachments', label: 'File attachments', icon: 'attach_file' },
  { value: 'quotes', label: 'Inline quoting', icon: 'format_quote' },
  { value: 'choices', label: 'Quick answer choices', icon: 'quiz' },
  { value: 'legacy', label: 'Deprecated API', disabled: true }
]

const confirmOptions: ChatChoiceOption[] = [
  { value: 'apply', label: 'Apply migration to staging', recommended: true },
  { value: 'dry-run', label: 'Run dry-run preview only' }
]

const singleValue = ref<ChatChoicesValue>(undefined)
const singleResolved = ref<boolean>(false)
const multipleValue = ref<ChatChoicesValue>(['quotes'])
const multipleResolved = ref<boolean>(false)

const interactiveMode = ref<ChatChoicesMode>('single')
const interactiveValue = ref<ChatChoicesValue>(undefined)
const interactiveResolved = ref<boolean>(false)
const interactiveCompact = ref<boolean>(false)
const interactiveDisabled = ref<boolean>(false)
const interactiveAllowCustom = ref<boolean>(true)
const interactiveAutoSubmit = ref<boolean>(true)
const submittedSummary = ref<string>('None')

const choicesReference = useTemplateRef<ChatChoicesExpose>('choicesReference')

const onSelect = (option: ChatChoiceOption, value: ChatChoicesValue): void => {
  onEvent('select', { option: option.value, value })
}

const onSubmit = (value: ChatChoicesValue, options: ChatChoiceOption[]): void => {
  onEvent('submit', { value, labels: options.map(item => item.label) })
  submittedSummary.value = JSON.stringify({ value, labels: options.map(item => item.label) })
}

const onCancel = (): void => {
  onEvent('cancel')
  submittedSummary.value = 'Cancelled'
}

const onCustom = (): void => {
  onEvent('custom')
  submittedSummary.value = 'Custom answer requested'
}

const onSingleSubmit = (value: ChatChoicesValue, options: ChatChoiceOption[]): void => {
  onSubmit(value, options)
  singleResolved.value = true
}

const onMultipleSubmit = (value: ChatChoicesValue, options: ChatChoiceOption[]): void => {
  onSubmit(value, options)
  multipleResolved.value = true
}

const resetAll = (): void => {
  singleValue.value = undefined
  singleResolved.value = false
  multipleValue.value = ['quotes']
  multipleResolved.value = false
  interactiveMode.value = 'single'
  interactiveValue.value = undefined
  interactiveResolved.value = false
  interactiveCompact.value = false
  interactiveDisabled.value = false
  interactiveAllowCustom.value = true
  interactiveAutoSubmit.value = true
  submittedSummary.value = 'None'
}
</script>

<template>
  <D1Page label="ChatChoices">
    <D1Section description="AI and operator clarifying questions with ready-made single, multiple, confirm, and historical resolved states">
      <D1Group label="Single Mode (Instant Answer + Custom Fallback)">
        <D1ChatChoices
          v-model="singleValue"
          question="How can I help you today?"
          description="Pick an option or write your own request below."
          mode="single"
          :options="singleOptions"
          :resolved="singleResolved"
          allow-custom
          custom-label="Write my own answer..."
          data-testid="single-mode"
          @select="onSelect"
          @submit="onSingleSubmit"
          @custom="onCustom"
        />
        <DemoFlex>
          <D1Button label="Unlock single prompt" size="sm" outline @click="singleResolved = false"/>
          <DemoValue label="Single value" :value="JSON.stringify(singleValue)"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Multiple Mode (Checklist + Confirm)">
        <D1ChatChoices
          v-model="multipleValue"
          question="Which chat modules should be enabled?"
          description="Select one or more capabilities and press Confirm."
          mode="multiple"
          :options="multipleOptions"
          :resolved="multipleResolved"
          allow-custom
          custom-label="Suggest another feature"
          data-testid="multiple-mode"
          @select="onSelect"
          @submit="onMultipleSubmit"
          @custom="onCustom"
        />
        <DemoFlex>
          <D1Button label="Unlock multiple prompt" size="sm" outline @click="multipleResolved = false"/>
          <DemoValue label="Multiple value" :value="JSON.stringify(multipleValue)"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Confirm Mode (With Options & Pure Confirm/Cancel)">
        <DemoFlex direction="column">
          <D1ChatChoices
            question="Ready to run database migration?"
            mode="confirm"
            :options="confirmOptions"
            :auto-submit="false"
            confirm-label="Run action"
            cancel-label="Skip"
            data-testid="confirm-options"
            @submit="onSubmit"
            @cancel="onCancel"
          />
          <D1ChatChoices
            question="Did this answer solve your issue?"
            description="Your feedback helps us improve support quality."
            mode="confirm"
            confirm-label="Yes, resolved"
            cancel-label="No, call operator"
            data-testid="confirm-bare"
            @submit="onSubmit"
            @cancel="onCancel"
          />
        </DemoFlex>
      </D1Group>

      <D1Group label="Resolved History, Compact & Disabled States">
        <DemoFlex direction="column">
          <D1ChatChoices
            question="Resolved single answer"
            mode="single"
            value="operator"
            resolved
            :options="singleOptions"
            data-testid="resolved-single"
          />
          <D1ChatChoices
            question="Resolved multiple answers (compact)"
            mode="multiple"
            :value="['attachments', 'quotes']"
            resolved
            compact
            :options="multipleOptions"
            data-testid="resolved-multiple"
          />
          <D1ChatChoices
            question="Disabled choices"
            disabled
            :options="singleOptions"
            data-testid="disabled"
          />
        </DemoFlex>
      </D1Group>

      <D1Group label="Custom Slots, Palettes, Dark Mode & RTL">
        <DemoFlex direction="column">
          <D1ChatChoices
            question="Custom option slot"
            :options="singleOptions"
            palette="emerald"
            data-testid="custom-slot"
            @submit="onSubmit"
          >
            <template #option="{ option, selected }">
              <span>{{ selected ? '★' : '○' }} {{ option.label }}</span>
            </template>
          </D1ChatChoices>
          <DemoBox class="d1-dark d1-background--surface d1-color--onSurface">
            <D1ChatChoices
              question="Dark theme choices"
              mode="multiple"
              :value="['quotes']"
              :options="multipleOptions"
              palette="blue"
              data-testid="dark"
              @submit="onSubmit"
            />
          </DemoBox>
          <D1ChatChoices
            dir="rtl"
            question="اختر إجراءً للمتابعة"
            :options="[
              { value: 'track', label: 'تتبع الطلب' },
              { value: 'agent', label: 'التحدث إلى موظف' }
            ]"
            data-testid="rtl"
          />
        </DemoFlex>
      </D1Group>

      <D1Group label="Interactive & Expose">
        <DemoFlex>
          <D1Button label="Mode: single" size="sm" outline @click="interactiveMode = 'single'"/>
          <D1Button label="Mode: multiple" size="sm" outline @click="interactiveMode = 'multiple'"/>
          <D1Button label="Mode: confirm" size="sm" outline @click="interactiveMode = 'confirm'"/>
          <D1Button :label="interactiveResolved ? 'Resolved: On' : 'Resolved: Off'" size="sm" outline @click="interactiveResolved = !interactiveResolved"/>
          <D1Button :label="interactiveCompact ? 'Compact: On' : 'Compact: Off'" size="sm" outline @click="interactiveCompact = !interactiveCompact"/>
          <D1Button :label="interactiveDisabled ? 'Disabled: On' : 'Disabled: Off'" size="sm" outline @click="interactiveDisabled = !interactiveDisabled"/>
          <D1Button :label="interactiveAllowCustom ? 'AllowCustom: On' : 'AllowCustom: Off'" size="sm" outline @click="interactiveAllowCustom = !interactiveAllowCustom"/>
          <D1Button :label="interactiveAutoSubmit ? 'AutoSubmit: On' : 'AutoSubmit: Off'" size="sm" outline @click="interactiveAutoSubmit = !interactiveAutoSubmit"/>
          <D1Button label="Expose: submit()" size="sm" outline @click="choicesReference?.submit()"/>
          <D1Button label="Expose: reset()" size="sm" outline @click="choicesReference?.reset()"/>
          <D1Button label="Reset all" size="sm" text @click="resetAll"/>
        </DemoFlex>
        <D1ChatChoices
          ref="choicesReference"
          v-model="interactiveValue"
          question="Interactive choice prompt"
          :mode="interactiveMode"
          :resolved="interactiveResolved"
          :compact="interactiveCompact"
          :disabled="interactiveDisabled"
          :allow-custom="interactiveAllowCustom"
          :auto-submit="interactiveAutoSubmit"
          :options="singleOptions"
          data-testid="interactive"
          @select="onSelect"
          @submit="onSubmit"
          @cancel="onCancel"
          @custom="onCustom"
        />
        <DemoValue label="Last event" :value="eventName"/>
        <DemoValue label="Last submission" :value="submittedSummary"/>
        <DemoValue label="Current modelValue" :value="JSON.stringify(interactiveValue)"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
