<script setup lang="ts">
import { ref } from 'vue'
import type { EventClickValue } from '@dxtmisha/constructor'
import type { ListItemExpose } from '@dxtmisha/constructor/ListItem'
import type { ListItemProps } from '@dxtmisha/d1/D1ListItem'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const paletteList: NonNullable<ListItemProps['palette']>[] = [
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

const controlPositionList: NonNullable<ListItemProps['controlPosition']>[] = [
  'start',
  'end',
  'autoSm',
  'autoMd',
  'autoLg',
  'autoXl',
  'auto2xl'
]

const { eventName, onEvent } = useDemoEvent()
const eventPayload = ref<string>('No events triggered yet')

const filterQuery = ref<string>('app')
const filterActive = ref<boolean>(true)
const selectedCheckbox = ref<boolean>(true)
const selectedRadio = ref<string>('alpha')
const lazyEnabled = ref<boolean>(true)
const lazyCacheHeight = ref<boolean>(true)

const isDynamicFocus = ref<boolean>(false)
const isDynamicOpen = ref<boolean>(false)
const isDynamicSelected = ref<boolean>(false)
const isDynamicDisabled = ref<boolean>(false)
const isDynamicReadonly = ref<boolean>(false)
const isDynamicLoading = ref<boolean>(false)
const isSkeletonActive = ref<boolean>(true)
const isLifecycleMounted = ref<boolean>(true)

const blockedTriggerCount = ref<number>(0)
const keyboardActivationCount = ref<number>(0)

const exposeTarget = ref<ListItemExpose | null>(null)
const exposeResult = ref<Record<string, unknown>>({})

const longSentence = 'This is a comprehensive multi-sentence list item label designed to verify wrapping behavior, spacing consistency, and container boundaries across viewports.'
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

const handleBlockedTrigger = (): void => {
  blockedTriggerCount.value += 1
}

const handleKeyboardActivation = (event: KeyboardEvent): void => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    keyboardActivationCount.value += 1
  }
}

const checkExpose = (): void => {
  exposeResult.value = {
    value: exposeTarget.value?.getValue?.(),
    detail: exposeTarget.value?.getDetail?.()
  }
}
</script>

