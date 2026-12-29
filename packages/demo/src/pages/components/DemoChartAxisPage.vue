<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import type {
  ChartAxisDirection,
  ChartAxisInputItem,
  ChartGridLineList,
  ChartSeriesList
} from '@dxtmisha/constructor/Chart'
import { chartCompactData } from '../../media/chart/chartDemoData'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const axisOptions: readonly ChartAxisDirection[] = ['x', 'y']
const tickOptions: readonly number[] = [0, 3, 5, 8]
const tickRoundingOptions: readonly number[] = [0.1, 1, 0.01, 0.5, 0]
const paddingXOptions: readonly number[] = [0, 10, 50]

const explicitItems: readonly ChartAxisInputItem[] = [
  { key: 'zero', label: 0, position: '0%', priority: true },
  { key: 'hidden-null', label: null, position: '20%' },
  { key: 'hidden-empty', label: '', position: '30%' },
  { key: 'mid', label: 'Mid', labelShort: 'M', position: '50%' },
  { key: 'end', label: 'May', labelShort: 'M', labelSecondary: '2026', position: '100%', priority: true }
]

const duplicateItems: readonly ChartAxisInputItem[] = [
  { key: 'dup', label: 0, position: '0%', priority: true },
  { key: 'dup', label: 50, position: '50%' },
  { key: 'dup', label: 100, position: '100%' }
]

const customGridLines: ChartGridLineList = [
  { name: 'target', y: 50, label: 'Target', labelSecondary: 'Goal' },
  { name: 'hidden', y: 75, label: 'Hidden', showLabel: false }
]

const contextSeries: ChartSeriesList = [
  { name: 'revenue', label: 'Revenue', palette: 'blue', data: chartCompactData }
]

const axis = ref<ChartAxisDirection>('x')
const tickCount = ref<number>(5)
const tickRounding = ref<number>(0.1)
const paddingX = ref<number>(0)
const useExplicit = ref<boolean>(false)
const isMounted = ref<boolean>(true)

const interactiveRef = ref<HTMLElement | null>(null)
const domMetrics = ref<{ itemCount: number, classes: string, ariaHidden: string | null }>({
  itemCount: 0,
  classes: '',
  ariaHidden: null
})

const activeState = computed(() => ({
  axis: axis.value,
  tickCount: tickCount.value,
  tickRounding: tickRounding.value,
  paddingX: paddingX.value,
  useExplicit: useExplicit.value
}))

const updateMetrics = async (): Promise<void> => {
  await nextTick()
  const root = interactiveRef.value?.querySelector<HTMLElement>('.d1-chartAxis')

  domMetrics.value = {
    itemCount: root?.querySelectorAll('.d1-chartAxis__item').length ?? 0,
    classes: root?.className ?? '',
    ariaHidden: root?.getAttribute('aria-hidden') ?? null
  }
}

const resetInteractive = (): void => {
  axis.value = 'x'
  tickCount.value = 5
  tickRounding.value = 0.1
  paddingX.value = 0
  useExplicit.value = false
}

watch(activeState, updateMetrics, { immediate: true, deep: true })
</script>

