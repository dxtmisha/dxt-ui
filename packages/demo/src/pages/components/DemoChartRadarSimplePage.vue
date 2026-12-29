<script setup lang="ts">
import { computed, ref } from 'vue'
import type {
  ChartRadarSimpleAxis,
  ChartRadarSimpleExpose,
  ChartRadarSimpleProps,
  ChartRadarSimpleSeries,
  ChartRadarSimpleSeriesGeometry
} from '@dxtmisha/constructor/ChartRadarSimple'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

type ChartRadarSimpleAreaStyle = NonNullable<ChartRadarSimpleProps['areaStyle']>
type ChartRadarSimpleGridShape = NonNullable<ChartRadarSimpleProps['gridShape']>

const areaStyles: readonly ChartRadarSimpleAreaStyle[] = ['tinted', 'soft', 'none']
const levelChoices: readonly number[] = [3, 4, 6]

const radarRef = ref<ChartRadarSimpleExpose | null>(null)
const gridShape = ref<ChartRadarSimpleGridShape>('polygon')
const areaStyle = ref<ChartRadarSimpleAreaStyle>('tinted')
const levels = ref<number>(4)
const showPoints = ref<boolean>(true)
const showLegend = ref<boolean>(true)
const interactive = ref<boolean>(true)
const legendPosition = ref<'bottom' | 'right'>('bottom')
const isLoading = ref<boolean>(true)
const selectedSeries = ref<string>('None')
const exposeResult = ref<string>('No expose call yet')

const radarAxes: readonly ChartRadarSimpleAxis[] = [
  { label: 'Performance' },
  { label: 'Reliability' },
  { label: 'UX' },
  { label: 'Security' },
  { label: 'Scalability' },
  { label: 'DX' }
]

const radarSeries: readonly ChartRadarSimpleSeries[] = [
  { name: 'current', label: 'Current Release', values: [82, 88, 76, 90, 72, 85], palette: 'indigo' },
  { name: 'target', label: 'Q4 Target', values: [94, 96, 92, 95, 90, 92], palette: 'teal' }
]

const onSelect = (entry: ChartRadarSimpleSeriesGeometry): void => {
  selectedSeries.value = entry.label
}

const onFocusSeries = (index: number | undefined): void => {
  radarRef.value?.setActiveIndex(index)
  exposeResult.value = `setActiveIndex(${String(index)}) => getActiveIndex() = ${String(radarRef.value?.getActiveIndex())}`
}

const activeState = computed(() => ({
  gridShape: gridShape.value,
  areaStyle: areaStyle.value,
  levels: levels.value,
  showPoints: showPoints.value,
  showLegend: showLegend.value,
  interactive: interactive.value,
  legendPosition: legendPosition.value
}))

function nextValue<T>(list: readonly T[], current: T): T {
  return list[(list.indexOf(current) + 1) % list.length]
}
</script>

