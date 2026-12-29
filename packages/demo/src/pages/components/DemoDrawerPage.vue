<script setup lang="ts">
import { ref } from 'vue'
import type { DrawerExpose } from '@dxtmisha/constructor/Drawer'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const controlledOpen = ref(false)
const modelOpen = ref(false)
const filterOpen = ref(false)
const cartOpen = ref(false)
const dividerEnabled = ref(true)
const selectedColors = ref<string>('forest')
const eventLog = ref<string[]>([])

const drawerReference = ref<DrawerExpose>()
const exposeStatus = ref('closed')

const logEvent = (message: string) => {
  eventLog.value = [message, ...eventLog.value].slice(0, 8)
}

const openViaExpose = () => {
  drawerReference.value?.setOpen(true)
  exposeStatus.value = drawerReference.value?.getOpen() ? 'open' : 'closed'
  logEvent(`expose.setOpen(true) -> ${exposeStatus.value}`)
}
</script>

<template>
  <D1Page label="Drawer">
    <D1Section description="Edge-attached sliding panel extending ModalAbstract for side filters, mini-carts, detail inspection, and contextual editors.">
      <D1Group label="1. Positions (right, left, top, bottom)">
        <DemoFlex>
          <D1Drawer
            v-for="pos in (['right', 'left', 'top', 'bottom'] as const)"
            :key="pos"
            :position="pos"
            :bars-label="`${pos.toUpperCase()} Drawer`"
            bars-description="Anchored to viewport edge"
            @window="() => logEvent(`window event on ${pos}`)"
          >
            <template #control="{ binds }">
              <D1Button :label="`Open ${pos}`" v-bind="binds"/>
            </template>
            <div class="d1-padding--md">
              <p>This drawer slides in from the <strong>{{ pos }}</strong> edge and traps keyboard focus until dismissed with Escape or the close button.</p>
            </div>
            <template #footer="{ classesWindow }">
              <D1Button :class="classesWindow.close" label="Done"/>
            </template>
          </D1Drawer>
        </DemoFlex>
      </D1Group>

      <D1Group label="2. Width Presets (sm, md, lg, full, auto) & Divider Toggle">
        <DemoFlex>
          <D1Button :label="`Divider: ${dividerEnabled}`" size="sm" outline @click="dividerEnabled = !dividerEnabled"/>
          <D1Drawer
            v-for="width in (['sm', 'md', 'lg', 'full', 'auto'] as const)"
            :key="width"
            :width="width"
            :divider="dividerEnabled"
            :bars-label="`Width: ${width}`"
          >
            <template #control="{ binds }">
              <D1Button :label="`width=${width}`" outline v-bind="binds"/>
            </template>
            <div class="d1-padding--md">
              <p>Side drawer configured with <code>width="{{ width }}"</code> and <code>divider="{{ dividerEnabled }}"</code>.</p>
            </div>
            <template #footer="{ classesWindow }">
              <D1Button :class="classesWindow.close" label="Close" outline/>
            </template>
          </D1Drawer>
        </DemoFlex>
      </D1Group>

      <D1Group label="3. Two-Way Binding (v-model:open & v-model:modelOpen)">
        <DemoFlex>
          <D1Button :label="`v-model:open (${controlledOpen})`" @click="controlledOpen = true"/>
          <D1Button :label="`v-model:modelOpen (${modelOpen})`" outline @click="modelOpen = true"/>
          <D1Button label="Open via expose" outline @click="openViaExpose"/>
        </DemoFlex>
        <DemoValue label="Expose status" :value="exposeStatus"/>

        <D1Drawer v-model:open="controlledOpen" bars-label="Controlled Drawer (open)">
          <div class="d1-padding--md">
            <p>Synchronized with <code>v-model:open</code>. Try closing via Escape or clicking the backdrop.</p>
          </div>
          <template #footer="{ classesWindow }">
            <D1Button :class="classesWindow.close" label="Close"/>
          </template>
        </D1Drawer>

        <D1Drawer v-model:model-open="modelOpen" position="left" bars-label="Controlled Drawer (modelOpen)">
          <div class="d1-padding--md">
            <p>Synchronized with <code>v-model:modelOpen</code>.</p>
          </div>
          <template #footer="{ classesWindow }">
            <D1Button :class="classesWindow.close" label="Close"/>
          </template>
        </D1Drawer>

        <D1Drawer ref="drawerReference" bars-label="Exposed Ref Drawer">
          <div class="d1-padding--md">
            <p>Opened programmatically via <code>drawerReference.setOpen(true)</code>.</p>
          </div>
          <template #footer="{ classesWindow }">
            <D1Button :class="classesWindow.close" label="Close"/>
          </template>
        </D1Drawer>
      </D1Group>

      <D1Group label="4. E-Commerce Flows: Filter Drawer & Mini-Cart Drawer">
        <DemoFlex>
          <D1Button label="Open Filter Drawer (left)" icon="tune" @click="filterOpen = true"/>
          <D1Button label="Open Mini-Cart (right)" icon="shopping_cart" @click="cartOpen = true"/>
        </DemoFlex>

        <D1Drawer v-model:open="filterOpen" position="left" width="sm" bars-label="Filters" bars-description="Narrow catalog items">
          <div class="d1-padding--md" style="display: flex; flex-direction: column; gap: 16px">
            <D1Swatch
              v-model="selectedColors"
              label="Color"
              shape="circle"
              :items="[
                { value: 'forest', label: 'Forest', color: '#2e6f40' },
                { value: 'amber', label: 'Amber', color: '#d97706' },
                { value: 'navy', label: 'Navy', color: '#1b365d' }
              ]"
            />
            <D1Descriptions
              dotted
              compact
              :items="[
                { label: 'Matching items', value: '24' },
                { label: 'Selected color', value: selectedColors }
              ]"
            />
          </div>
          <template #footer="{ classesWindow }">
            <D1Button :class="classesWindow.close" label="Reset" outline/>
            <D1Button :class="classesWindow.close" label="Apply"/>
          </template>
        </D1Drawer>

        <D1Drawer v-model:open="cartOpen" position="right" width="md" bars-label="Shopping Cart" bars-description="2 items">
          <div class="d1-padding--md" style="display: flex; flex-direction: column; gap: 16px">
            <D1Descriptions
              dotted
              :items="[
                { label: 'Organic Apples × 1.5 kg', value: '$6.40' },
                { label: 'Sourdough Bread × 1', value: '$4.50' },
                { label: 'Total', value: '$10.90' }
              ]"
            />
          </div>
          <template #footer="{ classesWindow }">
            <D1Button :class="classesWindow.close" label="Continue" outline/>
            <D1Button :class="classesWindow.close" label="Checkout"/>
          </template>
        </D1Drawer>
      </D1Group>

      <D1Group label="5. Long Scrollable Body & Persistent Mode">
        <DemoFlex>
          <D1Drawer bars-label="Scrollable content" width="sm">
            <template #control="{ binds }">
              <D1Button label="Long scrollable body" outline v-bind="binds"/>
            </template>
            <div class="d1-padding--md">
              <p v-for="line in 24" :key="line" style="margin-bottom: 12px">
                Scrollable drawer paragraph #{{ line }} — verifies independent body scrolling with fixed header and footer.
              </p>
            </div>
            <template #footer="{ classesWindow }">
              <D1Button :class="classesWindow.close" label="Close"/>
            </template>
          </D1Drawer>

          <D1Drawer :window-attrs="{ persistent: true }" bars-label="Persistent drawer">
            <template #control="{ binds }">
              <D1Button label="Persistent (no scrim close)" outline v-bind="binds"/>
            </template>
            <div class="d1-padding--md">
              <p>Clicking the dimmed backdrop will not close this drawer. Use the close button or Escape.</p>
            </div>
            <template #footer="{ classesWindow }">
              <D1Button :class="classesWindow.close" label="Confirm & Close"/>
            </template>
          </D1Drawer>
        </DemoFlex>
        <DemoBox>
          <DemoValue label="Event log" :value="eventLog.length ? eventLog.join(' | ') : 'Open a drawer to record events'"/>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
