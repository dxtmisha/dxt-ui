<script setup lang="ts">
import { computed, ref } from 'vue'
import type {
  ChartTreemapSimpleExpose,
  ChartTreemapSimpleList,
  ChartTreemapSimpleTile
} from '@dxtmisha/constructor/ChartTreemapSimple'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const treemapRef = ref<ChartTreemapSimpleExpose | null>(null)
const showValue = ref<boolean>(true)
const showPercent = ref<boolean>(true)
const interactive = ref<boolean>(true)
const compact = ref<boolean>(false)
const isLoading = ref<boolean>(true)
const selectedTile = ref<string>('None')
const exposeResult = ref<string>('No expose call yet')

const cloudSpendItems: ChartTreemapSimpleList = [
  { label: 'Compute', value: 420, palette: 'indigo', unit: 'k' },
  { label: 'Storage', value: 245, palette: 'teal', unit: 'k' },
  { label: 'Database', value: 190, palette: 'emerald', unit: 'k' },
  { label: 'Networking', value: 135, palette: 'amber', unit: 'k' },
  { label: 'Observability', value: 88, palette: 'purple', unit: 'k' },
  { label: 'Security', value: 64, palette: 'rose', unit: 'k' },
  { label: 'CI/CD', value: 42, palette: 'slate', unit: 'k' }
]

const denseCompactItems: ChartTreemapSimpleList = [
  { label: 'Core Engine', value: 540, palette: 'indigo' },
  { label: 'Design Tokens', value: 220, palette: 'teal' },
  { label: 'Icons', value: 110, palette: 'emerald' },
  { label: 'Charts', value: 85, palette: 'amber' },
  { label: 'Tables', value: 44, palette: 'purple' },
  { label: 'Forms', value: 28, palette: 'rose' },
  { label: 'Dates', value: 16, palette: 'sky' },
  { label: 'Utils', value: 9, palette: 'slate' },
  { label: 'Misc', value: 4, palette: 'indigo' }
]

const onSelect = (tile: ChartTreemapSimpleTile): void => {
  selectedTile.value = `${tile.label}: ${tile.formattedValue} (${tile.percentLabel})`
}

const onFocusTile = (index: number | undefined): void => {
  treemapRef.value?.setActiveIndex(index)
  exposeResult.value = `setActiveIndex(${String(index)}) => getActiveIndex() = ${String(treemapRef.value?.getActiveIndex())}`
}

const activeState = computed(() => ({
  showValue: showValue.value,
  showPercent: showPercent.value,
  interactive: interactive.value,
  adaptive: compact.value ? 'compactAlways' : 'full'
}))
</script>

<template>
  <D1Page label="ChartTreemapSimple">
    <D1Section description="Standalone squarified treemap charts visualizing proportional part-to-whole area tiles with formatted values, percentages, interactive keyboard/pointer selection, custom #tile/#empty slots, adaptive height, dark mode, RTL, empty state, and skeleton loading">
      <D1Group label="Minimal Default Reference & Interactive Controls">
        <DemoBox>
          <DemoFlex>
            <D1Button
              size="xs"
              :primary="showValue"
              :outline="!showValue"
              :label="`showValue: ${showValue ? 'ON' : 'OFF'}`"
              @click="showValue = !showValue"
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
              :primary="compact"
              :outline="!compact"
              :label="`adaptive: ${compact ? 'compactAlways' : 'full'}`"
              @click="compact = !compact"
            />
            <D1Button size="xs" outline label="Expose: Highlight #1" @click="onFocusTile(1)"/>
            <D1Button size="xs" outline label="Expose: Clear" @click="onFocusTile(undefined)"/>
          </DemoFlex>
        </DemoBox>

        <DemoBox>
          <D1ChartTreemapSimple
            ref="treemapRef"
            data-testid="demo-chart-treemap-main"
            aria-label="Cloud infrastructure spend treemap"
            :data="cloudSpendItems"
            :show-value="showValue"
            :show-percent="showPercent"
            :interactive="interactive"
            :adaptive="compact ? 'compactAlways' : 'full'"
            @select="onSelect"
          />
        </DemoBox>

        <DemoValue label="Active Props" :value="activeState"/>
        <DemoValue label="Last Selected Tile" :value="selectedTile"/>
        <DemoValue label="Expose Result" :value="exposeResult"/>
      </D1Group>

      <D1Group label="Custom #tile Slot, Tonal Monochromatic & Dense Compact Tiles">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-treemap__caption">Single palette tonal progression + custom #tile slot</div>
              <D1ChartTreemapSimple
                palette="teal"
                adaptive="compactAlways"
                :data="[
                  { label: 'Frontend', value: 48, unit: ' GB' },
                  { label: 'Media Assets', value: 32, unit: ' GB' },
                  { label: 'Logs', value: 14, unit: ' GB' },
                  { label: 'Backups', value: 9, unit: ' GB' }
                ]"
              >
                <template #tile="{ tile }">
                  <strong>{{ tile.label }}</strong>
                  <span class="d1-font--labelSmall">{{ tile.formattedValue }}</span>
                </template>
              </D1ChartTreemapSimple>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-treemap__caption">Dense 9-tile layout (smart compact-tile label suppression)</div>
              <D1ChartTreemapSimple
                adaptive="compactAlways"
                unit=" KB"
                :data="denseCompactItems"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Skeleton Loading, Empty State, Dark Mode (.d1-dark) & RTL">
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
              <div class="d1-font--labelSmall demo-chart-treemap__caption">Skeleton loading (isSkeleton)</div>
              <D1Skeleton :active="isLoading">
                <D1ChartTreemapSimple :data="cloudSpendItems" adaptive="compactAlways" is-skeleton/>
              </D1Skeleton>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-treemap__caption">Empty state (textNoData)</div>
              <D1ChartTreemapSimple :data="[]" adaptive="compactAlways" text-no-data="No storage breakdown"/>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="d1-dark d1-main">
              <div class="d1-font--labelSmall demo-chart-treemap__caption">Dark Mode (.d1-dark)</div>
              <D1ChartTreemapSimple :data="cloudSpendItems" adaptive="compactAlways"/>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox dir="rtl">
              <div class="d1-font--labelSmall demo-chart-treemap__caption">RTL (dir="rtl") + Unicode Labels</div>
              <D1ChartTreemapSimple
                adaptive="compactAlways"
                :data="[
                  { label: 'الحوسبة السحابية', value: 320, palette: 'indigo' },
                  { label: 'قواعد البيانات', value: 180, palette: 'teal' },
                  { label: 'التخزين', value: 110, palette: 'emerald' }
                ]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-treemap__caption">Single Item (100%) + Zero/Negative Filtered Boundary</div>
              <D1ChartTreemapSimple
                adaptive="compactAlways"
                :data="[
                  { label: 'Only Positive Item', value: 100, palette: 'emerald' },
                  { label: 'Zero Ignored', value: 0 },
                  { label: 'Negative Ignored', value: -20 }
                ]"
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

.demo-chart-treemap {
  &__caption {
    margin-bottom: ui.v('?sys.spacing.xs');
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
  }
}
</style>
