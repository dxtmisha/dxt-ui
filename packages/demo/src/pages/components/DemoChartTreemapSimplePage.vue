<script setup lang="ts">
import { ref } from 'vue'
import type {
  ChartTreemapSimpleList,
  ChartTreemapSimpleTile
} from '@dxtmisha/constructor/ChartTreemapSimple'

import DemoBox from '../../components/DemoBox.vue'

const selectedTile = ref<string>('None')

const cloudSpendItems: ChartTreemapSimpleList = [
  { label: 'Compute', value: 420, palette: 'indigo', unit: 'k' },
  { label: 'Storage', value: 245, palette: 'teal', unit: 'k' },
  { label: 'Database', value: 190, palette: 'emerald', unit: 'k' },
  { label: 'Networking', value: 135, palette: 'amber', unit: 'k' },
  { label: 'Observability', value: 88, palette: 'purple', unit: 'k' },
  { label: 'Security', value: 64, palette: 'rose', unit: 'k' },
  { label: 'CI/CD', value: 42, palette: 'slate', unit: 'k' }
]

const onSelect = (tile: ChartTreemapSimpleTile) => {
  selectedTile.value = `${tile.label}: ${tile.formattedValue} (${tile.percentLabel})`
}
</script>

<template>
  <D1Page label="ChartTreemapSimple">
    <D1Section description="Standalone squarified treemap charts visualizing proportional part-to-whole area tiles with formatted values, percentages, interactive selection, adaptive height, empty state, and skeleton loading">
      <D1Group label="Squarified Treemap & Interactive Selection">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-treemap__caption">Cloud Infrastructure Spend — Last selected: {{ selectedTile }}</div>
          <D1ChartTreemapSimple
            data-testid="demo-chart-treemap-main"
            :data="cloudSpendItems"
            @select="onSelect"
          />
        </DemoBox>
      </D1Group>

      <D1Group label="Tonal Monochromatic, Compact, Empty State & Skeleton">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-treemap__caption">Single palette tonal progression (adaptive: compactAlways)</div>
              <D1ChartTreemapSimple
                palette="teal"
                adaptive="compactAlways"
                :show-percent="false"
                :data="[
                  { label: 'Frontend', value: 48, unit: ' GB' },
                  { label: 'Media Assets', value: 32, unit: ' GB' },
                  { label: 'Logs', value: 14, unit: ' GB' },
                  { label: 'Backups', value: 9, unit: ' GB' }
                ]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-treemap__caption">Empty state (textNoData)</div>
              <D1ChartTreemapSimple
                :data="[]"
                text-no-data="No storage breakdown"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="12">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-treemap__caption">Skeleton loading (isSkeleton)</div>
              <D1Skeleton active>
                <D1ChartTreemapSimple
                  :data="cloudSpendItems"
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

.demo-chart-treemap {
  &__caption {
    margin-bottom: ui.v('?sys.spacing.xs');
    @include ui.color(ui.v('?sys.palette.onSurfaceVariant'));
  }
}
</style>
