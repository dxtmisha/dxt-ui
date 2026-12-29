<script setup lang="ts">
import { ref } from 'vue'
import { useMeta } from '@dxtmisha/functional'
import type { EventClickValue } from '@dxtmisha/constructor'
import type { LinkExpose } from '@dxtmisha/constructor/Link'
import type { LinkProps } from '@dxtmisha/d1/D1Link'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { setTitle } = useMeta()
setTitle('Link')

const sizeList: NonNullable<LinkProps['size']>[] = ['xs', 'sm', 'md', 'lg', 'xl']

const paletteList: NonNullable<LinkProps['palette']>[] = [
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
  'slate',
  'gray',
  'zinc',
  'neutral',
  'stone',
  'black',
  'white'
]

const { eventName, onEvent } = useDemoEvent()
const eventPayload = ref<string>('No events triggered yet')
const clickToCount = ref<number>(0)
const blockedTriggerCount = ref<number>(0)
const trailingReadonlyCount = ref<number>(0)
const keyboardActivationCount = ref<number>(0)

const isDynamicFocus = ref<boolean>(false)
const isDynamicSelected = ref<boolean>(false)
const isDynamicReadonly = ref<boolean>(false)
const isDynamicDisabled = ref<boolean>(false)
const isDynamicUnderline = ref<boolean>(false)
const dynamicSize = ref<NonNullable<LinkProps['size']>>('md')
const isLifecycleMounted = ref<boolean>(true)

const exposeTarget = ref<LinkExpose | null>(null)
const exposeResult = ref<Record<string, unknown>>({})

const longSentence = 'Comprehensive multi-sentence documentation link label designed to verify truncation, wrapping, and container boundaries across viewports.'
const unbrokenText = 'A'.repeat(72)
const xssPayload = '<img src=x onerror=alert(1)>'

const handleClickEvent = (event: MouseEvent, value: EventClickValue): void => {
  onEvent('click', event, value)
  eventPayload.value = JSON.stringify({
    eventType: event.type,
    value
  })
}

const handleClickLiteEvent = (value: EventClickValue): void => {
  onEvent('clickLite', value)
  eventPayload.value = JSON.stringify(value)
}

const handleClickToEvent = (value: EventClickValue): void => {
  clickToCount.value += 1
  onEvent('clickTo', value)
  eventPayload.value = JSON.stringify({
    eventType: 'clickTo',
    value
  })
}

const handleBlockedTrigger = (): void => {
  blockedTriggerCount.value += 1
}

const handleReadonlyTrailing = (): void => {
  trailingReadonlyCount.value += 1
}

const handleKeyboardActivation = (event: KeyboardEvent): void => {
  if (event.key === 'Enter' || event.key === ' ') {
    keyboardActivationCount.value += 1
  }
}

const cycleDynamicSize = (): void => {
  const currentIndex = sizeList.indexOf(dynamicSize.value)
  const nextIndex = (currentIndex + 1) % sizeList.length
  dynamicSize.value = sizeList[nextIndex] ?? 'md'
}

const inspectExpose = (): void => {
  exposeResult.value = {
    value: exposeTarget.value?.getValue?.(),
    detail: exposeTarget.value?.getDetail?.()
  }
}
</script>