<template>
  <D1Page label="ChartRadarSimple">
    <D1Section description="Standalone polar radar / spider charts comparing multi-dimensional profiles with polygon or circular web grids, interactive keyboard/pointer legend, slots, adaptive layout, dark mode, RTL, empty state, and skeleton loading">
      <D1Group label="Minimal Default Reference & Interactive Controls">
        <DemoBox>
          <DemoFlex>
            <D1Button
              size="xs"
              :primary="gridShape === 'circle'"
              :outline="gridShape !== 'circle'"
              :label="`gridShape: ${gridShape}`"
              @click="gridShape = gridShape === 'polygon' ? 'circle' : 'polygon'"
            />
            <D1Button size="xs" outline :label="`areaStyle: ${areaStyle}`" @click="areaStyle = nextValue(areaStyles, areaStyle)"/>
            <D1Button size="xs" outline :label="`levels: ${levels}`" @click="levels = nextValue(levelChoices, levels)"/>
            <D1Button
              size="xs"
              :primary="showPoints"
              :outline="!showPoints"
              :label="`showPoints: ${showPoints ? 'ON' : 'OFF'}`"
              @click="showPoints = !showPoints"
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
              :primary="interactive"
              :outline="!interactive"
              :label="`interactive: ${interactive ? 'ON' : 'OFF'}`"
              @click="interactive = !interactive"
            />
            <D1Button
              size="xs"
              outline
              :label="`legendPosition: ${legendPosition}`"
              @click="legendPosition = legendPosition === 'bottom' ? 'right' : 'bottom'"
            />
            <D1Button size="xs" outline label="Expose: Focus #0" @click="onFocusSeries(0)"/>
            <D1Button size="xs" outline label="Expose: Clear" @click="onFocusSeries(undefined)"/>
          </DemoFlex>
        </DemoBox>

        <DemoBox>
          <D1ChartRadarSimple
            ref="radarRef"
            data-testid="demo-chart-radar-interactive"
            aria-label="Interactive product quality radar"
            :grid-shape="gridShape"
            :area-style="areaStyle"
            :levels="levels"
            :show-points="showPoints"
            :show-legend="showLegend"
            :interactive="interactive"
            :legend-position="legendPosition"
            :axes="radarAxes"
            :data="radarSeries"
            @select="onSelect"
          />
        </DemoBox>

        <DemoValue label="Active Props" :value="activeState"/>
        <DemoValue label="Last Selected Series" :value="selectedSeries"/>
        <DemoValue label="Expose Result" :value="exposeResult"/>
      </D1Group>

      <D1Group label="Grid Shapes & Area Styles Comparison">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-radar__caption">polygon + tinted</div>
              <D1ChartRadarSimple grid-shape="polygon" area-style="tinted" :axes="radarAxes" :data="radarSeries"/>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-radar__caption">circle + soft + right legend</div>
              <D1ChartRadarSimple grid-shape="circle" area-style="soft" legend-position="right" :axes="radarAxes" :data="radarSeries"/>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-radar__caption">areaStyle: none, showPoints: false</div>
              <D1ChartRadarSimple area-style="none" :show-points="false" :axes="radarAxes" :data="radarSeries"/>
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Skeleton Loading, Adaptive Compact & Empty States (&lt; 3 Axes)">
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
              <div class="d1-font--labelSmall demo-chart-radar__caption">Skeleton loading (isSkeleton)</div>
              <D1Skeleton :active="isLoading">
                <D1ChartRadarSimple :axes="radarAxes" :data="radarSeries" is-skeleton/>
              </D1Skeleton>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-radar__caption">Empty fallback (&lt; 3 axes)</div>
              <D1ChartRadarSimple
                :axes="[{ label: 'Only' }, { label: 'Two' }]"
                :data="[{ name: 'incomplete', label: 'Incomplete', values: [50, 80] }]"
                text-no-data="Need at least 3 axes"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-radar__caption">adaptive: compactAlways + Monochrome Palette</div>
              <D1ChartRadarSimple
                adaptive="compactAlways"
                palette="emerald"
                :axes="radarAxes"
                :data="[
                  { name: 'teamA', label: 'Team A', values: [80, 65, 90, 75, 85, 70] },
                  { name: 'teamB', label: 'Team B', values: [60, 85, 70, 90, 65, 88] }
                ]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Dark Mode (.d1-dark) & RTL (dir='rtl')">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox class="d1-dark d1-main">
              <div class="d1-font--labelSmall demo-chart-radar__caption">Dark Mode (.d1-dark)</div>
              <D1ChartRadarSimple grid-shape="circle" area-style="tinted" :axes="radarAxes" :data="radarSeries"/>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox dir="rtl">
              <div class="d1-font--labelSmall demo-chart-radar__caption">RTL + Multilingual Unicode Axes</div>
              <D1ChartRadarSimple
                :axes="[{ label: 'الأداء' }, { label: 'الأمان' }, { label: 'السرعة' }, { label: 'التجربة' }]"
                :data="[{ name: 'release25', label: 'الإصدار 2.5', values: [88, 92, 79, 85], palette: 'purple' }]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-chart-radar {
  &__caption {
    margin-bottom: ui.v('?sys.spacing.xs');
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
  }
}
</style>
