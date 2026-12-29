<script setup lang="ts">
import { computed, ref } from 'vue'
import type {
  ChartGaugeSimpleExpose,
  ChartGaugeSimpleList,
  ChartGaugeSimpleProps,
  ChartGaugeSimpleRing
} from '@dxtmisha/constructor/ChartGaugeSimple'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

type ChartGaugeSimpleShape = NonNullable<ChartGaugeSimpleProps['shape']>

const shapes: readonly ChartGaugeSimpleShape[] = ['arch', 'semicircle', 'circle']
const valueChoices: readonly number[] = [0, 28, 76, 100, 120]

const gaugeRef = ref<ChartGaugeSimpleExpose | null>(null)
const mode = ref<'single' | 'multi'>('multi')
const shape = ref<ChartGaugeSimpleShape>('circle')
const singleValue = ref<number>(76)
const rounded = ref<boolean>(true)
const showLegend = ref<boolean>(true)
const showPercent = ref<boolean>(false)
const interactive = ref<boolean>(true)
const legendPosition = ref<'right' | 'bottom'>('right')
const isLoading = ref<boolean>(true)
const selectedRing = ref<string>('None')
const exposeResult = ref<string>('No expose call yet')

const radialRings: ChartGaugeSimpleList = [
  { label: 'Move', value: 84, palette: 'rose', unit: '%' },
  { label: 'Exercise', value: 66, palette: 'emerald', unit: '%' },
  { label: 'Stand', value: 92, palette: 'indigo', unit: '%' }
]

const onSelect = (ring: ChartGaugeSimpleRing): void => {
  selectedRing.value = `${ring.label}: ${ring.formattedValue} (${ring.percentLabel})`
}

const onFocusRing = (index: number | undefined): void => {
  gaugeRef.value?.setActiveIndex(index)
  exposeResult.value = `setActiveIndex(${String(index)}) => getActiveIndex() = ${String(gaugeRef.value?.getActiveIndex())}`
}

const activeState = computed(() => ({
  mode: mode.value,
  shape: shape.value,
  singleValue: singleValue.value,
  rounded: rounded.value,
  showLegend: showLegend.value,
  showPercent: showPercent.value,
  interactive: interactive.value,
  legendPosition: legendPosition.value
}))

function nextValue<T>(list: readonly T[], current: T): T {
  return list[(list.indexOf(current) + 1) % list.length]
}
</script>

