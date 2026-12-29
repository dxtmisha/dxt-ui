<script setup lang="ts">
import { ref } from 'vue'
import type { EventClickValue } from '@dxtmisha/constructor'
import type { TabItemExpose } from '@dxtmisha/constructor/TabItem'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()

const selectedTab = ref<string>('overview')
const eventPayload = ref<string>('No click yet')
const clickCount = ref<number>(0)
const clickLiteCount = ref<number>(0)
const clickLitePayload = ref<string>('No clickLite yet')
const blockedClickCount = ref<number>(0)
const isLoadingDemo = ref<boolean>(true)
const interactiveSelected = ref<boolean>(false)
const interactiveDisabled = ref<boolean>(false)
const interactiveReadonly = ref<boolean>(false)
const interactiveOpen = ref<boolean>(false)
const interactiveFocus = ref<boolean>(false)
const interactiveClicks = ref<number>(0)
const tabItemRef = ref<TabItemExpose | null>(null)
const exposeOutput = ref<string>('Not read yet')
const isSkeletonActive = ref<boolean>(true)
const isMountedDemo = ref<boolean>(true)

const palettes = [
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
] as const

const adaptiveModes = [
  'auto',
  'iconAlways',
  'iconSm',
  'iconMd',
  'iconLg',
  'iconXl',
  'icon2xl',
  'fullSm',
  'fullMd',
  'fullLg',
  'fullXl',
  'full2xl'
] as const

const containerModes = [
  'iconSm',
  'iconMd',
  'iconLg',
  'iconXl',
  'icon2xl',
  'fullSm',
  'fullMd',
  'fullLg',
  'fullXl',
  'full2xl'
] as const

const onTabClick = (_event: MouseEvent, value: EventClickValue): void => {
  onEvent('click', value)
  clickCount.value += 1
  eventPayload.value = JSON.stringify({ value: value.value, detail: value.detail })
}

const onTabClickLite = (value: EventClickValue): void => {
  clickLiteCount.value += 1
  clickLitePayload.value = JSON.stringify({ value: value.value, detail: value.detail })
}

const onBlockedClick = (): void => {
  blockedClickCount.value += 1
}

const onInteractiveClick = (): void => {
  interactiveClicks.value += 1
  interactiveSelected.value = !interactiveSelected.value
}

const resetInteractive = (): void => {
  interactiveSelected.value = false
  interactiveDisabled.value = false
  interactiveReadonly.value = false
  interactiveOpen.value = false
  interactiveFocus.value = false
  interactiveClicks.value = 0
}

const readExposeValues = (): void => {
  if (!tabItemRef.value) {
    exposeOutput.value = 'Ref not mounted'
    return
  }

  exposeOutput.value = JSON.stringify({
    value: tabItemRef.value.getValue(),
    detail: tabItemRef.value.getDetail(),
    hasElement: Boolean(tabItemRef.value.elementHtml)
  })
}
</script>

