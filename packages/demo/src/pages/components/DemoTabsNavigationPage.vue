<script setup lang="ts">
import { ref } from 'vue'
import type { ListSelectedList } from '@dxtmisha/functional'
import type { EventClickValue } from '@dxtmisha/constructor'
import type { TabsNavigationExpose } from '@dxtmisha/constructor/TabsNavigation'
import type { TabsNavigationProps } from '@dxtmisha/d1/D1TabsNavigation'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()

const selectedBasic = ref<ListSelectedList | undefined>('analytics')
const selectedModelSelected = ref<ListSelectedList | undefined>('overview')
const isDividerVisible = ref<boolean>(true)
const isSkeletonTabs = ref<boolean>(false)
const isWideDynamicList = ref<boolean>(false)
const selectedCustomKeys = ref<number>(0)
const selectedRecord = ref<string>('beta')
const selectedScroll = ref<string>('tab-1')
const scrollAlign = ref<NonNullable<TabsNavigationProps['horizontalScrollAlign']>>('left')
const scrollBleed = ref<boolean>(true)
const selectedSlots = ref<string>('overview')
const selectedEvents = ref<ListSelectedList | undefined>('first')
const selectedA11y = ref<string>('general')
const eventPayload = ref<string>('No events triggered yet')
const exposeIdsOutput = ref<string>('Not read yet')
const isMountedDemo = ref<boolean>(true)

const tabsNavigationRef = ref<TabsNavigationExpose | null>(null)

const basicTabs = [
  { value: 'overview', label: 'Overview', icon: 'home' },
  { value: 'analytics', label: 'Analytics', icon: 'analytics', badge: '4' },
  { value: 'reports', label: 'Reports', icon: 'description' },
  { value: 'disabled', label: 'Disabled', icon: 'block', disabled: true },
  { value: 'settings', label: 'Settings', icon: 'settings' }
]

const customKeyTabs = [
  { id: 0, title: '0 (Zero Value)' },
  { id: 1, title: 'First Option' },
  { id: 2, title: 'Second Option' }
]

const recordTabs: Record<string, string> = {
  alpha: 'Alpha Record',
  beta: 'Beta Record',
  gamma: 'Gamma Record'
}

const longTabs = Array.from({ length: 14 }, (_, index) => ({
  value: `tab-${index + 1}`,
  label: `Section ${index + 1}`,
  icon: index % 2 === 0 ? 'folder' : 'star'
}))

const a11yTabs = [
  { value: 'general', label: 'General', icon: 'tune' },
  { value: 'security', label: 'Security', icon: 'shield' },
  { value: 'notifications', label: 'Notifications', icon: 'notifications' },
  { value: 'billing', label: 'Billing', icon: 'credit_card', disabled: true }
]

