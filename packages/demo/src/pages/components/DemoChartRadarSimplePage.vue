<script setup lang="ts">
import { ref } from 'vue'
import type {
  ChartRadarSimpleAxis,
  ChartRadarSimpleSeries,
  ChartRadarSimpleSeriesGeometry
} from '@dxtmisha/constructor/ChartRadarSimple'

import DemoBox from '../../components/DemoBox.vue'

const selectedSeries = ref<string>('None')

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

const onSelect = (entry: ChartRadarSimpleSeriesGeometry) => {
  selectedSeries.value = entry.label
}
</script>

<template>
  <D1Page label="ChartRadarSimple">
    <D1Section description="Standalone polar radar / spider charts comparing multi-dimensional profiles with polygon or circular web grids, interactive legend, adaptive layout, empty state, and skeleton loading">
      <D1Group label="Grid Shapes & Area Styles">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-radar__caption">gridShape: polygon, areaStyle: tinted (Last selected: {{ selectedSeries }})</div>
              <D1ChartRadarSimple
                data-testid="demo-chart-radar-polygon"
                grid-shape="polygon"
                area-style="tinted"
                :axes="radarAxes"
                :data="radarSeries"
                @select="onSelect"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-radar__caption">gridShape: circle, areaStyle: soft, legendPosition: right</div>
              <D1ChartRadarSimple
                data-testid="demo-chart-radar-circle"
                grid-shape="circle"
                area-style="soft"
                legend-position="right"
                :axes="radarAxes"
                :data="radarSeries"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Outline Only, Empty State & Skeleton Loading">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-radar__caption">areaStyle: none, showPoints: false</div>
              <D1ChartRadarSimple
                area-style="none"
                :show-points="false"
                :axes="radarAxes"
                :data="radarSeries"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-radar__caption">Empty state</div>
              <D1ChartRadarSimple
                :axes="[]"
                :data="[]"
                text-no-data="No profile metrics"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-radar__caption">Skeleton loading (isSkeleton)</div>
              <D1Skeleton active>
                <D1ChartRadarSimple
                  :axes="radarAxes"
                  :data="radarSeries"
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

.demo-chart-radar {
  &__caption {
    margin-bottom: ui.v('?sys.spacing.xs');
    @include ui.color(ui.v('?sys.palette.onSurfaceVariant'));
  }
}
</style>
