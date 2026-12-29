<script setup lang="ts">
import { ref } from 'vue'
import {
  chartAllNegativeData,
  chartCustomPointLabelsData,
  chartGridLinesFull,
  chartGridLinesUnicode,
  chartMultiSeries,
  chartSeriesPrimary,
  chartSinglePointData,
  chartUnicodeSeries,
  chartZeroData
} from '../../media/chart/chartDemoData'

import DemoBox from '../DemoBox.vue'
import DemoFlex from '../DemoFlex.vue'
import DemoValue from '../DemoValue.vue'

const isLifecycleMounted = ref<boolean>(true)
</script>

<template>
  <D1Group label="Compact, Container Query (< 480px), Dense Threshold & Label Collision Gap">
    <D1Grid>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-boundaries-section__caption">compact: true</div>
          <D1Chart
            data-testid="demo-chart-compact"
            aria-label="Compact mode chart"
            :data="[chartSeriesPrimary]"
            :grid-lines="chartGridLinesFull"
            :tick-count-x="0"
            compact
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-boundaries-section__caption">denseThreshold: 6 (auto-dense on 12 points)</div>
          <D1Chart
            data-testid="demo-chart-dense"
            aria-label="Dense threshold chart"
            :data="[chartSeriesPrimary]"
            :grid-lines="chartGridLinesFull"
            :tick-count-x="0"
            :dense-threshold="6"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox container class="demo-chart-boundaries-section__narrow">
          <div class="d1-font--labelSmall demo-chart-boundaries-section__caption">Narrow container (&lt; 480px)</div>
          <D1Chart
            data-testid="demo-chart-container-narrow"
            aria-label="Narrow container triggering automatic compact layout"
            :data="[chartSeriesPrimary]"
            :grid-lines="chartGridLinesFull"
            :tick-count-x="0"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-boundaries-section__caption">labelCollisionGap: 0 (minimal gap)</div>
          <D1Chart
            data-testid="demo-chart-collision-zero"
            aria-label="Chart with labelCollisionGap 0"
            :data="[chartSeriesPrimary]"
            :grid-lines="chartGridLinesFull"
            :tick-count-x="0"
            label-visibility="all"
            :label-collision-gap="0"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-boundaries-section__caption">labelCollisionGap: 28 (aggressive overlap hiding)</div>
          <D1Chart
            data-testid="demo-chart-collision-wide"
            aria-label="Chart with labelCollisionGap 28"
            :data="[chartSeriesPrimary]"
            :grid-lines="chartGridLinesFull"
            :tick-count-x="0"
            label-visibility="all"
            :label-collision-gap="28"
          />
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Dark Mode (.d1-dark) & RTL (dir='rtl')">
    <D1Grid>
      <D1GridItem base="12" md="6">
        <div class="d1-dark d1-main d1-padding--md demo-chart-boundaries-section__dark">
          <div class="d1-font--labelSmall demo-chart-boundaries-section__caption">Dark Mode</div>
          <D1Chart
            data-testid="demo-chart-dark"
            aria-label="Multi-series chart in dark mode"
            :data="chartMultiSeries"
            :grid-lines="chartGridLinesFull"
            :tick-count-x="0"
            show-legend
          />
        </div>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <div dir="rtl">
          <DemoBox>
            <div class="d1-font--labelSmall demo-chart-boundaries-section__caption">RTL (dir="rtl")</div>
            <D1Chart
              data-testid="demo-chart-rtl"
              aria-label="Multi-series chart in RTL direction"
              :data="chartMultiSeries"
              :grid-lines="chartGridLinesFull"
              :tick-count-x="0"
              show-legend
            />
          </DemoBox>
        </div>
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Boundaries: Empty, Single Point, Zeros, All Negative, Point Labels & Unicode/XSS">
    <D1Grid>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-boundaries-section__caption">Empty data ([]) — unified empty badge</div>
          <D1Chart
            data-testid="demo-chart-boundary-empty"
            aria-label="Chart with empty data array"
            :data="[]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-boundaries-section__caption">Empty with custom textNoData &amp; Skeleton</div>
          <D1Skeleton :active="true">
            <D1Chart
              data-testid="demo-chart-boundary-empty-skeleton"
              aria-label="Loading empty chart"
              text-no-data="No metrics yet"
              is-skeleton
              :data="[]"
            />
          </D1Skeleton>
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-boundaries-section__caption">Zoomed bounds (minX: 2, maxX: 6 on 12-point bars — clipped cleanly)</div>
          <D1Chart
            data-testid="demo-chart-boundary-clipped"
            type="bar"
            aria-label="Zoomed bar chart clipped within plot bounds"
            :data="chartMultiSeries.map(series => ({ ...series, type: 'bar' as const }))"
            :min-x="2"
            :max-x="6"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-boundaries-section__caption">Single point</div>
          <D1Chart
            data-testid="demo-chart-boundary-single"
            aria-label="Chart with single data point"
            :data="[{ name: 'single', palette: 'blue', data: chartSinglePointData }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-boundaries-section__caption">All zero values</div>
          <D1Chart
            data-testid="demo-chart-boundary-zero"
            aria-label="Chart with all zero values"
            :data="[{ name: 'zeros', palette: 'slate', data: chartZeroData }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-boundaries-section__caption">All negative values (Bar)</div>
          <D1Chart
            data-testid="demo-chart-boundary-all-negative"
            type="bar"
            aria-label="Bar chart with all negative values"
            :data="[{ name: 'negatives', type: 'bar', palette: 'rose', data: chartAllNegativeData }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-boundaries-section__caption">Per-point custom label / null / showLabel: false</div>
          <D1Chart
            data-testid="demo-chart-boundary-custom-labels"
            aria-label="Chart with per-point custom labels and showLabel flags"
            label-visibility="all"
            :data="[{ name: 'customLabels', palette: 'teal', data: chartCustomPointLabelsData }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-boundaries-section__caption">Unicode, Vietnamese, Cyrillic, Emoji &amp; XSS escaped</div>
          <D1Chart
            data-testid="demo-chart-boundary-unicode-xss"
            aria-label="Chart with Unicode, Cyrillic, Vietnamese, emoji, and escaped HTML"
            :data="chartUnicodeSeries"
            :grid-lines="chartGridLinesUnicode"
            :tick-count-x="0"
            show-legend
          />
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Lifecycle & Conditional Mount">
    <DemoFlex align="center">
      <D1Button
        data-testid="demo-chart-toggle-mount"
        size="sm"
        outline
        :label="isLifecycleMounted ? 'Unmount Chart' : 'Mount Chart'"
        @click="isLifecycleMounted = !isLifecycleMounted"
      />
      <DemoValue data-testid="demo-chart-mounted-state" label="Mounted" :value="isLifecycleMounted"/>
    </DemoFlex>
    <DemoBox v-if="isLifecycleMounted">
      <D1Chart
        data-testid="demo-chart-lifecycle"
        aria-label="Conditionally mounted lifecycle chart"
        :data="chartMultiSeries"
        :grid-lines="chartGridLinesFull"
        :tick-count-x="0"
        show-legend
      />
    </DemoBox>
  </D1Group>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-chart-boundaries-section {
  &__caption {
    margin-bottom: ui.v('?sys.spacing.xs');
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
  }

  &__narrow {
    max-width: 360px;
  }

  &__dark {
    border-radius: ui.v('?sys.rounded.md');
  }
}
</style>