<template>
  <D1Page label="TabItem">
    <D1Section description="A versatile component for creating tabs, navigation links, or list items. Supports icons, badges, labels, and various interactive states.">
      <D1Group label="Basic & Interactive Selection">
        <div class="demo-tab-item-page" role="tablist" aria-label="Basic tab items">
          <D1TabItem
            label="Overview"
            icon="home"
            :selected="selectedTab === 'overview'"
            :tabindex="selectedTab === 'overview' ? 0 : -1"
            value="overview"
            @click="selectedTab = 'overview'"
          />
          <D1TabItem
            label="Analytics"
            icon="analytics"
            badge="4"
            :selected="selectedTab === 'analytics'"
            :tabindex="selectedTab === 'analytics' ? 0 : -1"
            value="analytics"
            @click="selectedTab = 'analytics'"
          />
          <D1TabItem
            label="Settings"
            icon="settings"
            icon-trailing="chevron_right"
            :selected="selectedTab === 'settings'"
            :tabindex="selectedTab === 'settings' ? 0 : -1"
            value="settings"
            @click="selectedTab = 'settings'"
          />
        </div>
        <DemoValue label="Selected Tab" :value="selectedTab"/>
      </D1Group>

      <D1Group label="States (Default, Selected, Focus, Open, Readonly, Disabled, Loading)">
        <div class="demo-tab-item-page" role="tablist" aria-label="Tab item visual states">
          <D1TabItem label="Default" icon="star" :tabindex="0"/>
          <D1TabItem label="Selected" icon="star" selected/>
          <D1TabItem label="Focus" icon="star" focus/>
          <D1TabItem label="Open" icon="expand_more" open/>
          <D1TabItem label="Readonly" icon="lock" readonly :tabindex="0" @click="onBlockedClick"/>
          <D1TabItem label="Disabled" icon="block" disabled :tabindex="0" @click="onBlockedClick"/>
          <D1TabItem label="Selected + Disabled" icon="check" selected disabled/>
          <D1TabItem label="Loading" icon="sync" :loading="isLoadingDemo" :tabindex="0" @click="onBlockedClick"/>
        </div>
        <DemoFlex align="center">
          <D1Button label="Toggle Loading" @click="isLoadingDemo = !isLoadingDemo"/>
          <DemoValue label="Loading Active" :value="isLoadingDemo"/>
          <DemoValue label="Blocked Clicks" :value="blockedClickCount"/>
        </DemoFlex>
        <DemoFlex align="center">
          <div role="tablist" aria-label="Controlled interactive tab">
            <D1TabItem
              label="Controlled Interactive"
              icon="tune"
              :selected="interactiveSelected"
              :disabled="interactiveDisabled"
              :readonly="interactiveReadonly"
              :open="interactiveOpen"
              :focus="interactiveFocus"
              :tabindex="0"
              @click="onInteractiveClick"
            />
          </div>
          <D1Button size="xs" outline label="Toggle Selected" @click="interactiveSelected = !interactiveSelected"/>
          <D1Button size="xs" outline label="Toggle Disabled" @click="interactiveDisabled = !interactiveDisabled"/>
          <D1Button size="xs" outline label="Toggle Readonly" @click="interactiveReadonly = !interactiveReadonly"/>
          <D1Button size="xs" outline label="Toggle Open" @click="interactiveOpen = !interactiveOpen"/>
          <D1Button size="xs" outline label="Toggle Focus" @click="interactiveFocus = !interactiveFocus"/>
          <D1Button size="xs" outline label="Reset" @click="resetInteractive"/>
        </DemoFlex>
        <DemoValue label="Interactive Clicks" :value="interactiveClicks"/>
      </D1Group>

      <D1Group label="Palettes">
        <div class="demo-tab-item-page" role="tablist" aria-label="Tab item color palettes">
          <D1TabItem
            v-for="palette in palettes"
            :key="palette"
            :label="palette"
            :palette="palette"
            icon="palette"
            selected
          />
        </div>
      </D1Group>

      <D1Group label="Icons, Badges & Data Formats">
        <div class="demo-tab-item-page" role="tablist" aria-label="Icons, badges and data formats">
          <D1TabItem label="Leading icon" icon="home"/>
          <D1TabItem label="Trailing icon" icon-trailing="arrow_forward"/>
          <D1TabItem label="Both icons" icon="mail" icon-trailing="open_in_new"/>
          <D1TabItem label="Icon object" :icon="{ icon: 'bolt', turn: true }"/>
          <D1TabItem label="Icon attrs" icon="expand_more" :icon-attrs="{ turn: true }"/>
          <D1TabItem icon="notifications" aria-label="Notifications tab"/>
          <D1TabItem label="Badge string" badge="New"/>
          <D1TabItem label="Badge number" :badge="99"/>
          <D1TabItem label="Badge dot" badge="5" badge-dot/>
          <D1TabItem label="Badge object" :badge="{ label: 'VIP', dot: false }"/>
          <D1TabItem label="Badge label cleared" badge="4" :badge-attrs="{ label: '' }"/>
          <D1TabItem label="Badge hidden" badge="9" :badge-attrs="{ hide: true }"/>
          <D1TabItem
            label="Custom badge ARIA"
            :badge="{ icon: 'star', ariaLabel: 'Featured' }"
            :badge-attrs="{ id: 'demo-custom-badge-id' }"
          />
          <D1TabItem :label="0" value="zero-label"/>
          <D1TabItem :label="2026" :badge="0"/>
        </div>
      </D1Group>

      <D1Group label="Adaptive & Container Modes">
        <div class="demo-tab-item-page" role="tablist" aria-label="Adaptive modes">
          <D1TabItem
            v-for="mode in adaptiveModes"
            :key="mode"
            :label="mode"
            :adaptive="mode"
            icon="devices"
          />
        </div>
        <div class="demo-tab-item-page" role="tablist" aria-label="Container query modes">
          <D1TabItem
            v-for="mode in containerModes"
            :key="mode"
            :label="mode"
            :container="mode"
            icon="view_quilt"
          />
        </div>
      </D1Group>

      <D1Group label="Tags, Links, Roles & Slots">
        <div class="demo-tab-item-page" role="tablist" aria-label="Tags, links and slots">
          <D1TabItem label="Button tag (default)" tag="button"/>
          <D1TabItem label="Anchor href" href="#tab-anchor" :tabindex="0"/>
          <D1TabItem label="Disabled anchor" href="#blocked-anchor" disabled :tabindex="0" @click="onBlockedClick"/>
          <D1TabItem label="Readonly anchor" href="#readonly-anchor" readonly :tabindex="0" @click="onBlockedClick"/>
          <D1TabItem label="Loading anchor" href="#loading-anchor" loading :tabindex="0" @click="onBlockedClick"/>
          <D1TabItem label="Router link (to)" to="/component-tab-item"/>
          <D1TabItem label="External link (target=_blank)" href="https://example.com" target="_blank" :tabindex="0"/>
          <D1TabItem label="Router new tab (to + target=_blank)" to="/component-tab-item" target="_blank" :tabindex="0"/>
          <D1TabItem label="Disabled router link" to="/component-tab-item" disabled :tabindex="0" @click="onBlockedClick"/>
          <D1TabItem icon="layers">
            <span>Custom Default Slot</span>
          </D1TabItem>
        </div>
        <div class="demo-tab-item-page" role="menu" aria-label="Menuitem role demo">
          <D1TabItem label="Span tag" tag="span" role="menuitem" selected/>
        </div>
        <div class="demo-tab-item-page" role="listbox" aria-label="Option role demo">
          <D1TabItem label="Div tag" tag="div" role="option" selected/>
        </div>
        <div class="demo-tab-item-page" role="group" aria-label="Non-selectable role demo">
          <D1TabItem label="Role button" role="button" selected/>
          <D1TabItem label="Role link" href="#role-link" role="link" selected/>
        </div>
      </D1Group>

      <D1Group label="Skeleton Loading State">
        <DemoFlex align="center">
          <D1Button label="Toggle Skeleton" @click="isSkeletonActive = !isSkeletonActive"/>
          <DemoValue label="Skeleton Active" :value="isSkeletonActive"/>
        </DemoFlex>
        <D1Skeleton :active="isSkeletonActive">
          <div class="demo-tab-item-page" role="tablist" aria-label="Skeleton loading tabs">
            <D1TabItem label="Loading Tab 1" icon="home" is-skeleton/>
            <D1TabItem label="Loading Tab 2" icon="analytics" badge="5" selected is-skeleton/>
            <D1TabItem label="Loading Tab 3" icon="settings" is-skeleton/>
          </div>
        </D1Skeleton>
      </D1Group>

      <D1Group label="Events & Programmatic Expose">
        <DemoFlex align="center">
          <div role="tablist" aria-label="Tracked event tab">
            <D1TabItem
              ref="tabItemRef"
              label="Track Click Event"
              icon="touch_app"
              value="tracked-tab"
              :detail="{ section: 'events', index: 1 }"
              :tabindex="0"
              @click="onTabClick"
              @click-lite="onTabClickLite"
            />
          </div>
          <D1Button label="Read Expose" @click="readExposeValues"/>
        </DemoFlex>
        <DemoValue label="Last Event" :value="eventName"/>
        <DemoValue label="Click Count" :value="clickCount"/>
        <DemoValue label="Event Payload" :value="eventPayload"/>
        <DemoValue label="ClickLite Count" :value="clickLiteCount"/>
        <DemoValue label="ClickLite Payload" :value="clickLitePayload"/>
        <DemoValue label="Expose Output" :value="exposeOutput"/>
      </D1Group>

      <D1Group label="Boundary, Edge Cases & Lifecycle">
        <DemoFlex align="center">
          <D1Button label="Toggle Mount" @click="isMountedDemo = !isMountedDemo"/>
          <DemoValue label="Mounted" :value="isMountedDemo"/>
        </DemoFlex>
        <DemoBox size="sm" class="demo-tab-item-page__narrow">
          <div v-if="isMountedDemo" class="demo-tab-item-page" role="tablist" aria-label="Boundary and edge case tabs">
            <D1TabItem label="" aria-label="Empty label tab"/>
            <D1TabItem label="   " aria-label="Whitespace label tab"/>
            <D1TabItem label="A"/>
            <D1TabItem label="Index priority" index="idx-priority" value="val-fallback"/>
            <D1TabItem label="Empty tabindex" tabindex=""/>
            <D1TabItem label="Very long multi-word tab item label that tests wrapping or truncation inside narrow bounds"/>
            <D1TabItem label="SupercalifragilisticexpialidociousTabItemLabelWithoutSpacesForOverflowTesting"/>
            <D1TabItem label="Multilingual: Привет · Học tiếng Việt · 🚀"/>
            <D1TabItem label="<img src=x onerror=alert(1)>"/>
          </div>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-tab-item-page {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;

  &__narrow {
    max-width: 240px;
    overflow-x: auto;
  }
}
</style>
