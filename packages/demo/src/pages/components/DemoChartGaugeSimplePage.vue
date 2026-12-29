<script setup lang="ts">
import { ref } from 'vue'
import type {
  ChartGaugeSimpleList,
  ChartGaugeSimpleRing
} from '@dxtmisha/constructor/ChartGaugeSimple'

import DemoBox from '../../components/DemoBox.vue'

const selectedRing = ref<string>('None')

const radialRings: ChartGaugeSimpleList = [
  { label: 'Move', value: 84, palette: 'rose', unit: '%' },
  { label: 'Exercise', value: 66, palette: 'emerald', unit: '%' },
  { label: 'Stand', value: 92, palette: 'indigo', unit: '%' }
]

const onSelect = (ring: ChartGaugeSimpleRing) => {
  selectedRing.value = `${ring.label}: ${ring.formattedValue} (${ring.percentLabel})`
}
</script>

<template>
  <D1Page label="ChartGaugeSimple">
    <D1Section description="Standalone KPI speedometer gauges (arch, semicircle, circle) and multi-ring concentric radial bars with target markers, adaptive compact mode, empty state, and skeleton loading">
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
              <div class="d1-font--labelSmall demo-chart-gauge__caption">shape: circle (flat caps)</div>
              <D1ChartGaugeSimple
                data-testid="demo-chart-gauge-circle"
                shape="circle"
                :value="62"
                :rounded="false"
                label="Quota Used"
                unit="%"
                palette="amber"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Multi-Ring Concentric Radial Bar & Interactive Selection">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-gauge__caption">Last selected: {{ selectedRing }}</div>
          <D1ChartGaugeSimple
            data-testid="demo-chart-gauge-radial"
            shape="circle"
            :data="radialRings"
            center-value="81%"
            center-label="Daily Goals"
            @select="onSelect"
          />
        </DemoBox>
      </D1Group>

      <D1Group label="Adaptive Compact, Empty State & Skeleton Loading">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-gauge__caption">adaptive: compactAlways</div>
              <D1ChartGaugeSimple
                shape="circle"
                adaptive="compactAlways"
                :data="radialRings"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-gauge__caption">Empty state (textNoData)</div>
              <D1ChartGaugeSimple text-no-data="No telemetry yet"/>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-gauge__caption">Skeleton loading (isSkeleton)</div>
              <D1Skeleton active>
                <D1ChartGaugeSimple
                  :value="72"
                  label="Loading KPI"
                  unit="%"
                  is-skeleton
                />
              </D1Skeleton>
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
    @include ui.color(ui.v('?sys.palette.onSurfaceVariant'));
  }
}
</style>
