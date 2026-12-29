<script setup lang="ts">
import { ref } from 'vue'
import { chartFunnelSimpleCheckoutItems } from '../../media/chart/chartDemoData'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const align = ref<'center' | 'start'>('center')
const showConversion = ref<boolean>(true)
const showPercent = ref<boolean>(true)
const compact = ref<boolean>(false)
const isLoading = ref<boolean>(true)
</script>

<template>
  <D1Page label="ChartFunnelSimple">
    <D1Section description="Lightweight HTML/flex conversion funnel chart with automatic step-to-step conversion rates, custom palettes, adaptive compact mode, dark mode, RTL, skeleton loading, and boundary cases">
      <D1Group label="Minimal Default Reference & Interactive Controls">
        <DemoFlex>
          <D1Button
            size="xs"
            :primary="align === 'center'"
            :outline="align !== 'center'"
            label="align: center"
            @click="align = 'center'"
          />
          <D1Button
            size="xs"
            :primary="align === 'start'"
            :outline="align !== 'start'"
            label="align: start"
            @click="align = 'start'"
          />
          <D1Button
            size="xs"
            :primary="showConversion"
            :outline="!showConversion"
            :label="`showConversion: ${showConversion ? 'ON' : 'OFF'}`"
            @click="showConversion = !showConversion"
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
            :primary="compact"
            :outline="!compact"
            :label="`adaptive: ${compact ? 'compactAlways' : 'full'}`"
            @click="compact = !compact"
          />
        </DemoFlex>
        <DemoBox>
          <D1ChartFunnelSimple
            data-testid="demo-funnel-interactive"
            aria-label="Checkout conversion funnel"
            :align="align"
            :show-conversion="showConversion"
            :show-percent="showPercent"
            :adaptive="compact ? 'compactAlways' : 'full'"
            :data="chartFunnelSimpleCheckoutItems"
          />
        </DemoBox>
        <DemoValue label="State" :value="{ align, showConversion, showPercent, adaptive: compact ? 'compactAlways' : 'full' }"/>
      </D1Group>

      <D1Group label="Skeleton, Empty, Dark Mode, RTL & Boundaries">
        <DemoFlex align="center">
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
              <D1Skeleton :active="isLoading">
                <D1ChartFunnelSimple
                  aria-label="Skeleton funnel"
                  is-skeleton
                  :data="chartFunnelSimpleCheckoutItems"
                />
              </D1Skeleton>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <D1ChartFunnelSimple
                aria-label="Empty funnel"
                text-no-data="No funnel stages"
                :data="[]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="d1-dark d1-main">
              <D1ChartFunnelSimple
                aria-label="Dark mode funnel"
                :data="chartFunnelSimpleCheckoutItems"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox dir="rtl">
              <D1ChartFunnelSimple
                aria-label="RTL funnel"
                align="start"
                :palettes="['indigo', 'teal', 'emerald']"
                :data="[
                  { label: 'الزوار', value: 12000 },
                  { label: 'إضافة للسلة', value: 4800 },
                  { label: 'إتمام الطلب', value: 1560 }
                ]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <D1ChartFunnelSimple
                aria-label="Steep drop-off and single-stage boundary"
                :data="[
                  { label: 'Landing Page Impressions (Very Long Label)', value: 50000, palette: 'indigo' },
                  { label: 'Qualified Enterprise Leads', value: 120, palette: 'amber' },
                  { label: 'Signed Contracts 🏆', value: 8, palette: 'emerald' }
                ]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
