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
import DemoValue from '../../components/DemoValue.vue'

const orientation = ref<'vertical' | 'horizontal'>('vertical')
const adaptive = ref<'full' | 'compactAlways' | 'compactSm' | 'compactMd'>('compactSm')
const isLoading = ref<boolean>(true)
const isPercent = ref<boolean>(false)
const maxItems = ref<number>(10)
const minBarWidth = ref<number>(34)
const barGap = ref<number>(8)
const isMounted = ref<boolean>(true)
</script>

<template>
  <D1Page label="ChartBarSimple">
    <D1Section description="Simple HTML/flex proportional bar chart with automatic overflow collapsing and D1 palette tokens">
      <D1Group label="Orientation & Value Modes">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <D1ChartBarSimple
              data-testid="demo-chart-bar-simple-baseline"
              aria-label="Vertical simple bar chart"
              orientation="vertical"
              :data="chartBarSimpleItems"
            />
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1ChartBarSimple
              data-testid="demo-chart-bar-simple-horizontal"
              aria-label="Horizontal simple bar chart"
              orientation="horizontal"
              :data="chartBarSimpleItems"
            />
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1ChartBarSimple
              data-testid="demo-chart-bar-simple-percent"
              aria-label="Percentage mode simple bar chart"
              orientation="horizontal"
              :data="chartBarSimpleItems"
              show-percent
            />
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Interactive Overflow Collapsing Controls">
        <DemoFlex>
          <D1Button
            data-testid="demo-bar-simple-orientation-vertical"
            size="sm"
            :primary="orientation === 'vertical'"
            :outline="orientation !== 'vertical'"
            label="vertical"
            @click="orientation = 'vertical'"
          />
          <D1Button
            data-testid="demo-bar-simple-orientation-horizontal"
            size="sm"
            :primary="orientation === 'horizontal'"
            :outline="orientation !== 'horizontal'"
            label="horizontal"
            @click="orientation = 'horizontal'"
          />
          <D1Button
            data-testid="demo-bar-simple-adaptive-compact"
            size="sm"
            :primary="adaptive === 'compactAlways'"
            :outline="adaptive !== 'compactAlways'"
            :label="`adaptive: ${adaptive}`"
            @click="adaptive = adaptive === 'compactAlways' ? 'full' : adaptive === 'full' ? 'compactSm' : 'compactAlways'"
          />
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
            :primary="maxItems === 3"
            :outline="maxItems !== 3"
            label="maxItems: 3"
            @click="maxItems = 3"
          />
          <D1Button
            data-testid="demo-bar-simple-max-5"
            size="sm"
            :primary="maxItems === 5"
            :outline="maxItems !== 5"
            label="maxItems: 5"
            @click="maxItems = 5"
          />
          <D1Button
            data-testid="demo-bar-simple-max-10"
            size="sm"
            :primary="maxItems === 10"
            :outline="maxItems !== 10"
            label="maxItems: 10"
            @click="maxItems = 10"
          />
          <D1Button
            data-testid="demo-bar-simple-min-bar-width-34"
            size="sm"
            :primary="minBarWidth === 34"
            :outline="minBarWidth !== 34"
            label="minBarWidth: 34"
            @click="minBarWidth = 34"
          />
          <D1Button
            data-testid="demo-bar-simple-min-bar-width-80"
            size="sm"
            :primary="minBarWidth === 80"
            :outline="minBarWidth !== 80"
            label="minBarWidth: 80"
            @click="minBarWidth = 80"
          />
          <D1Button
            data-testid="demo-bar-simple-min-bar-width-140"
            size="sm"
            :primary="minBarWidth === 140"
            :outline="minBarWidth !== 140"
            label="minBarWidth: 140"
            @click="minBarWidth = 140"
          />
          <D1Button
            data-testid="demo-bar-simple-gap-4"
            size="sm"
            :primary="barGap === 4"
            :outline="barGap !== 4"
            label="barGap: 4"
            @click="barGap = 4"
          />
          <D1Button
            data-testid="demo-bar-simple-gap-8"
            size="sm"
            :primary="barGap === 8"
            :outline="barGap !== 8"
            label="barGap: 8"
            @click="barGap = 8"
          />
          <D1Button
            data-testid="demo-bar-simple-gap-16"
            size="sm"
            :primary="barGap === 16"
            :outline="barGap !== 16"
            label="barGap: 16"
            @click="barGap = 16"
          />
        </DemoFlex>
        <D1ChartBarSimple
          data-testid="demo-chart-bar-simple-interactive"
          aria-label="Interactive simple bar chart"
          :orientation="orientation"
          :adaptive="adaptive"
          :data="chartBarSimpleOverflowItems"
          :show-percent="isPercent"
          :max-items="maxItems"
          :min-bar-width="minBarWidth"
          :bar-gap="barGap"
        />
        <DemoValue
          data-testid="demo-chart-bar-simple-state"
          label="State"
          :value="{ orientation, adaptive, isPercent, maxItems, minBarWidth, barGap }"
        />
      </D1Group>

      <D1Group label="Skeleton Loading & Empty States">
        <DemoFlex align="center">
          <D1Button
            data-testid="demo-bar-simple-toggle-loading"
            size="sm"
            :primary="isLoading"
            :outline="!isLoading"
            :label="`Skeleton: ${isLoading ? 'ON' : 'OFF'}`"
            @click="isLoading = !isLoading"
          />
        </DemoFlex>
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <D1Skeleton :active="isLoading">
                <D1ChartBarSimple
                  data-testid="demo-chart-bar-simple-skeleton-vertical"
                  aria-label="Skeleton vertical simple bar chart"
                  orientation="vertical"
                  is-skeleton
                  :data="chartBarSimpleItems"
                />
              </D1Skeleton>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <D1Skeleton :active="isLoading">
                <D1ChartBarSimple
                  data-testid="demo-chart-bar-simple-skeleton-empty"
                  aria-label="Skeleton empty simple bar chart"
                  orientation="horizontal"
                  is-skeleton
                  :data="[]"
                />
              </D1Skeleton>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <D1ChartBarSimple
                data-testid="demo-chart-bar-simple-empty-vertical"
                aria-label="Empty vertical simple bar chart"
                orientation="vertical"
                :data="[]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <D1ChartBarSimple
                data-testid="demo-chart-bar-simple-empty-horizontal"
                aria-label="Empty horizontal simple bar chart"
                orientation="horizontal"
                text-no-data="No metrics available"
                :data="[]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Adaptive & Container Compact Mode">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <D1ChartBarSimple
                data-testid="demo-chart-bar-simple-compact-vertical"
                aria-label="Compact vertical simple bar chart"
                orientation="vertical"
                adaptive="compactAlways"
                :data="chartBarSimpleItems"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox style="container-type: inline-size;">
              <D1ChartBarSimple
                data-testid="demo-chart-bar-simple-compact-container"
                aria-label="Container-adaptive horizontal simple bar chart"
                orientation="horizontal"
                container="compactMd"
                :data="chartBarSimpleItems"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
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
