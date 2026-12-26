<script setup lang="ts">
import { ref } from 'vue'
import {
  chartBarSimpleItems,
  chartBarSimpleOverflowItems,
  chartBarSimpleUnicodeItems,
  chartBarSimpleZeroItems
} from '../../media/chart/chartDemoData'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const isPercent = ref<boolean>(false)
const maxQuantity = ref<number>(10)
const minWidth = ref<number>(34)
const gapWidth = ref<number>(8)
const isMounted = ref<boolean>(true)
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="ChartBarSimple">
    <D1Section description="Simple HTML/flex proportional bar chart with automatic overflow collapsing and D1 palette tokens">
      <D1Group label="Baseline & Value Modes">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1ChartBarSimple
              data-testid="demo-chart-bar-simple-baseline"
              aria-label="Baseline simple bar chart"
              :data="chartBarSimpleItems"
            />
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1ChartBarSimple
              data-testid="demo-chart-bar-simple-percent"
              aria-label="Percentage mode simple bar chart"
              :data="chartBarSimpleItems"
              is-label-value-percent
            />
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Interactive Overflow Collapsing Controls">
        <DemoFlex>
          <D1Button
            data-testid="demo-bar-simple-toggle-percent"
            size="sm"
            outline
            :label="`Percent: ${isPercent ? 'ON' : 'OFF'}`"
            @click="isPercent = !isPercent"
          />
          <D1Button
            data-testid="demo-bar-simple-max-3"
            size="sm"
            :primary="maxQuantity === 3"
            :outline="maxQuantity !== 3"
            label="maxQuantity: 3"
            @click="maxQuantity = 3"
          />
          <D1Button
            data-testid="demo-bar-simple-max-5"
            size="sm"
            :primary="maxQuantity === 5"
            :outline="maxQuantity !== 5"
            label="maxQuantity: 5"
            @click="maxQuantity = 5"
          />
          <D1Button
            data-testid="demo-bar-simple-max-10"
            size="sm"
            :primary="maxQuantity === 10"
            :outline="maxQuantity !== 10"
            label="maxQuantity: 10"
            @click="maxQuantity = 10"
          />
          <D1Button
            data-testid="demo-bar-simple-min-width-34"
            size="sm"
            :primary="minWidth === 34"
            :outline="minWidth !== 34"
            label="minWidth: 34"
            @click="minWidth = 34"
          />
          <D1Button
            data-testid="demo-bar-simple-min-width-80"
            size="sm"
            :primary="minWidth === 80"
            :outline="minWidth !== 80"
            label="minWidth: 80"
            @click="minWidth = 80"
          />
          <D1Button
            data-testid="demo-bar-simple-min-width-140"
            size="sm"
            :primary="minWidth === 140"
            :outline="minWidth !== 140"
            label="minWidth: 140"
            @click="minWidth = 140"
          />
          <D1Button
            data-testid="demo-bar-simple-gap-4"
            size="sm"
            :primary="gapWidth === 4"
            :outline="gapWidth !== 4"
            label="gapWidth: 4"
            @click="gapWidth = 4"
          />
          <D1Button
            data-testid="demo-bar-simple-gap-8"
            size="sm"
            :primary="gapWidth === 8"
            :outline="gapWidth !== 8"
            label="gapWidth: 8"
            @click="gapWidth = 8"
          />
          <D1Button
            data-testid="demo-bar-simple-gap-16"
            size="sm"
            :primary="gapWidth === 16"
            :outline="gapWidth !== 16"
            label="gapWidth: 16"
            @click="gapWidth = 16"
          />
        </DemoFlex>
        <D1ChartBarSimple
          data-testid="demo-chart-bar-simple-interactive"
          aria-label="Interactive simple bar chart"
          :data="chartBarSimpleOverflowItems"
          :is-label-value-percent="isPercent"
          :max-quantity="maxQuantity"
          :min-width="minWidth"
          :gap-width="gapWidth"
        />
        <DemoValue
          data-testid="demo-chart-bar-simple-state"
          label="State"
          :value="{ isPercent, maxQuantity, minWidth, gapWidth }"
        />
      </D1Group>

      <D1Group label="Responsive Width Comparison">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <D1ChartBarSimple
                data-testid="demo-chart-bar-simple-wide"
                aria-label="Wide simple bar chart"
                :data="chartBarSimpleItems"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <D1ChartBarSimple
                data-testid="demo-chart-bar-simple-medium"
                aria-label="Medium simple bar chart"
                :data="chartBarSimpleItems"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="2">
            <DemoBox>
              <D1ChartBarSimple
                data-testid="demo-chart-bar-simple-narrow"
                aria-label="Narrow simple bar chart"
                :data="chartBarSimpleItems"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Component Palette & Dark Mode">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1ChartBarSimple
              data-testid="demo-chart-bar-simple-palette"
              aria-label="Component palette emerald simple bar chart"
              palette="emerald"
              :data="chartBarSimpleItems.map(item => ({ label: item.label, value: item.value }))"
            />
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <div class="d1-dark d1-main d1-padding--md">
              <D1ChartBarSimple
                data-testid="demo-chart-bar-simple-dark"
                aria-label="Dark mode simple bar chart"
                :data="chartBarSimpleItems"
              />
            </div>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Boundaries & Lifecycle">
        <D1Grid>
          <D1GridItem base="12" md="3">
            <D1ChartBarSimple
              data-testid="demo-chart-bar-simple-empty"
              aria-label="Empty simple bar chart"
              :data="[]"
            />
          </D1GridItem>
          <D1GridItem base="12" md="3">
            <D1ChartBarSimple
              data-testid="demo-chart-bar-simple-single"
              aria-label="Single item simple bar chart"
              :data="[{ label: 'Only', value: 100, palette: 'blue' }]"
            />
          </D1GridItem>
          <D1GridItem base="12" md="3">
            <D1ChartBarSimple
              data-testid="demo-chart-bar-simple-zero"
              aria-label="Zero values simple bar chart"
              :data="chartBarSimpleZeroItems"
            />
          </D1GridItem>
          <D1GridItem base="12" md="3">
            <D1ChartBarSimple
              data-testid="demo-chart-bar-simple-unicode-xss"
              aria-label="Unicode and escaped HTML labels simple bar chart"
              :data="chartBarSimpleUnicodeItems"
            />
          </D1GridItem>
        </D1Grid>
        <DemoFlex align="center">
          <D1Button
            data-testid="demo-bar-simple-toggle-mount"
            size="sm"
            outline
            :label="isMounted ? 'Unmount ChartBarSimple' : 'Mount ChartBarSimple'"
            @click="isMounted = !isMounted"
          />
          <DemoValue data-testid="demo-bar-simple-mounted" label="Mounted" :value="isMounted"/>
        </DemoFlex>
        <D1ChartBarSimple
          v-if="isMounted"
          data-testid="demo-chart-bar-simple-lifecycle"
          aria-label="Lifecycle mounted simple bar chart"
          :data="chartBarSimpleItems"
        />
      </D1Group>
    </D1Section>
  </D1Page>
</template>