<template>
  <D1Page label="ChartAxis">
    <D1Section description="Positioned horizontal and vertical axis tick labels with localized formatting, compact labels, priority flags, and Chart context inheritance">
      <D1Group label="Axis Orientation">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox class="demo-chart-axis-page__canvas">
              <span class="demo-chart-axis-page__label d1-font--labelSmall">axis: x (minX=0, maxX=100, tickCountX=5)</span>
              <D1ChartAxis
                data-testid="demo-axis-x"
                axis="x"
                :min-x="0"
                :max-x="100"
                :tick-count-x="5"
                class="demo-chart-axis-page__full-x"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox class="demo-chart-axis-page__canvas demo-chart-axis-page__canvas--tall">
              <span class="demo-chart-axis-page__label d1-font--labelSmall">axis: y (minY=0, maxY=100, tickCountY=4)</span>
              <D1ChartAxis
                data-testid="demo-axis-y"
                axis="y"
                :min-y="0"
                :max-y="100"
                :tick-count-y="4"
                class="demo-chart-axis-page__full-y"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Custom Items & Grid Labels">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox class="demo-chart-axis-page__canvas">
              <span class="demo-chart-axis-page__label d1-font--labelSmall">explicit items (0 preserved, null/empty hidden, secondary)</span>
              <D1ChartAxis
                data-testid="demo-axis-explicit"
                axis="x"
                :items="explicitItems"
                class="demo-chart-axis-page__full-x"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox class="demo-chart-axis-page__canvas demo-chart-axis-page__canvas--tall">
              <span class="demo-chart-axis-page__label d1-font--labelSmall">axis=y + custom gridLines (showLabel: false suppressed)</span>
              <D1ChartAxis
                data-testid="demo-axis-grid-lines"
                axis="y"
                :min-y="0"
                :max-y="100"
                :tick-count-y="3"
                :grid-lines="customGridLines"
                class="demo-chart-axis-page__full-y"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Interactive Controls & Live DOM Inspection">
        <DemoFlex>
          <D1Button
            v-for="direction in axisOptions"
            :key="`axis-${direction}`"
            :data-testid="`btn-axis-${direction}`"
            size="sm"
            :primary="axis === direction"
            :outline="axis !== direction"
            :label="`axis: ${direction}`"
            @click="axis = direction"
          />
          <D1Button
            v-for="count in tickOptions"
            :key="`ticks-${count}`"
            :data-testid="`btn-axis-ticks-${count}`"
            size="sm"
            :primary="tickCount === count"
            :outline="tickCount !== count"
            :label="`ticks: ${count}`"
            @click="tickCount = count"
          />
          <D1Button
            v-for="step in tickRoundingOptions"
            :key="`round-${step}`"
            :data-testid="`btn-axis-round-${step}`"
            size="sm"
            :primary="tickRounding === step"
            :outline="tickRounding !== step"
            :label="`round: ${step}`"
            @click="tickRounding = step"
          />
          <D1Button
            v-for="value in paddingXOptions"
            :key="`pad-${value}`"
            :data-testid="`btn-axis-pad-${value}`"
            size="sm"
            :primary="paddingX === value"
            :outline="paddingX !== value"
            :label="`padX: ${value}`"
            @click="paddingX = value"
          />
          <D1Button
            data-testid="btn-axis-toggle-explicit"
            size="sm"
            :primary="useExplicit"
            :outline="!useExplicit"
            :label="`explicit: ${useExplicit ? 'ON' : 'OFF'}`"
            @click="useExplicit = !useExplicit"
          />
          <D1Button
            data-testid="btn-axis-reset"
            size="sm"
            outline
            label="Reset"
            @click="resetInteractive"
          />
        </DemoFlex>
        <div
          ref="interactiveRef"
          class="demo-chart-axis-page__canvas demo-chart-axis-page__canvas--tall demo-chart-axis-page__interactive"
        >
          <D1ChartAxis
            data-testid="demo-axis-interactive"
            :axis="axis"
            :min-x="0"
            :max-x="100"
            :min-y="0"
            :max-y="100"
            :tick-count-x="tickCount"
            :tick-count-y="tickCount"
            :tick-rounding="tickRounding"
            :padding-x="paddingX"
            :items="useExplicit ? explicitItems : undefined"
            :class="axis === 'x' ? 'demo-chart-axis-page__full-x' : 'demo-chart-axis-page__full-y'"
          />
        </div>
        <DemoValue data-testid="demo-axis-state" label="Props" :value="activeState"/>
        <DemoValue data-testid="demo-axis-dom" label="Observed DOM" :value="domMetrics"/>
      </D1Group>

      <D1Group label="Chart Context, Dark Mode, RTL & Boundaries">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1Chart
              data-testid="demo-axis-chart"
              aria-label="Chart with built-in axes"
              :data="contextSeries"
              show-axis-x
              show-axis-y
            />
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <div class="d1-dark d1-main demo-chart-axis-page__dark">
              <div class="demo-chart-axis-page__canvas">
                <span class="demo-chart-axis-page__label d1-font--labelSmall">Dark Mode</span>
                <D1ChartAxis
                  data-testid="demo-axis-dark"
                  axis="x"
                  :items="explicitItems"
                  class="demo-chart-axis-page__full-x"
                />
              </div>
            </div>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <div dir="rtl">
              <DemoBox class="demo-chart-axis-page__canvas">
                <span class="demo-chart-axis-page__label d1-font--labelSmall">RTL (dir="rtl")</span>
                <D1ChartAxis
                  data-testid="demo-axis-rtl"
                  axis="x"
                  :min-x="0"
                  :max-x="100"
                  :tick-count-x="4"
                  class="demo-chart-axis-page__full-x"
                />
              </DemoBox>
            </div>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox class="demo-chart-axis-page__canvas">
              <span class="demo-chart-axis-page__label d1-font--labelSmall">Duplicate keys deduplicated</span>
              <D1ChartAxis
                data-testid="demo-axis-dup"
                axis="x"
                :items="duplicateItems"
                class="demo-chart-axis-page__full-x"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
        <DemoFlex align="center">
          <D1Button
            data-testid="btn-axis-toggle-mount"
            size="sm"
            outline
            :label="isMounted ? 'Unmount ChartAxis' : 'Mount ChartAxis'"
            @click="isMounted = !isMounted"
          />
        </DemoFlex>
        <DemoBox class="demo-chart-axis-page__canvas">
          <D1ChartAxis
            v-if="isMounted"
            data-testid="demo-axis-lifecycle"
            axis="x"
            :min-x="0"
            :max-x="100"
            :tick-count-x="4"
            class="demo-chart-axis-page__full-x"
          />
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-chart-axis-page {
  &__canvas {
    position: relative;
    min-width: 0;
    height: 110px;
    @include ui.padding(ui.v('?sys.spacing.lg'));

    &--tall {
      height: 170px;
    }
  }

  &__full-x {
    width: 100%;
    margin-top: ui.v('?sys.spacing.md');
  }

  &__full-y {
    height: 100px;
    margin-top: ui.v('?sys.spacing.sm');
  }

  &__interactive {
    border-style: solid;
    border-width: ui.v('?sys.spacing.outline');
    @include ui.borderColor(ui.v('?sys.palette.outline'));
    @include ui.borderOpacity(ui.v('?sys.opacity.border'));
    border-radius: ui.v('?sys.rounded.sm');
  }

  &__label {
    display: inline-block;
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
  }

  &__dark {
    @include ui.padding(ui.v('?sys.spacing.md'));
    border-radius: ui.v('?sys.rounded.sm');
  }
}
</style>