<template>
  <D1Page label="ChartGaugeSimple">
    <D1Section description="Standalone KPI speedometer gauges (arch, semicircle, circle) and multi-ring concentric radial bars with target markers, interactive keyboard/pointer selection, slots, adaptive layout, dark mode, RTL, empty state, and skeleton loading">
      <D1Group label="Minimal Default Reference & Interactive Controls">
        <DemoBox>
          <DemoFlex>
            <D1Button
              size="xs"
              :primary="mode === 'multi'"
              :outline="mode !== 'multi'"
              :label="`mode: ${mode}`"
              @click="mode = mode === 'multi' ? 'single' : 'multi'"
            />
            <D1Button size="xs" outline :label="`shape: ${shape}`" @click="shape = nextValue(shapes, shape)"/>
            <D1Button
              v-if="mode === 'single'"
              size="xs"
              outline
              :label="`value: ${singleValue}%`"
              @click="singleValue = nextValue(valueChoices, singleValue)"
            />
            <D1Button
              size="xs"
              :primary="rounded"
              :outline="!rounded"
              :label="`rounded: ${rounded ? 'ON' : 'OFF'}`"
              @click="rounded = !rounded"
            />
            <D1Button
              size="xs"
              :primary="showLegend"
              :outline="!showLegend"
              :label="`showLegend: ${showLegend ? 'ON' : 'OFF'}`"
              @click="showLegend = !showLegend"
            />
            <D1Button
              size="xs"
              :primary="showPercent"
              :outline="!showPercent"
              :label="`showPercent: ${showPercent ? 'ON' : 'OFF'}`"
              @click="showPercent = !showPercent"
            />
            <D1Button
              size="xs"
              :primary="interactive"
              :outline="!interactive"
              :label="`interactive: ${interactive ? 'ON' : 'OFF'}`"
              @click="interactive = !interactive"
            />
            <D1Button
              size="xs"
              outline
              :label="`legendPosition: ${legendPosition}`"
              @click="legendPosition = legendPosition === 'right' ? 'bottom' : 'right'"
            />
            <D1Button size="xs" outline label="Expose: Highlight #1" @click="onFocusRing(1)"/>
            <D1Button size="xs" outline label="Expose: Clear" @click="onFocusRing(undefined)"/>
          </DemoFlex>
        </DemoBox>

        <DemoBox>
          <D1ChartGaugeSimple
            ref="gaugeRef"
            data-testid="demo-chart-gauge-interactive"
            aria-label="Interactive gauge and radial bar chart"
            :shape="shape"
            :value="mode === 'single' ? singleValue : undefined"
            :target="mode === 'single' ? 85 : undefined"
            :label="mode === 'single' ? 'CPU Load' : undefined"
            :unit="mode === 'single' ? '%' : undefined"
            :data="mode === 'multi' ? radialRings : undefined"
            :rounded="rounded"
            :show-legend="showLegend"
            :show-percent="showPercent"
            :interactive="interactive"
            :legend-position="legendPosition"
            :center-value="mode === 'multi' ? '81%' : undefined"
            :center-label="mode === 'multi' ? 'Daily Goals' : undefined"
            @select="onSelect"
          />
        </DemoBox>

        <DemoValue label="Active Props" :value="activeState"/>
        <DemoValue label="Last Selected Ring" :value="selectedRing"/>
        <DemoValue label="Expose Result" :value="exposeResult"/>
      </D1Group>

      <D1Group label="Gauge Shapes: Arch (260°), Semicircle (180°) & Circle (360°)">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-gauge__caption">shape: arch (with target: 85)</div>
              <D1ChartGaugeSimple
                data-testid="demo-chart-gauge-arch"
                shape="arch"
                :value="76"
                :target="85"
                label="CPU Load"
                unit="%"
                palette="indigo"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-gauge__caption">shape: semicircle (with target: 90)</div>
              <D1ChartGaugeSimple
                data-testid="demo-chart-gauge-semicircle"
                shape="semicircle"
                :value="88"
                :target="90"
                label="SLA Uptime"
                unit="%"
                palette="emerald"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-gauge__caption">shape: circle (flat caps, custom min/max -20..40)</div>
              <D1ChartGaugeSimple
                data-testid="demo-chart-gauge-circle"
                shape="circle"
                :min="-20"
                :max="40"
                :value="22"
                :rounded="false"
                label="Temperature"
                unit="°C"
                palette="amber"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Slots (#center, #empty), Adaptive Narrow Container & Skeleton">
        <DemoFlex>
          <D1Button
            size="xs"
            :primary="isLoading"
            :outline="!isLoading"
            :label="`Skeleton: ${isLoading ? 'ON' : 'OFF'}`"
            @click="isLoading = !isLoading"
          />
        </DemoFlex>
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-gauge__caption">Custom #center slot</div>
              <D1ChartGaugeSimple shape="arch" :value="94" palette="teal">
                <template #center="{ valueText }">
                  <strong>{{ valueText }}</strong>
                  <span class="d1-font--labelSmall">Healthy</span>
                </template>
              </D1ChartGaugeSimple>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-gauge__caption">adaptive: compactAlways + container narrow</div>
              <div class="demo-chart-gauge__narrow">
                <D1ChartGaugeSimple shape="circle" adaptive="compactAlways" :data="radialRings"/>
              </div>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-gauge__caption">Skeleton loading (isSkeleton)</div>
              <D1Skeleton :active="isLoading">
                <D1ChartGaugeSimple :value="72" label="Loading KPI" unit="%" is-skeleton/>
              </D1Skeleton>
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Dark Mode (.d1-dark), RTL & Empty / Boundary States">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox class="d1-dark d1-main">
              <div class="d1-font--labelSmall demo-chart-gauge__caption">Dark Mode (.d1-dark)</div>
              <D1ChartGaugeSimple shape="circle" :data="radialRings" center-value="81%" center-label="Goals"/>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox dir="rtl">
              <div class="d1-font--labelSmall demo-chart-gauge__caption">RTL (dir="rtl") + Zero Boundary</div>
              <D1ChartGaugeSimple shape="arch" :value="0" :target="50" label="المهام المكتملة" unit="%" palette="indigo"/>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-gauge__caption">Empty state (textNoData) &amp; custom #empty</div>
              <D1ChartGaugeSimple text-no-data="No telemetry yet"/>
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-chart-gauge {
  &__caption {
    margin-bottom: ui.v('?sys.spacing.xs');
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
  }

  &__narrow {
    max-width: 220px;
    margin-inline: auto;
  }
}
</style>
