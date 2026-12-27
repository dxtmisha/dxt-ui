<script setup lang="ts">
import { computed, ref } from 'vue'
import type {
  ChartDataList,
  ChartLineStyle,
  ChartSeriesList
} from '@dxtmisha/constructor/Chart'
import { chartCompactData } from '../../media/chart/chartDemoData'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const lineStyleOptions: readonly ChartLineStyle[] = ['solid', 'dashed', 'dotted']
const targetValueOptions: readonly number[] = [20, 50, 80]

const contextSeries: ChartSeriesList = [
  { name: 'revenue', label: 'Revenue', palette: 'blue', data: chartCompactData }
]

const lineStyle = ref<ChartLineStyle>('dashed')
const showLabel = ref<boolean>(true)
const targetValue = ref<number>(60)
const isMounted = ref<boolean>(true)

const interactiveData = computed<ChartDataList>(() => [
  { x: 0, y: targetValue.value, label: `Target ${targetValue.value}` }
])

const activeState = computed(() => ({
  lineStyle: lineStyle.value,
  showLabel: showLabel.value,
  targetValue: targetValue.value
}))

const resetInteractive = (): void => {
  lineStyle.value = 'dashed'
  showLabel.value = true
  targetValue.value = 60
}
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="ChartReferenceLine">
    <D1Section description="Horizontal reference threshold lines with configurable stroke styles, centered badge labels, and automatic Chart context sync">
      <D1Group label="Line Styles & Labels">
        <D1Grid>
          <D1GridItem
            v-for="style in lineStyleOptions"
            :key="style"
            base="12"
            md="4"
          >
            <DemoBox class="demo-chart-ref-page__canvas">
              <span class="demo-chart-ref-page__label d1-font--labelSmall">lineStyle: {{ style }}</span>
              <div class="demo-chart-ref-page__plot">
                <D1ChartReferenceLine
                  :data-testid="`demo-ref-style-${style}`"
                  :line-style="style"
                  :min-y="0"
                  :max-y="100"
                  :data="[{ x: 0, y: 50, label: style }]"
                />
              </div>
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Interactive Controls">
        <DemoFlex>
          <D1Button
            v-for="style in lineStyleOptions"
            :key="`btn-${style}`"
            :data-testid="`btn-ref-style-${style}`"
            size="sm"
            :primary="lineStyle === style"
            :outline="lineStyle !== style"
            :label="`style: ${style}`"
            @click="lineStyle = style"
          />
          <D1Button
            data-testid="btn-ref-toggle-label"
            size="sm"
            :primary="showLabel"
            :outline="!showLabel"
            :label="`showLabel: ${showLabel ? 'ON' : 'OFF'}`"
            @click="showLabel = !showLabel"
          />
          <D1Button
            v-for="value in targetValueOptions"
            :key="`val-${value}`"
            :data-testid="`btn-ref-value-${value}`"
            size="sm"
            :primary="targetValue === value"
            :outline="targetValue !== value"
            :label="`y: ${value}`"
            @click="targetValue = value"
          />
          <D1Button
            data-testid="btn-ref-reset"
            size="sm"
            outline
            label="Reset"
            @click="resetInteractive"
          />
        </DemoFlex>
        <DemoBox class="demo-chart-ref-page__canvas">
          <div class="demo-chart-ref-page__plot">
            <D1ChartReferenceLine
              data-testid="demo-ref-interactive"
              name="goal"
              palette="warning"
              :line-style="lineStyle"
              :show-label="showLabel"
              :min-y="0"
              :max-y="100"
              :data="interactiveData"
            />
          </div>
        </DemoBox>
        <DemoValue data-testid="demo-ref-state" label="Props" :value="activeState"/>
      </D1Group>

      <D1Group label="Chart Context, Dark Mode, RTL & Boundaries">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1Chart
              data-testid="demo-ref-chart"
              aria-label="Chart with slotted reference line"
              :data="contextSeries"
            >
              <D1ChartReferenceLine
                data-testid="demo-ref-slotted"
                name="sla"
                label="SLA"
                palette="warning"
                :data="[{ x: 1, y: 13000, label: 'SLA 13k' }]"
              />
            </D1Chart>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <div class="d1-dark d1-main demo-chart-ref-page__dark">
              <div class="demo-chart-ref-page__canvas">
                <span class="demo-chart-ref-page__label d1-font--labelSmall">Dark Mode</span>
                <div class="demo-chart-ref-page__plot">
                  <D1ChartReferenceLine
                    data-testid="demo-ref-dark"
                    palette="warning"
                    :min-y="0"
                    :max-y="100"
                    :data="[{ x: 0, y: 50, label: 'Limit' }]"
                  />
                </div>
              </div>
            </div>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <div dir="rtl">
              <DemoBox class="demo-chart-ref-page__canvas">
                <span class="demo-chart-ref-page__label d1-font--labelSmall">RTL (dir="rtl")</span>
                <div class="demo-chart-ref-page__plot">
                  <D1ChartReferenceLine
                    data-testid="demo-ref-rtl"
                    :min-y="0"
                    :max-y="100"
                    :data="[{ x: 0, y: 50, label: 'الحد' }]"
                  />
                </div>
              </DemoBox>
            </div>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox class="demo-chart-ref-page__canvas">
              <span class="demo-chart-ref-page__label d1-font--labelSmall">0 preserved, empty string suppressed</span>
              <div class="demo-chart-ref-page__plot">
                <D1ChartReferenceLine
                  data-testid="demo-ref-boundary"
                  :min-y="0"
                  :max-y="100"
                  :data="[
                    { x: 0, y: 20, label: 0 },
                    { x: 0, y: 50, label: '' },
                    { x: 0, y: 80, label: 'Top' }
                  ]"
                />
              </div>
            </DemoBox>
          </D1GridItem>
        </D1Grid>
        <DemoFlex align="center">
          <D1Button
            data-testid="btn-ref-toggle-mount"
            size="sm"
            outline
            :label="isMounted ? 'Unmount ChartReferenceLine' : 'Mount ChartReferenceLine'"
            @click="isMounted = !isMounted"
          />
        </DemoFlex>
        <DemoBox class="demo-chart-ref-page__canvas">
          <div class="demo-chart-ref-page__plot">
            <D1ChartReferenceLine
              v-if="isMounted"
              data-testid="demo-ref-lifecycle"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 50, label: 'Active' }]"
            />
          </div>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-chart-ref-page {
  &__canvas {
    display: flex;
    flex-direction: column;
    position: relative;
    min-width: 0;
    height: 130px;
    overflow: hidden;
  }

  &__plot {
    position: relative;
    flex: 1;
    min-height: 90px;
  }

  &__label {
    position: relative;
    z-index: 1;
    display: inline-block;
    @include ui.padding(ui.v('?sys.spacing.xs'));
    @include ui.color(ui.v('?sys.palette.onSurfaceVariant'));
  }

  &__dark {
    @include ui.padding(ui.v('?sys.spacing.md'));
    border-radius: ui.v('?sys.rounded.sm');
  }
}
</style>