<template>
  <D1Page label="ListItem">
    <D1Section class="demo-list-item-page" description="Versatile list item component for displaying structured content">
      <D1Group label="Basic & Data Formats">
        <DemoBox>
          <div role="listbox" aria-label="Basic list items">
            <D1ListItem label="Simple Label"/>
            <D1ListItem>Default Slot Label</D1ListItem>
            <D1ListItem
              :label="0"
              :caption="0"
              :description="0"
              :badge="0"
            />
            <D1ListItem
              label="Full Text Composition"
              prefix="01"
              caption="Caption"
              suffix="Shortcut"
              description="Detailed description text for this list item"
            />
            <D1ListItem
              label="Decorative Caption"
              caption="Hidden from screen readers"
              caption-decorative
            />
          </div>
        </DemoBox>
      </D1Group>

      <D1Group label="States & Blocked Guards">
        <DemoBox>
          <div role="listbox" aria-label="List item states">
            <D1ListItem label="Default"/>
            <D1ListItem label="Focus" focus/>
            <D1ListItem label="Open" open/>
            <D1ListItem label="Selected" selected/>
            <D1ListItem label="Selected Child" selected-child/>
            <D1ListItem
              label="Readonly (guarded)"
              readonly
              @click="handleBlockedTrigger"
            />
            <D1ListItem
              label="Disabled (guarded)"
              disabled
              @click="handleBlockedTrigger"
            />
            <D1ListItem
              label="Loading Boolean (guarded)"
              loading
              @click="handleBlockedTrigger"
            />
            <D1ListItem
              label="Loading Object"
              :loading="{ visible: true, circular: true }"
            />
            <D1ListItem
              label="Dynamic Controlled Item"
              description="Controlled via local buttons below"
              icon="tune"
              :focus="isDynamicFocus"
              :open="isDynamicOpen"
              :selected="isDynamicSelected"
              :disabled="isDynamicDisabled"
              :readonly="isDynamicReadonly"
              :loading="isDynamicLoading"
            />
          </div>
        </DemoBox>
        <DemoFlex>
          <D1Button
            :label="isDynamicFocus ? 'focus: true' : 'focus: false'"
            size="sm"
            outline
            @click="isDynamicFocus = !isDynamicFocus"
          />
          <D1Button
            :label="isDynamicOpen ? 'open: true' : 'open: false'"
            size="sm"
            outline
            @click="isDynamicOpen = !isDynamicOpen"
          />
          <D1Button
            :label="isDynamicSelected ? 'selected: true' : 'selected: false'"
            size="sm"
            outline
            @click="isDynamicSelected = !isDynamicSelected"
          />
          <D1Button
            :label="isDynamicDisabled ? 'disabled: true' : 'disabled: false'"
            size="sm"
            outline
            @click="isDynamicDisabled = !isDynamicDisabled"
          />
          <D1Button
            :label="isDynamicReadonly ? 'readonly: true' : 'readonly: false'"
            size="sm"
            outline
            @click="isDynamicReadonly = !isDynamicReadonly"
          />
          <D1Button
            :label="isDynamicLoading ? 'loading: true' : 'loading: false'"
            size="sm"
            outline
            @click="isDynamicLoading = !isDynamicLoading"
          />
        </DemoFlex>
        <DemoValue label="blockedTriggerCount" :value="blockedTriggerCount"/>
      </D1Group>

      <D1Group label="Skeleton">
        <DemoFlex>
          <D1Button
            :label="isSkeletonActive ? 'isSkeleton: true' : 'isSkeleton: false'"
            size="sm"
            outline
            @click="isSkeletonActive = !isSkeletonActive"
          />
        </DemoFlex>
        <DemoBox>
          <D1Skeleton :active="isSkeletonActive">
            <div role="listbox" aria-label="Skeleton list items">
              <D1ListItem
                is-skeleton
                prefix="01"
                caption="Meta"
                suffix="END"
                description="Short skeleton description"
              >
                Skeleton Item A
              </D1ListItem>
              <D1ListItem
                is-skeleton
                description="A longer description demonstrating skeleton sizing across text lines"
              >
                Skeleton Item B with Longer Label
              </D1ListItem>
            </div>
          </D1Skeleton>
        </DemoBox>
      </D1Group>

      <D1Group label="Icons & Alignment">
        <DemoBox>
          <div role="listbox" aria-label="Icon and alignment list items">
            <D1ListItem label="Icon String" icon="home"/>
            <D1ListItem label="Icon Object" :icon="{ icon: 'person', size: 'sm' }" :icon-attrs="{ active: true }"/>
            <D1ListItem label="Icon Palette" icon="star" icon-palette/>
            <D1ListItem label="Trailing Icon" icon="folder" icon-trailing="chevron_right"/>
            <D1ListItem label="Trailing Icon Turned" icon="tune" icon-trailing="keyboard_arrow_down" icon-turn/>
            <D1ListItem label="Trailing Turn Only" icon="arrow_forward" icon-trailing="expand_more" icon-turn icon-trailing-turn-only/>
            <D1ListItem label="Icon Dir (RTL)" icon="arrow_back" icon-dir/>
            <D1ListItem label="Trailing Dir Only" icon="folder" icon-trailing="arrow_forward" icon-dir icon-trailing-dir-only/>
            <D1ListItem label="Trailing Palette" icon="notifications" icon-trailing="circle" icon-trailing-palette/>
            <D1ListItem label="Hidden Icon" icon="lock" icon-hide/>
            <D1ListItem label="Icon Align Center" icon="settings" icon-align="center"/>
            <D1ListItem label="Icon Align Edge (default)" icon="settings" icon-align="edge"/>
            <D1ListItem
              label="Icon Top Aligned"
              description="When description wraps onto multiple lines, iconTop aligns the leading and trailing icons to the first line."
              icon="info"
              icon-trailing="open_in_new"
              icon-top
            />
          </div>
        </DemoBox>
      </D1Group>

      <D1Group label="Badges">
        <DemoBox>
          <div role="listbox" aria-label="Badge list items">
            <D1ListItem label="Badge String" icon="inbox" badge="new"/>
            <D1ListItem label="Badge Number" icon="mail" :badge="12"/>
            <D1ListItem label="Badge Object" icon="notifications" :badge="{ label: 120, labelMax: 99 }"/>
            <D1ListItem label="Badge Dot" icon="chat" badge-dot/>
            <D1ListItem label="Badge with badgeAttrs" icon="star" badge="VIP" :badge-attrs="{ palette: 'amber' }"/>
          </div>
        </DemoBox>
      </D1Group>

      <D1Group label="Selection Styles & Control Position">
        <DemoBox>
          <div role="listbox" aria-label="Selection style list items">
            <D1ListItem
              label="Selection None"
              selection-style="none"
              selected
            />
            <D1ListItem
              label="Selection Checkbox (click to toggle)"
              selection-style="checkbox"
              :selected="selectedCheckbox"
              :checkbox-attrs="{ palette: 'blue' }"
              @click="selectedCheckbox = !selectedCheckbox"
            />
            <D1ListItem
              label="Selection Radio Alpha"
              selection-style="radio"
              :selected="selectedRadio === 'alpha'"
              :radio-attrs="{ name: 'demo-list-radio' }"
              @click="selectedRadio = 'alpha'"
            />
            <D1ListItem
              label="Selection Radio Beta"
              selection-style="radio"
              :selected="selectedRadio === 'beta'"
              :radio-attrs="{ name: 'demo-list-radio' }"
              @click="selectedRadio = 'beta'"
            />
            <D1ListItem
              label="Selection Checkmark (selected)"
              selection-style="checkmark"
              selected
              icon-checkbox="check"
            />
            <D1ListItem
              label="Selection Checkmark (unselected)"
              selection-style="checkmark"
              :selected="false"
              icon-checkbox="check"
            />
            <D1ListItem
              v-for="position in controlPositionList"
              :key="position"
              :label="`Control Position: ${position}`"
              selection-style="checkbox"
              selected
              :control-position="position"
            />
          </div>
        </DemoBox>
      </D1Group>

      <D1Group label="Highlight & Filter Mode">
        <DemoFlex>
          <D1Button label="Query: 'app'" size="sm" @click="filterQuery = 'app'"/>
          <D1Button label="Query: 'ban'" size="sm" @click="filterQuery = 'ban'"/>
          <D1Button label="Query: 'a' (short)" size="sm" outline @click="filterQuery = 'a'"/>
          <D1Button label="Clear Query" size="sm" outline @click="filterQuery = ''"/>
          <D1Button
            :label="filterActive ? 'filterMode: true' : 'filterMode: false'"
            size="sm"
            outline
            @click="filterActive = !filterActive"
          />
        </DemoFlex>
        <DemoValue label="query" :value="filterQuery"/>
        <DemoBox>
          <div role="listbox" aria-label="Filtered list items">
            <D1ListItem label="Apple Juice" value="fruit-apple" :highlight="filterQuery" :filter-mode="filterActive"/>
            <D1ListItem label="Pineapple" value="fruit-pineapple" :highlight="filterQuery" :filter-mode="filterActive"/>
            <D1ListItem label="Banana" value="fruit-banana" :highlight="filterQuery" :filter-mode="filterActive"/>
            <D1ListItem label="Match by value (apple)" value="apple" :highlight="filterQuery" :filter-mode="filterActive"/>
            <D1ListItem label="Match by search metadata" value="orchard" search="apple orchard cider" :highlight="filterQuery" :filter-mode="filterActive"/>
            <D1ListItem label="Min length 3 highlight" :highlight="filterQuery" :highlight-length-start="3" :filter-mode="filterActive"/>
          </div>
        </DemoBox>
      </D1Group>

      <D1Group label="Sizes, Dense & Dividers">
        <DemoBox>
          <div role="listbox" aria-label="Size and divider list items">
            <D1ListItem label="Size SM" size="sm" icon="looks_one"/>
            <D1ListItem label="Size MD (default)" size="md" icon="looks_two"/>
            <D1ListItem label="Size LG" size="lg" icon="looks_3"/>
            <D1ListItem label="Dense Item 1" dense divider icon="compress"/>
            <D1ListItem label="Dense Item 2 (with divider)" dense divider icon="compress"/>
            <D1ListItem label="Dense Item 3 (with divider)" dense divider icon="compress"/>
          </div>
        </DemoBox>
      </D1Group>

      <D1Group label="Palettes & Custom Fill">
        <DemoBox>
          <div role="listbox" aria-label="Palette and custom fill list items">
            <D1ListItem
              v-for="palette in paletteList"
              :key="palette"
              :label="`Palette: ${palette}`"
              :palette="palette"
              selected
              icon="palette"
            />
            <D1ListItem label="Palette Blue Open" palette="blue" open icon="info"/>
            <D1ListItem label="Palette Green Focus" palette="green" focus icon="check_circle"/>
            <D1ListItem label="Custom Hex Fill" fill="#ff0000" icon="palette"/>
            <D1ListItem label="Custom RGB Fill" fill="rgb(0, 128, 255)" icon="palette"/>
            <D1ListItem label="Custom RGBA Fill" fill="rgba(255, 165, 0, 0.4)" icon="palette"/>
          </div>
        </DemoBox>
      </D1Group>

      <D1Group label="Tags & Links">
        <DemoBox>
          <div role="group" aria-label="Tag and link list items">
            <D1ListItem label="Tag Button" tag="button" type="button" role="button" icon="smart_button"/>
            <div role="list" aria-label="Div and span list items">
              <D1ListItem label="Tag Div (default)" tag="div" role="listitem" icon="crop_square"/>
              <D1ListItem label="Tag Span" tag="span" role="listitem" icon="text_fields"/>
            </div>
            <ul class="demo-list-item-page__list">
              <D1ListItem label="Tag Li" tag="li" role="listitem" icon="format_list_bulleted"/>
            </ul>
            <D1ListItem label="Anchor Link (href)" href="#demo-anchor" role="link" icon="link"/>
            <D1ListItem label="Disabled Link (omits href)" href="#disabled-link" disabled role="link" icon="link_off"/>
            <D1ListItem label="Router Navigation (to string)" to="/component-list-item" role="link" icon="route"/>
            <D1ListItem label="Router Route Object (to)" :to="{ name: 'component-list-item' }" role="link" icon="route"/>
            <D1ListItem label="External Link (target=_blank)" href="https://example.com" target="_blank" role="link" icon="open_in_new"/>
            <D1ListItem label="Router New Tab (to + target=_blank)" :to="{ name: 'home' }" target="_blank" role="link" icon="open_in_new"/>
          </div>
        </DemoBox>
      </D1Group>

      <D1Group label="Accessibility (A11y)">
        <DemoBox>
          <div role="listbox" aria-label="Listbox accessibility items">
            <D1ListItem label="Role Option (selected)" role="option" selected/>
            <D1ListItem
              label="Custom Element IDs"
              label-id="demo-list-item-label-id"
              prefix="PRE"
              prefix-id="demo-list-item-prefix-id"
              suffix="SUF"
              suffix-id="demo-list-item-suffix-id"
              description="Custom IDs description"
              description-id="demo-list-item-description-id"
            />
            <D1ListItem
              label="Keyboard Focusable Item"
              description="Focus via Tab and press Enter or Space"
              icon="keyboard"
              tabindex="0"
              role="option"
              @keydown="handleKeyboardActivation"
            />
          </div>
          <div role="menu" aria-label="Menu accessibility items">
            <D1ListItem label="Role Menuitem" role="menuitem" selected/>
            <D1ListItem label="Role Menuitem Radio (selected)" role="menuitemradio" selected/>
            <D1ListItem label="Role Menuitem Checkbox" role="menuitemcheckbox" :selected="false"/>
          </div>
          <div role="group" aria-label="Checkable role items">
            <D1ListItem label="Role Checkbox (selected)" role="checkbox" selected/>
            <D1ListItem label="Role Radio (unselected)" role="radio" :selected="false"/>
            <D1ListItem label="Role Switch (selected)" role="switch" selected/>
          </div>
        </DemoBox>
        <DemoValue label="keyboardActivationCount" :value="keyboardActivationCount"/>
      </D1Group>

      <D1Group label="Lazy Rendering">
        <DemoFlex>
          <D1Button
            :label="lazyEnabled ? 'lazy: true' : 'lazy: false'"
            size="sm"
            @click="lazyEnabled = !lazyEnabled"
          />
          <D1Button
            :label="lazyCacheHeight ? 'lazyCacheHeight: true' : 'lazyCacheHeight: false'"
            size="sm"
            outline
            @click="lazyCacheHeight = !lazyCacheHeight"
          />
        </DemoFlex>
        <DemoBox>
          <div class="demo-list-item-page__lazy" role="listbox" aria-label="Lazy list items">
            <D1ListItem
              v-for="itemIndex in 16"
              :key="itemIndex"
              :label="`Lazy Item ${itemIndex}`"
              :description="`Deferred content row #${itemIndex}`"
              :lazy="lazyEnabled"
              lazy-margin="64px 0px"
              :lazy-cache-height="lazyCacheHeight"
              icon="bolt"
            />
          </div>
        </DemoBox>
      </D1Group>

      <D1Group label="Slots">
        <DemoBox>
          <div role="list" aria-label="Slot showcase list">
            <D1ListItem role="listitem">
              <template #leading>
                <D1Avatar label="LI" size="sm"/>
              </template>
              <template #prefix>
                <span>[PRE]</span>
              </template>
              <template #default>
                <strong>Default Label Slot</strong>
              </template>
              <template #caption>
                <span>Caption Slot</span>
              </template>
              <template #suffix>
                <span>Suffix Slot</span>
              </template>
              <template #description>
                <em>Custom Description Slot</em>
              </template>
              <template #body>
                <div>Extra Body Slot Content</div>
              </template>
              <template #trailing>
                <D1Chip label="Trailing Slot" size="sm"/>
              </template>
            </D1ListItem>
          </div>
        </DemoBox>
      </D1Group>

      <D1Group label="Events & Expose">
        <DemoBox>
          <div role="listbox" aria-label="Interactive event list item">
            <D1ListItem
              ref="exposeTarget"
              label="Interactive ListItem"
              description="Click or press Enter to trigger click and clickLite events"
              icon="touch_app"
              icon-trailing="arrow_forward"
              prefix="ID"
              caption="CAP"
              suffix="SUF"
              :index="1"
              value="list-item-value"
              :detail="{ source: 'demo' }"
              parent="root-group"
              :list-id="42"
              tabindex="0"
              @click="handleClickEvent"
              @click-lite="handleClickLiteEvent"
            />
          </div>
        </DemoBox>
        <DemoFlex>
          <D1Button label="Read Expose Methods" size="sm" @click="checkExpose"/>
        </DemoFlex>
        <DemoValue label="expose" :value="exposeResult"/>
        <DemoValue label="event" :value="eventName"/>
        <DemoValue label="payload" :value="eventPayload"/>
      </D1Group>

      <D1Group label="Boundary & Edge Cases">
        <DemoBox>
          <div role="listbox" aria-label="Boundary list items">
            <D1ListItem label="" description="Empty string label"/>
            <D1ListItem label="   " description="Whitespace-only label"/>
            <D1ListItem :label="undefined" description="Undefined label"/>
            <D1ListItem label="A" description="Single character label"/>
            <D1ListItem :label="longSentence" description="Multi-sentence wrapping check"/>
            <D1ListItem :label="unbrokenText" description="Unbroken string overflow check"/>
            <D1ListItem
              label="Học tiếng Việt / Привет мир 🚀🔥✨"
              caption="Diacritics & Emoji"
              description="Unicode rendering verification across scripts"
              icon="translate"
            />
            <D1ListItem
              :label="xssPayload"
              description="XSS string rendered safely as escaped text"
              icon="security"
            />
            <D1ListItem
              :label="xssPayload"
              highlight="img"
              description="XSS string with active highlight rendered safely as escaped text"
              icon="security"
            />
          </div>
        </DemoBox>
        <DemoBox>
          <div class="demo-list-item-page__narrow" role="listbox" aria-label="Narrow list item">
            <D1ListItem
              :label="longSentence"
              prefix="240px"
              caption="Narrow"
              suffix="END"
              description="Constrained 240px container wrapping check"
              icon="view_column"
              badge="99+"
            />
          </div>
        </DemoBox>
      </D1Group>

      <D1Group label="Lifecycle (Mount / Unmount)">
        <DemoFlex>
          <D1Button
            :label="isLifecycleMounted ? 'Unmount Item' : 'Mount Item'"
            size="sm"
            outline
            @click="isLifecycleMounted = !isLifecycleMounted"
          />
          <DemoValue label="mounted" :value="isLifecycleMounted"/>
        </DemoFlex>
        <DemoBox>
          <div role="listbox" aria-label="Lifecycle managed list item">
            <D1ListItem
              v-if="isLifecycleMounted"
              label="Lifecycle Managed Lazy Item"
              description="Toggled via v-if to verify observer cleanup"
              lazy
              icon="autorenew"
            />
          </div>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-list-item-page {
  &__list {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__lazy {
    max-height: 200px;
    overflow-y: auto;
  }

  &__narrow {
    max-width: 240px;
  }
}
</style>
