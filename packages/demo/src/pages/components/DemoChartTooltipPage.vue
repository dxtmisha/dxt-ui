<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ChartAxisDirection, ChartTooltipItem } from '@dxtmisha/constructor/Chart'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const sampleItems: readonly ChartTooltipItem[] = [
  { name: 'revenue', seriesLabel: 'Revenue', label: '1,234', palette: 'blue' },
  { name: 'profit', seriesLabel: 'Profit', label: '420', palette: 'green' }
]

const direction = ref<ChartAxisDirection>('x')
const isOpen = ref<boolean>(true)
const disabled = ref<boolean>(false)
const anchorX = ref<number>(160)
const isMounted = ref<boolean>(true)

const activeState = computed(() => ({
  direction: direction.value,
  open: isOpen.value,
  disabled: disabled.value,
  x: anchorX.value
}))

const resetInteractive = (): void => {
  direction.value = 'x'
  isOpen.value = true
  disabled.value = false
  anchorX.value = 160
}
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="ChartTooltip">
    <D1Section description="Accessible live-region floating tooltip anchored by pixel coordinates without teleport, with direction offsets and custom slots">
      <D1Group label="Directions & States">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-tooltip-page__canvas">
              <span class="demo-chart-tooltip-page__label d1-font--labelSmall">direction: x</span>
              <D1ChartTooltip
                data-testid="demo-tooltip-x"
                direction="x"
                :x="140"
                :y="120"
                :items="sampleItems"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-tooltip-page__canvas">
              <span class="demo-chart-tooltip-page__label d1-font--labelSmall">direction: y</span>
              <D1ChartTooltip
                data-testid="demo-tooltip-y"
                direction="y"
                :x="60"
                :y="80"
                :items="sampleItems"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-tooltip-page__canvas">
              <span class="demo-chart-tooltip-page__label d1-font--labelSmall">open: false (aria-hidden)</span>
              <D1ChartTooltip
                data-testid="demo-tooltip-closed"
                :open="false"
                :x="140"
                :y="120"
                :items="sampleItems"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Interactive Controls">
        <DemoFlex>
          <D1Button
            data-testid="btn-tooltip-dir"
            size="sm"
            outline
            :label="`dir: ${direction}`"
            @click="direction = direction === 'x' ? 'y' : 'x'"
          />
          <D1Button
            data-testid="btn-tooltip-open"
            size="sm"
            :primary="isOpen"
            :outline="!isOpen"
            :label="`open: ${isOpen ? 'ON' : 'OFF'}`"
            @click="isOpen = !isOpen"
          />
          <D1Button
            data-testid="btn-tooltip-disabled"
            size="sm"
            :primary="disabled"
            :outline="!disabled"
            :label="`disabled: ${disabled ? 'ON' : 'OFF'}`"
            @click="disabled = !disabled"
          />
          <D1Button
            data-testid="btn-tooltip-move"
            size="sm"
            outline
            label="Move X"
            @click="anchorX = anchorX === 160 ? 240 : 160"
          />
          <D1Button
            data-testid="btn-tooltip-reset"
            size="sm"
            outline
            label="Reset"
            @click="resetInteractive"
          />
        </DemoFlex>
        <DemoBox class="demo-chart-tooltip-page__canvas">
          <D1ChartTooltip
            data-testid="demo-tooltip-interactive"
            :direction="direction"
            :open="isOpen"
            :disabled="disabled"
            :x="anchorX"
            :y="110"
            :items="sampleItems"
          />
        </DemoBox>
        <DemoValue data-testid="demo-tooltip-state" label="Props" :value="activeState"/>
      </D1Group>

      <D1Group label="Custom Slots, Dark Mode, RTL & Boundaries">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox class="demo-chart-tooltip-page__canvas">
              <span class="demo-chart-tooltip-page__label d1-font--labelSmall">Custom #item slot</span>
              <D1ChartTooltip
                data-testid="demo-tooltip-slot"
                :x="140"
                :y="110"
                :items="sampleItems"
              >
                <template #item="{ item }">
                  <div class="demo-chart-tooltip-page__custom d1-font--bodySmall">
                    {{ item.seriesLabel }}: {{ item.label }}
                  </div>
                </template>
              </D1ChartTooltip>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <div class="d1-dark d1-main demo-chart-tooltip-page__dark">
              <div class="demo-chart-tooltip-page__canvas">
                <span class="demo-chart-tooltip-page__label d1-font--labelSmall">Dark Mode</span>
                <D1ChartTooltip
                  data-testid="demo-tooltip-dark"
                  :x="140"
                  :y="110"
                  :items="sampleItems"
                />
              </div>
            </div>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <div dir="rtl">
              <DemoBox class="demo-chart-tooltip-page__canvas">
                <span class="demo-chart-tooltip-page__label d1-font--labelSmall">RTL (dir="rtl")</span>
                <D1ChartTooltip
                  data-testid="demo-tooltip-rtl"
                  direction="y"
                  :x="80"
                  :y="80"
                  :items="sampleItems"
                />
              </DemoBox>
            </div>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox class="demo-chart-tooltip-page__canvas">
              <span class="demo-chart-tooltip-page__label d1-font--labelSmall">NaN coordinate (closed)</span>
              <D1ChartTooltip
                data-testid="demo-tooltip-nan"
                :x="Number.NaN"
                :y="80"
                :items="sampleItems"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
        <DemoFlex align="center">
          <D1Button
            data-testid="btn-tooltip-toggle-mount"
            size="sm"
            outline
            :label="isMounted ? 'Unmount ChartTooltip' : 'Mount ChartTooltip'"
            @click="isMounted = !isMounted"
          />
        </DemoFlex>
        <DemoBox class="demo-chart-tooltip-page__canvas">
          <D1ChartTooltip
            v-if="isMounted"
            data-testid="demo-tooltip-lifecycle"
            :x="140"
            :y="110"
            :items="sampleItems"
          />
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-chart-tooltip-page {
  &__canvas {
    position: relative;
    min-width: 0;
    height: 150px;
    overflow: hidden;
  }

  &__label {
    position: relative;
    z-index: 1;
    display: inline-block;
    @include ui.padding(ui.v('?sys.spacing.xs'));
    @include ui.color(ui.v('?sys.palette.onSurfaceVariant'));
  }

  &__custom {
    display: block;
  }

  &__dark {
    @include ui.padding(ui.v('?sys.spacing.md'));
    border-radius: ui.v('?sys.rounded.sm');
  }
}
</style>
