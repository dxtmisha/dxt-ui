<script setup lang="ts">
import { ref } from 'vue'
import type { TextareaAutosizeExpose } from '@dxtmisha/constructor/TextareaAutosize'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()

const valueControlled = ref<string>('First line of auto-growing text.\nSecond line grows the height automatically.')
const valueDisabledAutosize = ref<string>('Autosize is disabled here.\nLine 2\nLine 3\nLine 4\nLine 5')
const valueMaxlength = ref<string>('Up to 80 characters')
const valueDynamicToggle = ref<string>('Line 1\nLine 2\nLine 3')
const isAutosizeEnabled = ref<boolean>(true)

const valueEvents = ref<string>('')
const eventPayload = ref<string>('No input event yet')
const blockedCount = ref<number>(0)

const exposeRef = ref<TextareaAutosizeExpose | null>(null)
const valueExpose = ref<string>('Initial exposed text')
const exposeOutput = ref<string>('Not read yet')

const valueForm = ref<string>('')
const formStatus = ref<string>('Not submitted yet')

const isLifecycleMounted = ref<boolean>(true)
const multilineBoundaryValue = 'Line 1\nLine 2\nLine 3\nLine 4\nLine 5\nLine 6'
const lifecycleValue = 'Mounted textarea autosize\nVerifies resize observer and frame cleanup on unmount.'

const manipulationRef = ref<TextareaAutosizeExpose | null>(null)
const containerWidth = ref<string>('600px')
const valueManipulation = ref<string>(
  'Resize this container from wide to narrow to verify automatic height recalculation when long text wraps onto multiple lines. You can also paste, cut, select, replace, press Enter, Backspace, Delete, or Undo/Redo.'
)
const lastManipulationAction = ref<string>('ready')
const manipulationExposeValue = ref<string>('Not read yet')

const handleManipulationInput = (event: InputEvent): void => {
  const target = event.target as HTMLTextAreaElement | null
  const nextValue = target?.value ?? ''
  valueManipulation.value = nextValue
  lastManipulationAction.value = `input (${event.inputType || 'native'}, len=${nextValue.length})`
}

const handleManipulationPaste = (): void => {
  lastManipulationAction.value = 'paste'
}

const handleManipulationCut = (): void => {
  lastManipulationAction.value = 'cut'
}

const handleManipulationFocus = (): void => {
  lastManipulationAction.value = 'focus'
}

const handleManipulationBlur = (): void => {
  lastManipulationAction.value = 'blur'
}

const handleFillLongParagraph = (): void => {
  valueManipulation.value = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Автоматический перенос длинного текста при изменении ширины контейнера и вставке из буфера обмена. Học tiếng Việt — kiểm tra tự động điều chỉnh chiều cao khi thay đổi kích thước khung chứa.'
  lastManipulationAction.value = 'fill-long'
}

const handleFillTenLines = (): void => {
  valueManipulation.value = Array.from({ length: 10 }, (_, index) => `Line ${index + 1}: Autosize manipulation check`).join('\n')
  lastManipulationAction.value = 'fill-10-lines'
}

const handleReadManipulationExpose = (): void => {
  const value = manipulationRef.value?.getValue() ?? ''
  manipulationExposeValue.value = `len=${value.length}, lines=${value === '' ? 0 : value.split('\n').length}`
}

const handleControlledInput = (event: InputEvent): void => {
  const target = event.target as HTMLTextAreaElement | null
  valueControlled.value = target?.value ?? ''
}

const handleTrackedInput = (event: InputEvent): void => {
  const target = event.target as HTMLTextAreaElement | null
  const nextValue = target?.value ?? ''
  valueEvents.value = nextValue
  onEvent('input', { type: event.type, length: nextValue.length, value: nextValue })
  eventPayload.value = JSON.stringify({
    type: event.type,
    length: nextValue.length,
    value: nextValue
  })
}

const handleBlockedInput = (): void => {
  blockedCount.value += 1
}

