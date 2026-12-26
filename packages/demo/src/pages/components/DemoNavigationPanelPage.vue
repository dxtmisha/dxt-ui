<script setup lang="ts">
import { ref } from 'vue'
import type { EventClickValue } from '@dxtmisha/constructor'
import type { NavigationPanelExpose } from '@dxtmisha/constructor/NavigationPanel'
import type { NavigationPanelProps } from '@dxtmisha/d1/D1NavigationPanel'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

// 1. Basic, custom keys, structure and disabled state
const listTop = [
  { label: 'Home page', labelShort: 'Home', value: 'home', icon: 'home' },
  { label: 'Incoming messages', labelShort: 'Inbox', value: 'inbox', icon: 'inbox', badge: '5' },
  { label: 'Explore', value: 'explore', icon: 'explore', badgeDot: true },
  { type: 'line', value: 'line-1' },
  {
    type: 'menu',
    index: 'menu-tools',
    label: 'Project tools',
    icon: 'build',
    value: [
      { label: 'Console', value: 'console', icon: 'terminal' },
      { label: 'Metrics', value: 'metrics', icon: 'monitoring' }
    ]
  }
]

const listBottom = [
  { label: 'User profile', value: 'profile', icon: 'person' },
  { label: 'Help center', labelShort: 'Help', value: 'help', icon: 'help' }
]

const recordList = {
  board: { captionText: 'Kanban board', code: 'board', icon: 'view_kanban' },
  calendar: { captionText: 'Team calendar', code: 'calendar', icon: 'calendar_month' }
}

const structuredList = [
  { type: 'subtitle', value: 'subtitle-team', label: 'Workspace' },
  {
    type: 'group',
    index: 'group-team',
    label: 'Team management',
    icon: 'group',
    value: [
      { label: 'Members', value: 'members', icon: 'person' },
      { label: 'Roles', value: 'roles', icon: 'security' }
    ]
  },
  { type: 'space', value: 'space-1' },
  { label: 'Documentation', value: 'documentation', icon: 'menu_book', href: '#documentation' }
]

const blockedCount = ref<number>(0)
const onBlockedClick = (): void => {
  blockedCount.value += 1
}

// 2. Controlled view, additional menu, selection and events
const compact = ref<boolean>(false)
const menu = ref<string | undefined>(undefined)
const selected = ref<string>('home')
const eventPayload = ref<string>('No events triggered yet')

const { eventName, onEvent } = useDemoEvent()

const trackEvent = (name: string, payload: unknown): void => {
  onEvent(name, payload)
  eventPayload.value = JSON.stringify(payload) ?? 'undefined'
}

const onClick = (mouseEvent: MouseEvent, clickValue: EventClickValue): void => {
  trackEvent('click', { eventType: mouseEvent.type, value: clickValue.value })
}

const onSelect = (clickValue: EventClickValue): void => {
  if (typeof clickValue.value === 'string') {
    selected.value = clickValue.value
  }
}

// 3. Adaptive view and own lists of the compact view
const adaptiveValues: NonNullable<NavigationPanelProps['adaptive']>[] = [
  'fullMd',
  'fullLg',
  'compactLg',
  'compactAlways'
]
const adaptive = ref<NavigationPanelProps['adaptive']>('fullLg')
const adaptiveCompact = ref<boolean>(false)

const listTopCompact = [
  { label: 'Home page', labelShort: 'Home', value: 'home', icon: 'home' },
  { label: 'Incoming messages', labelShort: 'Inbox', value: 'inbox', icon: 'inbox', badge: '5' }
]

const listBottomCompact = [
  { label: 'Help center', labelShort: 'Help', value: 'help', icon: 'help' }
]

// 4. Exposed methods and model properties
const panelRef = ref<NavigationPanelExpose | null>(null)
const exposeCompact = ref<boolean>(false)
const exposeMenu = ref<string | undefined>(undefined)
const modelCompact = ref<boolean>(true)
const modelMenu = ref<string | undefined>('settings')

