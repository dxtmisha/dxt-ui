<script setup lang="ts">
import { ref } from 'vue'
import type { SidebarExpose } from '@dxtmisha/constructor/Sidebar'
import type { SidebarProps } from '@dxtmisha/d1/D1Sidebar'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const items = ['Home', 'Inbox', 'Explore', 'Settings']
const longItems = Array.from({ length: 30 }, (_, index) => `Menu item ${index + 1}`)

// 1. Panel over the page
const left = ref<boolean>(false)
const right = ref<boolean>(false)
const { eventName, onEvent } = useDemoEvent()

// 2. Adaptive view
const adaptiveValues: NonNullable<SidebarProps['adaptive']>[] = ['staticAlways', 'staticMd', 'staticLg', 'staticXl']
const adaptive = ref<SidebarProps['adaptive']>('staticLg')
const adaptiveOpen = ref<boolean>(false)

// Static view by the width of the container, the window keeps its size
const wideContainer = ref<boolean>(true)
const containerOpen = ref<boolean>(false)

// 3. Exposed methods and model property
const sidebarRef = ref<SidebarExpose | null>(null)
const exposeOpen = ref<boolean>(false)
const modelOpen = ref<boolean>(false)

// 4. Boundaries and lifecycle
const longOpen = ref<boolean>(false)
const rtlOpen = ref<boolean>(false)
const isMounted = ref<boolean>(true)
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="Sidebar">
    <D1Section description="Side menu facade: it shows any content, hides and opens it, or keeps it visible on wide screens">
      <D1Group label="Over the page from the left and the right">
        <DemoFlex>
          <D1Button label="Open left" size="sm" data-testid="open-left" @click="left = true"/>
          <D1Button label="Open right" size="sm" outline data-testid="open-right" @click="right = true"/>
        </DemoFlex>
        <DemoValue label="left" :value="left"/>
        <DemoValue label="right" :value="right"/>
        <DemoValue label="last event" :value="eventName || 'No events triggered yet'"/>

        <D1Sidebar v-model:open="left" aria-label="Left menu" data-testid="left" @update:open="onEvent('update:open', $event)">
          <DemoFlex direction="column" class="demo-sidebar-page__menu">
            <D1Button v-for="item in items" :key="item" :label="item" text/>
            <D1Button label="Close" outline data-testid="close-left" @click="left = false"/>
          </DemoFlex>
        </D1Sidebar>

        <D1Sidebar v-model:open="right" side="right" aria-label="Right menu" data-testid="right">
          <template #default="{ close }">
            <DemoFlex direction="column" class="demo-sidebar-page__menu">
              <D1Input label="Search"/>
              <D1Button label="Close by the slot method" outline data-testid="close-right" @click="close"/>
            </DemoFlex>
          </template>
        </D1Sidebar>
      </D1Group>

      <D1Group label="Always visible on wide screens">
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
        <DemoValue label="open" :value="adaptiveOpen"/>

        <div class="demo-sidebar-page__layout" data-testid="adaptive">
          <D1Sidebar v-model:open="adaptiveOpen" :adaptive="adaptive" aria-label="Application menu">
            <template #default="{ static: isStatic, close }">
              <DemoFlex direction="column" class="demo-sidebar-page__menu">
                <D1Button v-for="item in items" :key="item" :label="item" text/>
                <D1Button v-if="!isStatic" label="Close" outline data-testid="close-adaptive" @click="close"/>
              </DemoFlex>
            </template>
          </D1Sidebar>
          <main>
            <D1Button label="Toggle menu" size="sm" data-testid="toggle-adaptive" @click="adaptiveOpen = !adaptiveOpen"/>
            <p class="d1-font--bodyMedium">Page content stands next to the menu while it is always visible.</p>
          </main>
        </div>
      </D1Group>

      <D1Group label="Always visible in a wide container">
        <DemoFlex>
          <D1Button label="Toggle container width" size="sm" data-testid="container-width" @click="wideContainer = !wideContainer"/>
          <D1Button label="Toggle menu" size="sm" outline data-testid="container-toggle" @click="containerOpen = !containerOpen"/>
        </DemoFlex>
        <DemoValue label="container width" :value="wideContainer ? 800 : 500"/>
        <DemoValue label="open" :value="containerOpen"/>

        <div
          class="demo-sidebar-page__container demo-sidebar-page__layout"
          :class="{ 'demo-sidebar-page__container--narrow': !wideContainer }"
          data-testid="container"
        >
          <D1Sidebar v-model:open="containerOpen" container="staticSm" aria-label="Container menu">
            <DemoFlex direction="column" class="demo-sidebar-page__menu">
              <D1Button v-for="item in items" :key="item" :label="item" text/>
            </DemoFlex>
          </D1Sidebar>
          <p class="d1-font--bodyMedium">Container content</p>
        </div>
      </D1Group>

      <D1Group label="Exposed methods and model property">
        <DemoFlex>
          <D1Button label="toOpen()" size="sm" data-testid="expose-show" @click="sidebarRef?.toOpen()"/>
          <D1Button label="toggle()" size="sm" outline data-testid="expose-toggle" @click="sidebarRef?.toggle()"/>
          <D1Button label="modelOpen" size="sm" outline data-testid="model-open" @click="modelOpen = true"/>
        </DemoFlex>
        <DemoValue label="open" :value="exposeOpen"/>
        <DemoValue label="modelOpen" :value="modelOpen"/>

        <D1Sidebar ref="sidebarRef" v-model:open="exposeOpen" aria-label="Exposed menu">
          <D1Button label="toClose()" class="demo-sidebar-page__menu" data-testid="expose-close" @click="sidebarRef?.toClose()"/>
        </D1Sidebar>
        <D1Sidebar v-model:model-open="modelOpen" tag="section" aria-label="Model menu">
          <p class="d1-font--bodyMedium demo-sidebar-page__menu">Close by the backdrop or Escape.</p>
        </D1Sidebar>
      </D1Group>

      <D1Group label="Long content, right-to-left and lifecycle">
        <DemoFlex>
          <D1Button label="Long menu" size="sm" data-testid="open-long" @click="longOpen = true"/>
          <D1Button label="RTL menu" size="sm" outline data-testid="open-rtl" @click="rtlOpen = true"/>
          <D1Button label="Toggle mount" size="sm" outline data-testid="toggle-mount" @click="isMounted = !isMounted"/>
        </DemoFlex>
        <DemoValue label="Mounted" :value="isMounted"/>

        <D1Sidebar v-model:open="longOpen" aria-label="Long menu">
          <DemoFlex direction="column" class="demo-sidebar-page__menu">
            <D1Button v-for="item in longItems" :key="item" :label="item" text/>
          </DemoFlex>
        </D1Sidebar>
        <div dir="rtl">
          <D1Sidebar v-model:open="rtlOpen" aria-label="RTL menu">
            <p class="d1-font--bodyMedium demo-sidebar-page__menu">قائمة</p>
          </D1Sidebar>
        </div>
        <div v-if="isMounted" class="demo-sidebar-page__layout" data-testid="lifecycle">
          <D1Sidebar adaptive="staticAlways" aria-label="Lifecycle menu">
            <p class="d1-font--bodyMedium demo-sidebar-page__menu">Empty content</p>
          </D1Sidebar>
        </div>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
// The static panel stands in the flow next to the content of the page
.demo-sidebar-page__layout {
  display: flex;
  gap: 16px;
  min-height: 320px;
}

// The container decides instead of the window
.demo-sidebar-page__container {
  container-type: inline-size;
  width: 800px;
  max-width: 100%;

  &--narrow {
    width: 500px;
  }
}

// The panel has no width of its own, the content sets it
.demo-sidebar-page__menu {
  width: 256px;
}
</style>