<template>
  <D1Page label="Link">
    <D1Section class="demo-link-page" description="Lightweight anchor link component that always renders <a> with optional leading/trailing icons, activity states, and navigation.">
      <D1Group tag-header="h2" label="Basic & Data Formats">
        <DemoBox>
          <DemoFlex>
            <D1Link label="Anchor Link" href="#demo-basic"/>
            <D1Link label="External New Tab (target=_blank)" href="https://example.com" target="_blank"/>
            <D1Link label="Router New Tab (to + target=_blank)" to="/" target="_blank"/>
            <D1Link label="Action Link (role button)"/>
            <D1Link :label="0" href="#zero" :value="0" :index="0"/>
            <D1Link :label="-3.14" href="#negative"/>
            <D1Link label="Custom Label ID" label-id="demo-link-custom-id" href="#custom-id"/>
            <D1Link href="#slot-only">
              <template #default>
                <span>Default Slot Content</span>
              </template>
            </D1Link>
            <D1Link label="Prop + " href="#slot-combined">
              <template #default>
                <span>Slot Suffix</span>
              </template>
            </D1Link>
          </DemoFlex>
        </DemoBox>
      </D1Group>

      <D1Group tag-header="h2" label="Icons & Modifiers">
        <DemoBox>
          <DemoFlex>
            <D1Link label="Leading Icon" href="#icon-leading" icon="arrow_back"/>
            <D1Link label="Trailing Icon" href="#icon-trailing" icon-trailing="arrow_forward"/>
            <D1Link label="Both Icons" href="#icon-both" icon="home" icon-trailing="open_in_new"/>
            <D1Link href="#icon-only" icon="home" aria-label="Go home"/>
            <D1Link label="Turn + Dir + Palette" href="#icon-mods" icon="arrow_back" icon-turn icon-dir icon-palette/>
            <D1Link label="Icon Hide + Attrs" href="#icon-hide" icon="star" icon-hide :icon-attrs="{ active: true }"/>
            <D1Link
              label="Trailing Modifiers"
              href="#icon-trailing-mods"
              icon="folder"
              icon-trailing="arrow_forward"
              icon-turn
              icon-dir
              icon-trailing-turn-only
              icon-trailing-dir-only
              icon-trailing-palette
            />
          </DemoFlex>
        </DemoBox>
      </D1Group>

      <D1Group tag-header="h2" label="Sizes & Underline">
        <DemoBox>
          <DemoFlex align="center">
            <D1Link
              v-for="sizeItem in sizeList"
              :key="sizeItem"
              :label="`Size ${sizeItem.toUpperCase()}`"
              :size="sizeItem"
              href="#sizes"
            />
            <D1Link label="Permanent Underline" href="#underline" underline/>
          </DemoFlex>
        </DemoBox>
      </D1Group>

      <D1Group tag-header="h2" label="States & Blocked Guards">
        <DemoBox>
          <DemoFlex>
            <D1Link label="Default" href="#state-default"/>
            <D1Link label="Focus Prop" focus href="#state-focus"/>
            <D1Link label="Selected" selected href="#state-selected"/>
            <D1Link label="Selected + Disabled" selected disabled href="#state-selected-disabled"/>
            <D1Link label="Selected + Readonly" selected readonly href="#state-selected-readonly"/>
            <D1Link
              label="Disabled (action)"
              disabled
              @click="handleBlockedTrigger"
            />
            <D1Link
              label="Disabled Link (href)"
              href="#disabled-blocked"
              disabled
              @click="handleBlockedTrigger"
            />
            <D1Link
              label="Readonly (action)"
              readonly
              @click="handleBlockedTrigger"
            />
            <D1Link
              label="Readonly Link (href)"
              href="#readonly-blocked"
              readonly
              @click="handleBlockedTrigger"
            />
            <D1Link
              label="Readonly + Trailing"
              href="#readonly-trailing"
              icon-trailing="arrow_forward"
              readonly
              @click="handleReadonlyTrailing"
            />
          </DemoFlex>
        </DemoBox>
        <DemoBox>
          <DemoFlex>
            <D1Link
              label="Dynamic Controlled Link"
              href="#dynamic-link"
              icon="link"
              icon-trailing="arrow_forward"
              :focus="isDynamicFocus"
              :selected="isDynamicSelected"
              :readonly="isDynamicReadonly"
              :disabled="isDynamicDisabled"
              :underline="isDynamicUnderline"
              :size="dynamicSize"
            />
          </DemoFlex>
        </DemoBox>
        <DemoFlex>
          <D1Button :label="isDynamicFocus ? 'focus: true' : 'focus: false'" size="sm" outline @click="isDynamicFocus = !isDynamicFocus"/>
          <D1Button :label="isDynamicSelected ? 'selected: true' : 'selected: false'" size="sm" outline @click="isDynamicSelected = !isDynamicSelected"/>
          <D1Button :label="isDynamicReadonly ? 'readonly: true' : 'readonly: false'" size="sm" outline @click="isDynamicReadonly = !isDynamicReadonly"/>
          <D1Button :label="isDynamicDisabled ? 'disabled: true' : 'disabled: false'" size="sm" outline @click="isDynamicDisabled = !isDynamicDisabled"/>
          <D1Button :label="isDynamicUnderline ? 'underline: true' : 'underline: false'" size="sm" outline @click="isDynamicUnderline = !isDynamicUnderline"/>
          <D1Button :label="`size: ${dynamicSize}`" size="sm" outline @click="cycleDynamicSize"/>
        </DemoFlex>
        <DemoValue label="blockedTriggerCount" :value="blockedTriggerCount"/>
        <DemoValue label="trailingReadonlyCount" :value="trailingReadonlyCount"/>
      </D1Group>

      <D1Group tag-header="h2" label="Palettes">
        <DemoBox>
          <DemoFlex>
            <D1Link
              v-for="palette in paletteList"
              :key="palette"
              :label="`Palette: ${palette}`"
              :palette="palette"
              href="#palettes"
              underline
            />
          </DemoFlex>
        </DemoBox>
      </D1Group>

      <D1Group tag-header="h2" label="Navigation, Inline Prose & Accessibility">
        <DemoBox>
          <DemoFlex>
            <D1Link label="Internal Anchor" href="#navigation-anchor"/>
            <D1Link
              label="External Link"
              href="https://example.com"
              target="_blank"
              rel="noopener noreferrer"
              icon-trailing="open_in_new"
            />
            <D1Link
              label="Router String (/)"
              to="/"
              @click-to="handleClickToEvent"
            />
            <D1Link
              label="Router Object (home)"
              :to="{ name: 'home' }"
              @click-to="handleClickToEvent"
            />
          </DemoFlex>
        </DemoBox>
        <DemoBox>
          <p class="demo-link-page__prose">
            Inline text with <D1Link label="default inline link" href="#inline-default"/> and <D1Link label="underlined inline link" href="#inline-underline" underline/> for readability checks.
          </p>
          <DemoFlex>
            <D1Link
              label="Keyboard Focusable Anchor"
              href="#kbd-anchor"
            />
            <D1Link
              label="Keyboard Focusable Action"
              icon="keyboard"
              @click="handleClickEvent"
              @keydown="handleKeyboardActivation"
            />
          </DemoFlex>
        </DemoBox>
        <DemoValue label="clickToCount" :value="clickToCount"/>
        <DemoValue label="keyboardActivationCount" :value="keyboardActivationCount"/>
      </D1Group>

      <D1Group tag-header="h2" label="Events & Expose">
        <DemoBox>
          <DemoFlex>
            <D1Link
              ref="exposeTarget"
              label="Interactive Link"
              icon="touch_app"
              icon-trailing="arrow_forward"
              value="link-value"
              :detail="{ source: 'demo', section: 'events' }"
              @click="handleClickEvent"
              @click-lite="handleClickLiteEvent"
            />
          </DemoFlex>
        </DemoBox>
        <DemoFlex>
          <D1Button label="Read Expose Methods" size="sm" @click="inspectExpose"/>
        </DemoFlex>
        <DemoValue label="expose" :value="exposeResult"/>
        <DemoValue label="event" :value="eventName"/>
        <DemoValue label="payload" :value="eventPayload"/>
      </D1Group>

      <D1Group tag-header="h2" label="Boundary & Edge Cases">
        <DemoBox>
          <DemoFlex direction="column" align="start">
            <D1Link label="" href="#empty" aria-label="Empty label link"/>
            <D1Link label="   " href="#whitespace" aria-label="Whitespace label link"/>
            <D1Link label="A" href="#single"/>
            <D1Link :label="longSentence" href="#long" icon="description" icon-trailing="open_in_new"/>
            <D1Link :label="unbrokenText" href="#unbroken"/>
            <D1Link label="Học tiếng Việt / Привет мир 🚀🔥✨" href="#unicode" icon="translate"/>
            <D1Link :label="xssPayload" href="#xss" icon="security"/>
          </DemoFlex>
        </DemoBox>
        <DemoBox>
          <div class="demo-link-page__narrow">
            <D1Link
              :label="longSentence"
              href="#narrow"
              icon="view_column"
              icon-trailing="chevron_right"
            />
          </div>
        </DemoBox>
      </D1Group>

      <D1Group tag-header="h2" label="Lifecycle (Mount / Unmount)">
        <DemoFlex>
          <D1Button
            :label="isLifecycleMounted ? 'Unmount Link' : 'Mount Link'"
            size="sm"
            outline
            @click="isLifecycleMounted = !isLifecycleMounted"
          />
          <DemoValue label="mounted" :value="isLifecycleMounted"/>
        </DemoFlex>
        <DemoBox>
          <DemoFlex>
            <D1Link
              v-if="isLifecycleMounted"
              label="Lifecycle Managed Link"
              href="#lifecycle"
              icon="autorenew"
            />
          </DemoFlex>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-link-page {
  &__prose {
    margin: 0 0 12px;
  }

  &__narrow {
    max-width: 240px;
  }
}
</style>