// 5. Boundaries and lifecycle
const boundaryList = [
  { label: 'Very long multi-word navigation label which does not fit in one line', value: 'long', icon: 'article' },
  { label: 'Tiếng Việt Кириллица', value: 'unicode', icon: 'translate' },
  { label: '🚀 Launch plan', value: 'emoji', icon: 'rocket_launch' },
  { label: 'Without icon', value: 'no-icon' },
  { label: 0, value: 'zero', icon: 'exposure_zero' }
]
const boundaryCompact = ref<boolean>(true)
const isLifecycleMounted = ref<boolean>(true)
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="NavigationPanel">
    <D1Section description="Left navigation panel with a full and a compact view, each with additional menus from slots">
      <D1Group label="Default, compact, custom keys, structure and disabled">
        <DemoFlex>
          <DemoBox class="demo-navigation-panel-page__box" data-testid="default">
            <D1NavigationPanel :list-top="listTop" :list-bottom="listBottom" text-navigation="Default navigation"/>
          </DemoBox>
          <DemoBox class="demo-navigation-panel-page__box" data-testid="compact">
            <D1NavigationPanel compact :list-top="listTop" :list-bottom="listBottom" selected="inbox" text-navigation="Compact navigation"/>
          </DemoBox>
          <DemoBox class="demo-navigation-panel-page__box" data-testid="record">
            <D1NavigationPanel
              :list-top="recordList"
              key-label="captionText"
              key-value="code"
              selected="calendar"
              tag="aside"
              text-navigation="Workspace"
            />
          </DemoBox>
          <DemoBox class="demo-navigation-panel-page__box" data-testid="structured">
            <D1NavigationPanel
              :list-top="structuredList"
              :navigation-list-attrs="{ 'data-demo-list': 'true' }"
              :navigation-rail-attrs="{ 'data-demo-rail': 'true' }"
              :motion-axis-attrs="{ 'data-demo-axis': 'true' }"
              :motion-fade-attrs="{ 'data-demo-fade': 'true' }"
              text-navigation="Structured navigation"
            />
          </DemoBox>
          <DemoBox class="demo-navigation-panel-page__box" data-testid="structured-compact">
            <D1NavigationPanel compact :list-top="structuredList" text-navigation="Structured compact navigation"/>
          </DemoBox>
          <DemoBox class="demo-navigation-panel-page__box" data-testid="disabled">
            <D1NavigationPanel disabled :list-bottom="listBottom" text-navigation="Disabled navigation" @click-lite="onBlockedClick"/>
          </DemoBox>
        </DemoFlex>
        <DemoValue label="Blocked click count" :value="blockedCount"/>
      </D1Group>

      <D1Group label="Views, additional menus, selection and events">
        <DemoFlex>
          <D1Button label="Toggle view" size="sm" data-testid="toggle-view" @click="compact = !compact"/>
          <D1Button label="Open settings" size="sm" outline data-testid="open-settings" @click="menu = 'settings'"/>
          <D1Button label="Open help" size="sm" outline data-testid="open-help" @click="menu = 'help'"/>
          <D1Button label="Unknown menu" size="sm" outline data-testid="open-unknown" @click="menu = 'unknown'"/>
          <D1Button label="Close menu" size="sm" outline data-testid="close-menu" @click="menu = undefined"/>
        </DemoFlex>
        <DemoValue label="compact" :value="compact"/>
        <DemoValue label="menu" :value="menu ?? 'undefined'"/>
        <DemoValue label="selected" :value="selected"/>
        <DemoValue label="eventName" :value="eventName || 'No events triggered yet'"/>
        <DemoValue label="eventPayload" :value="eventPayload"/>

        <DemoBox class="demo-navigation-panel-page__box" data-testid="main">
          <D1NavigationPanel
            v-model:compact="compact"
            v-model:menu="menu"
            :selected="selected"
            :list-top="listTop"
            :list-bottom="listBottom"
            text-navigation="Interactive navigation"
            @click="onClick"
            @click-lite="onSelect"
            @update:compact="trackEvent('update:compact', $event)"
            @update:menu="trackEvent('update:menu', $event)"
          >
            <template #header="{ compact: isCompact, toggle }">
              <DemoFlex :justify="isCompact ? 'center' : 'start'">
                <D1Button icon="menu" text aria-label="Toggle view" data-testid="slot-toggle" @click="toggle"/>
              </DemoFlex>
            </template>

            <template #footer="{ compact: isCompact, openMenu }">
              <DemoFlex :justify="isCompact ? 'center' : 'start'">
                <D1Button icon="settings" text aria-label="Settings" data-testid="slot-settings" @click="openMenu('settings')"/>
              </DemoFlex>
            </template>

            <template #settings="{ closeMenu, setCompact }">
              <DemoFlex direction="column">
                <D1Button icon="arrow_back" label="Back" text data-testid="slot-back" @click="closeMenu"/>
                <D1Button label="Compact view" size="sm" outline data-testid="slot-compact" @click="setCompact(true)"/>
                <D1Switch label="Notifications"/>
              </DemoFlex>
            </template>

            <template #help="{ closeMenu, compact: isCompact, menu: openedMenu }">
              <DemoFlex direction="column">
                <D1Button icon="close" label="Close help" text @click="closeMenu"/>
                <DemoValue label="slot compact" :value="isCompact"/>
                <DemoValue label="slot menu" :value="openedMenu"/>
              </DemoFlex>
            </template>
          </D1NavigationPanel>
        </DemoBox>
      </D1Group>

      <D1Group label="Adaptive view and own compact lists">
        <DemoFlex>
          <D1Button
            v-for="value in adaptiveValues"
            :key="value"
            :label="value"
            size="sm"
            :outline="adaptive !== value"
            :aria-pressed="adaptive === value"
            :data-testid="`adaptive-${value}`"
            @click="adaptive = value"
          />
          <D1Button label="none" size="sm" :outline="adaptive !== undefined" data-testid="adaptive-none" @click="adaptive = undefined"/>
        </DemoFlex>
        <DemoValue label="adaptive" :value="adaptive ?? 'undefined'"/>
        <DemoValue label="v-model:compact" :value="adaptiveCompact"/>
        <DemoBox class="demo-navigation-panel-page__box" data-testid="adaptive">
          <D1NavigationPanel
            v-model:compact="adaptiveCompact"
            :adaptive="adaptive"
            :list-top="listTop"
            :list-bottom="listBottom"
            :list-top-compact="listTopCompact"
            :list-bottom-compact="listBottomCompact"
            text-navigation="Adaptive navigation"
          >
            <template #header="{ compact: isCompact, toggle }">
              <DemoFlex :justify="isCompact ? 'center' : 'start'">
                <D1Button icon="menu" text aria-label="Toggle view" :aria-pressed="isCompact" data-testid="adaptive-toggle" @click="toggle"/>
              </DemoFlex>
            </template>
          </D1NavigationPanel>
        </DemoBox>
      </D1Group>

      <D1Group label="Exposed methods and model properties">
        <DemoFlex>
          <D1Button label="openMenu('settings')" size="sm" data-testid="expose-open" @click="panelRef?.openMenu('settings')"/>
          <D1Button label="closeMenu()" size="sm" outline data-testid="expose-close" @click="panelRef?.closeMenu()"/>
          <D1Button label="toggle()" size="sm" outline data-testid="expose-toggle" @click="panelRef?.toggle()"/>
          <D1Button label="setCompact(true)" size="sm" outline data-testid="expose-set-compact" @click="panelRef?.setCompact(true)"/>
        </DemoFlex>
        <DemoValue label="compact" :value="exposeCompact"/>
        <DemoValue label="menu" :value="exposeMenu ?? 'undefined'"/>
        <DemoValue label="modelCompact" :value="modelCompact"/>
        <DemoValue label="modelMenu" :value="modelMenu ?? 'undefined'"/>
        <DemoFlex>
          <DemoBox class="demo-navigation-panel-page__box" data-testid="expose">
            <D1NavigationPanel
              ref="panelRef"
              v-model:compact="exposeCompact"
              v-model:menu="exposeMenu"
              :list-top="listTop"
              text-navigation="Exposed navigation"
            >
              <template #settings>
                <span class="d1-font--bodyMedium">Settings menu</span>
              </template>
            </D1NavigationPanel>
          </DemoBox>
          <DemoBox class="demo-navigation-panel-page__box" data-testid="model">
            <D1NavigationPanel
              v-model:model-compact="modelCompact"
              v-model:model-menu="modelMenu"
              :list-top="listTop"
              text-navigation="Model navigation"
            >
              <template #header="{ toggle }">
                <D1Button icon="menu" text aria-label="Toggle view" data-testid="model-toggle" @click="toggle"/>
              </template>
              <template #settings="{ closeMenu }">
                <D1Button icon="close" label="Close" text data-testid="model-close" @click="closeMenu"/>
              </template>
            </D1NavigationPanel>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Boundary cases, right-to-left and lifecycle">
        <DemoFlex>
          <D1Button label="Toggle view" size="sm" outline data-testid="boundary-toggle" @click="boundaryCompact = !boundaryCompact"/>
          <D1Button label="Toggle mount" size="sm" outline data-testid="toggle-mount" @click="isLifecycleMounted = !isLifecycleMounted"/>
        </DemoFlex>
        <DemoFlex>
          <DemoBox class="demo-navigation-panel-page__box" data-testid="boundary">
            <D1NavigationPanel v-model:compact="boundaryCompact" :list-top="boundaryList" text-navigation="Boundary navigation"/>
          </DemoBox>
          <DemoBox class="demo-navigation-panel-page__box" data-testid="empty">
            <D1NavigationPanel :list-top="[]" :list-bottom="undefined" text-navigation="Empty navigation"/>
          </DemoBox>
          <DemoBox class="demo-navigation-panel-page__box" dir="rtl" data-testid="rtl">
            <D1NavigationPanel compact menu="settings" :list-top="listTop" text-navigation="RTL navigation">
              <template #settings>
                <span class="d1-font--bodyMedium">Settings menu</span>
              </template>
            </D1NavigationPanel>
          </DemoBox>
          <DemoBox class="demo-navigation-panel-page__box" data-testid="lifecycle">
            <D1NavigationPanel v-if="isLifecycleMounted" adaptive="fullLg" :list-top="listTop" text-navigation="Lifecycle navigation"/>
          </DemoBox>
        </DemoFlex>
        <DemoValue label="Mounted" :value="isLifecycleMounted"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
// The panel takes the height of its container: the bottom list is pressed to the end
.demo-navigation-panel-page__box {
  height: 480px;
}
</style>