const handleReadExpose = (): void => {
  exposeOutput.value = JSON.stringify({
    value: exposeRef.value?.getValue() ?? ''
  })
}

const handleSetMultiline = (): void => {
  valueExpose.value = 'Line 1: Auto-grown\nLine 2: Programmatic update\nLine 3: Third line\nLine 4: Fourth line'
}

const handleClearExpose = (): void => {
  valueExpose.value = ''
}

const handleFormInput = (event: InputEvent): void => {
  const target = event.target as HTMLTextAreaElement | null
  valueForm.value = target?.value ?? ''
}

const handleFormSubmit = (event: Event): void => {
  const form = event.target as HTMLFormElement | null
  const isValid = form?.checkValidity() ?? false
  formStatus.value = isValid
    ? `Submitted: "${valueForm.value}"`
    : 'Validation failed'
}

const handleFormReset = (): void => {
  valueForm.value = ''
  formStatus.value = 'Form reset'
}
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="TextareaAutosize">
    <D1Section class="demo-textarea-autosize-page" description="Textarea component that automatically adjusts its height based on content">
      <D1Group label="Basic Autosize & Controlled Value">
        <DemoBox>
          <D1TextareaAutosize
            class="demo-textarea-autosize-page__field"
            :value="valueControlled"
            placeholder="Start typing multiple lines..."
            aria-label="Controlled autosize textarea"
            @input="handleControlledInput"
          />
        </DemoBox>
        <DemoFlex align="center">
          <D1Button
            label="Append Line"
            size="sm"
            outline
            @click="valueControlled = `${valueControlled}\nAppended line`"
          />
          <D1Button
            label="Set Short Text"
            size="sm"
            outline
            @click="valueControlled = 'Short single line'"
          />
          <D1Button
            label="Clear"
            size="sm"
            outline
            @click="valueControlled = ''"
          />
        </DemoFlex>
        <DemoValue label="Value" :value="valueControlled"/>
      </D1Group>

      <D1Group label="Height Scale Variants (xs, sm, md, lg, xl, auto)">
        <DemoFlex>
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              height="xs"
              value="Height xs"
              aria-label="Textarea autosize height xs"
            />
          </DemoBox>
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              height="sm"
              value="Height sm"
              aria-label="Textarea autosize height sm"
            />
          </DemoBox>
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              height="md"
              value="Height md (default)"
              aria-label="Textarea autosize height md"
            />
          </DemoBox>
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              height="lg"
              value="Height lg"
              aria-label="Textarea autosize height lg"
            />
          </DemoBox>
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              height="xl"
              value="Height xl"
              aria-label="Textarea autosize height xl"
            />
          </DemoBox>
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              height="auto"
              value="Height auto"
              aria-label="Textarea autosize height auto"
            />
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Autosize Enabled vs Disabled & Dynamic Toggle">
        <DemoFlex>
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              :autosize="false"
              :rows="3"
              :cols="28"
              :value="valueDisabledAutosize"
              aria-label="Fixed height textarea with rows and cols"
            />
          </DemoBox>
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              :autosize="isAutosizeEnabled"
              :rows="2"
              :value="valueDynamicToggle"
              aria-label="Dynamically toggled autosize textarea"
            />
            <DemoFlex align="center">
              <D1Button
                label="Toggle Autosize"
                size="sm"
                outline
                @click="isAutosizeEnabled = !isAutosizeEnabled"
              />
            </DemoFlex>
            <DemoValue label="Autosize Enabled" :value="isAutosizeEnabled"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Native Attributes (rows, cols, maxlength, placeholder, inputAttrs)">
        <DemoFlex>
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              :rows="2"
              :cols="24"
              :maxlength="80"
              :value="valueMaxlength"
              placeholder="Max 80 characters..."
              aria-label="Textarea with maxlength and rows"
            />
          </DemoBox>
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              value="Configured via inputAttrs"
              :input-attrs="{
                id: 'demo-textarea-autosize-custom',
                name: 'notes',
                rows: 3,
                cols: 30,
                maxlength: 120,
                placeholder: 'Placeholder from inputAttrs',
                spellcheck: false,
                wrap: 'soft',
                'data-custom-textarea': 'yes',
                'aria-label': 'Textarea configured via inputAttrs'
              }"
            />
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="States & Guarded Actions (Disabled, Readonly)">
        <DemoFlex>
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              disabled
              value="Disabled textarea autosize content"
              aria-label="Disabled textarea autosize"
              @input="handleBlockedInput"
            />
          </DemoBox>
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              readonly
              value="Readonly textarea autosize content"
              aria-label="Readonly textarea autosize"
              @input="handleBlockedInput"
            />
          </DemoBox>
        </DemoFlex>
        <DemoValue label="Blocked Input Count" :value="blockedCount"/>
      </D1Group>

      <D1Group label="Events (@input)">
        <DemoBox>
          <D1TextareaAutosize
            class="demo-textarea-autosize-page__field"
            :value="valueEvents"
            placeholder="Type here to trigger @input events..."
            aria-label="Event tracked textarea autosize"
            @input="handleTrackedInput"
          />
        </DemoBox>
        <DemoValue label="Event Name" :value="eventName"/>
        <DemoValue label="Event Payload" :value="eventPayload"/>
      </D1Group>

      <D1Group label="Programmatic Expose (getValue, toFocus)">
        <DemoBox>
          <D1TextareaAutosize
            ref="exposeRef"
            class="demo-textarea-autosize-page__field"
            :value="valueExpose"
            placeholder="Type or update programmatically..."
            aria-label="Exposed API textarea autosize"
          />
        </DemoBox>
        <DemoFlex align="center">
          <D1Button label="Read getValue()" size="sm" @click="handleReadExpose"/>
          <D1Button label="Focus (toFocus)" size="sm" outline @click="exposeRef?.toFocus()"/>
          <D1Button label="Set Multiline" size="sm" outline @click="handleSetMultiline"/>
          <D1Button label="Clear" size="sm" outline @click="handleClearExpose"/>
        </DemoFlex>
        <DemoValue label="Expose Output" :value="exposeOutput"/>
      </D1Group>

      <D1Group label="Form Integration & Native Validation">
        <form @submit.prevent="handleFormSubmit" @reset="handleFormReset">
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              name="feedback"
              required
              :minlength="5"
              :maxlength="120"
              :value="valueForm"
              placeholder="Enter at least 5 characters..."
              aria-label="Required feedback textarea"
              @input="handleFormInput"
            />
          </DemoBox>
          <DemoFlex align="center">
            <D1Button label="Submit Form" type="submit" size="sm"/>
            <D1Button label="Fill Valid Text" size="sm" outline @click="valueForm = 'Valid feedback message'"/>
            <D1Button label="Reset Form" type="reset" size="sm" outline/>
          </DemoFlex>
        </form>
        <DemoValue label="Form Status" :value="formStatus"/>
      </D1Group>

      <D1Group label="Accessibility (ARIA Associations & Validation State)">
        <DemoBox>
          <p id="demo-textarea-a11y-label" class="d1-font--titleSmall">Project Summary</p>
          <D1TextareaAutosize
            class="demo-textarea-autosize-page__field"
            value="Accessible autosize description"
            aria-labelledby="demo-textarea-a11y-label"
            aria-describedby="demo-textarea-a11y-hint"
            aria-required="true"
            aria-invalid="false"
          />
          <p id="demo-textarea-a11y-hint" class="d1-font--bodySmall">
            Associated via aria-labelledby and aria-describedby; hidden measurement clone uses aria-hidden="true".
          </p>
        </DemoBox>
      </D1Group>

      <D1Group label="Boundary Values, Unicode, XSS & Narrow Container">
        <DemoFlex>
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              value=""
              placeholder="Empty string value"
              aria-label="Empty string textarea autosize"
            />
          </DemoBox>
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              :value="undefined"
              placeholder="Undefined value"
              aria-label="Undefined value textarea autosize"
            />
          </DemoBox>
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              value="0"
              aria-label="Numeric zero string textarea autosize"
            />
          </DemoBox>
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              value="   "
              aria-label="Whitespace only textarea autosize"
            />
          </DemoBox>
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              :value="multilineBoundaryValue"
              aria-label="Multiline auto-growth textarea autosize"
            />
          </DemoBox>
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              value="Привет · Học tiếng Việt · 🚀✨"
              aria-label="Unicode and emoji textarea autosize"
            />
          </DemoBox>
          <DemoBox>
            <D1TextareaAutosize
              class="demo-textarea-autosize-page__field"
              value="<img src=x onerror=alert(1)>"
              aria-label="XSS escaped textarea autosize"
            />
          </DemoBox>
        </DemoFlex>
        <DemoBox size="sm" class="demo-textarea-autosize-page__narrow">
          <D1TextareaAutosize
            class="demo-textarea-autosize-page__field"
            value="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
            aria-label="Narrow container unbroken string textarea autosize"
          />
        </DemoBox>
      </D1Group>

      <D1Group label="Container Resize & Field Manipulations (Resize, Paste, Cut, Select, Undo)">
        <DemoFlex align="center">
          <D1Button label="Width 200px" size="sm" outline @click="containerWidth = '200px'"/>
          <D1Button label="Width 360px" size="sm" outline @click="containerWidth = '360px'"/>
          <D1Button label="Width 600px" size="sm" outline @click="containerWidth = '600px'"/>
          <D1Button label="Width 100%" size="sm" outline @click="containerWidth = '100%'"/>
          <D1Button label="Fill Long Text" size="sm" outline @click="handleFillLongParagraph"/>
          <D1Button label="Fill 10 Lines" size="sm" outline @click="handleFillTenLines"/>
          <D1Button label="Read Manipulation Expose" size="sm" outline @click="handleReadManipulationExpose"/>
          <D1Button label="Clear Field" size="sm" outline @click="valueManipulation = ''"/>
        </DemoFlex>
        <div
          class="demo-textarea-autosize-page__resizable"
          data-testid="resizable-container"
          :style="{ width: containerWidth }"
        >
          <DemoBox>
            <D1TextareaAutosize
              ref="manipulationRef"
              class="demo-textarea-autosize-page__field"
              :value="valueManipulation"
              placeholder="Paste, cut, select, type, or resize container..."
              aria-label="Resizable and manipulatable textarea autosize"
              @input="handleManipulationInput"
              @paste="handleManipulationPaste"
              @cut="handleManipulationCut"
              @focus="handleManipulationFocus"
              @blur="handleManipulationBlur"
            />
          </DemoBox>
        </div>
        <DemoValue label="Container Width" :value="containerWidth"/>
        <DemoValue label="Last Action" :value="lastManipulationAction"/>
        <DemoValue label="Manipulation Length" :value="valueManipulation.length"/>
        <DemoValue label="Manipulation Expose" :value="manipulationExposeValue"/>
      </D1Group>

      <D1Group label="Lifecycle & Conditional Mount (v-if)">
        <DemoFlex align="center">
          <D1Button
            label="Toggle Mount"
            size="sm"
            outline
            @click="isLifecycleMounted = !isLifecycleMounted"
          />
          <DemoValue label="Mounted" :value="isLifecycleMounted"/>
        </DemoFlex>
        <DemoBox v-if="isLifecycleMounted">
          <D1TextareaAutosize
            class="demo-textarea-autosize-page__field"
            :value="lifecycleValue"
            aria-label="Conditionally mounted textarea autosize"
          />
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-textarea-autosize-page {
  &__field {
    width: 100%;
  }

  &__narrow {
    width: 100%;
    max-width: 240px;
  }

  &__resizable {
    max-width: 100%;
  }
}
</style>