const boundaryTabs = [
  { 'value': 'empty', 'label': '', 'aria-label': 'Empty label tab' },
  { 'value': 'whitespace', 'label': '   ', 'aria-label': 'Whitespace label tab' },
  { value: '0', label: '0' },
  { value: 'quoted "val"', label: 'Quoted value' },
  { value: 'unicode', label: 'Привет · Học tiếng Việt · 🚀' },
  { value: 'xss', label: '<img src=x onerror=alert(1)>' },
  { value: 'long', label: 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' }
]

const onTabClick = (_event: MouseEvent, value: EventClickValue): void => {
  onEvent('click', value)
  eventPayload.value = JSON.stringify({ event: 'click', value: value.value })
}

const onTabClickLite = (value: EventClickValue): void => {
  onEvent('clickLite', value)
  eventPayload.value = JSON.stringify({ event: 'clickLite', value: value.value })
}

const onUpdateSelected = (value: ListSelectedList | undefined): void => {
  onEvent('update:selected', value)
  eventPayload.value = JSON.stringify({ event: 'update:selected', selected: value })
}

const onUpdateModelSelected = (value: ListSelectedList | undefined): void => {
  onEvent('update:modelSelected', value)
  eventPayload.value = JSON.stringify({ event: 'update:modelSelected', selected: value })
}

const readExposeIds = (): void => {
  exposeIdsOutput.value = JSON.stringify(tabsNavigationRef.value?.ids() ?? {})
}
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="TabsNavigation">
    <D1Section description="Component for managing navigation between tabs. Supports horizontal scrolling, selection management, and focus.">
      <D1Group label="Basic, Divider, Disabled State & v-model:selected">
        <DemoFlex align="center">
          <D1Button label="Select Overview" size="sm" @click="selectedBasic = 'overview'"/>
          <D1Button label="Select Reports" size="sm" @click="selectedBasic = 'reports'"/>
          <D1Button label="Select Settings" size="sm" @click="selectedBasic = 'settings'"/>
          <D1Button label="Clear Selection" size="sm" outline @click="selectedBasic = undefined"/>
          <D1Button :label="`Divider: ${isDividerVisible}`" size="sm" outline @click="isDividerVisible = !isDividerVisible"/>
          <D1Button :label="`Long Labels: ${isWideDynamicList}`" size="sm" outline @click="isWideDynamicList = !isWideDynamicList"/>
          <D1Button :label="`Skeleton: ${isSkeletonTabs}`" size="sm" outline @click="isSkeletonTabs = !isSkeletonTabs"/>
        </DemoFlex>
        <D1Skeleton :active="isSkeletonTabs">
          <D1TabsNavigation
            v-model:selected="selectedBasic"
            :divider="isDividerVisible"
            :item-attrs="{ isSkeleton: isSkeletonTabs }"
            :list="isWideDynamicList ? longTabs : basicTabs"
            aria-label="Primary tabs navigation"
          />
        </D1Skeleton>
        <DemoValue label="Selected Basic" :value="selectedBasic ?? 'undefined'"/>
        <D1TabsNavigation
          v-model:model-selected="selectedModelSelected"
          :list="basicTabs"
          aria-label="Model selected tabs navigation"
        />
        <DemoValue label="v-model:model-selected" :value="selectedModelSelected ?? 'undefined'"/>
      </D1Group>

      <D1Group label="Without Divider, Custom Keys (Numeric 0) & Record Map Format">
        <D1TabsNavigation
          v-model:selected="selectedCustomKeys"
          :list="customKeyTabs as unknown as TabsNavigationProps['list']"
          :divider="false"
          key-value="id"
          key-label="title"
          aria-label="Custom key tabs"
        />
        <DemoValue label="Selected Custom Key" :value="selectedCustomKeys"/>

        <D1TabsNavigation
          v-model:selected="selectedRecord"
          :list="recordTabs as unknown as TabsNavigationProps['list']"
          aria-label="Record object tabs"
        />
        <DemoValue label="Selected Record Key" :value="selectedRecord"/>
      </D1Group>

      <D1Group label="Horizontal Scroll (Align: left/block, Bleed & horizontalScrollAttrs)">
        <DemoFlex align="center">
          <D1Button
            label="Align: left"
            size="sm"
            :primary="scrollAlign === 'left'"
            :outline="scrollAlign !== 'left'"
            @click="scrollAlign = 'left'"
          />
          <D1Button
            label="Align: block"
            size="sm"
            :primary="scrollAlign === 'block'"
            :outline="scrollAlign !== 'block'"
            @click="scrollAlign = 'block'"
          />
          <D1Button
            :label="`Bleed: ${scrollBleed}`"
            size="sm"
            :primary="scrollBleed"
            :outline="!scrollBleed"
            @click="scrollBleed = !scrollBleed"
          />
          <D1Button
            label="Jump to Section 10"
            size="sm"
            outline
            @click="selectedScroll = 'tab-10'"
          />
        </DemoFlex>
        <D1TabsNavigation
          v-model:selected="selectedScroll"
          :list="longTabs"
          :horizontal-scroll-align="scrollAlign"
          :horizontal-scroll-bleed="scrollBleed"
          :horizontal-scroll-attrs="{ 'data-scroll-tabs': 'true' }"
          aria-label="Scrollable tabs"
        />
        <DemoValue
          label="Scroll State"
          :value="{ selected: selectedScroll, align: scrollAlign, bleed: scrollBleed }"
        />
      </D1Group>

      <D1Group label="Slots (#leading, #trailing), tag & itemAttrs">
        <D1TabsNavigation
          v-model:selected="selectedSlots"
          :list="basicTabs"
          tag="span"
          :item-attrs="{ 'data-custom-tab': 'yes' }"
          aria-label="Slotted tabs navigation"
        >
          <template #leading>
            <D1Button label="Prev" size="sm" @click="selectedSlots = 'overview'"/>
          </template>
          <template #trailing>
            <D1Button label="Next" size="sm" @click="selectedSlots = 'settings'"/>
          </template>
        </D1TabsNavigation>
        <DemoValue label="Slotted Selected" :value="selectedSlots"/>
      </D1Group>

      <D1Group label="Events (@click, @update:selected) & Programmatic Expose (ids)">
        <DemoFlex align="center">
          <D1Button label="Read Expose ids()" size="sm" @click="readExposeIds"/>
        </DemoFlex>
        <D1TabsNavigation
          ref="tabsNavigationRef"
          :selected="selectedEvents"
          :list="[
            { value: 'first', label: 'First' },
            { value: 'second', label: 'Second' },
            { value: 'third', label: 'Third' }
          ]"
          aria-label="Event tracked tabs"
          @click="onTabClick"
          @click-lite="onTabClickLite"
          @update:selected="(value) => { selectedEvents = value; onUpdateSelected(value) }"
          @update:model-selected="onUpdateModelSelected"
        />
        <DemoValue label="Last Event" :value="eventName"/>
        <DemoValue label="Event Payload" :value="eventPayload"/>
        <DemoValue label="Expose ids()" :value="exposeIdsOutput"/>
      </D1Group>

      <D1Group label="Accessibility (WAI-ARIA Tablist & Keyboard Navigation)">
        <p id="demo-tabs-a11y-heading" class="d1-font--bodyMedium">
          Focus the tablist and use ArrowLeft, ArrowRight, Home, End, Enter, or Space to navigate tabs.
        </p>
        <D1TabsNavigation
          v-model:selected="selectedA11y"
          :list="a11yTabs"
          aria-labelledby="demo-tabs-a11y-heading"
        />
        <DemoValue label="Accessible Selected" :value="selectedA11y"/>
      </D1Group>

      <D1Group label="Boundary Values, Empty Lists, Narrow Container & Lifecycle">
        <DemoFlex align="center">
          <D1Button label="Toggle Mount" size="sm" outline @click="isMountedDemo = !isMountedDemo"/>
          <DemoValue label="Mounted" :value="isMountedDemo"/>
        </DemoFlex>
        <DemoBox size="sm" class="demo-tabs-navigation-page__narrow">
          <D1TabsNavigation
            v-if="isMountedDemo"
            :list="boundaryTabs"
            aria-label="Boundary tabs"
          />
        </DemoBox>
        <DemoFlex>
          <DemoBox size="sm">
            <D1TabsNavigation
              :list="[]"
              aria-label="Empty array tabs"
            />
          </DemoBox>
          <DemoBox size="sm">
            <D1TabsNavigation
              :list="undefined"
              aria-label="Undefined list tabs"
            />
          </DemoBox>
        </DemoFlex>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-tabs-navigation-page {
  &__narrow {
    max-width: 260px;
  }
}
</style>
