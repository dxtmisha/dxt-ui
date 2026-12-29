<script setup lang="ts">
import { ref } from 'vue'
import { chartFunnelSimpleCheckoutItems } from '../../media/chart/chartDemoData'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const align = ref<'center' | 'start'>('center')
const showConversion = ref<boolean>(true)
const showPercent = ref<boolean>(true)
const isLoading = ref<boolean>(true)
</script>

<template>
  <D1Page label="ChartFunnelSimple">
    <D1Section description="Lightweight HTML/flex conversion funnel chart with automatic step-to-step conversion rates">
      <D1Group label="Interactive Controls">
        <DemoFlex>
          <D1Button
            size="sm"
            :primary="align === 'center'"
            :outline="align !== 'center'"
            label="align: center"
            @click="align = 'center'"
          />
          <D1Button
            size="sm"
            :primary="align === 'start'"
            :outline="align !== 'start'"
            label="align: start"
            @click="align = 'start'"
          />
          <D1Button
            size="sm"
            :primary="showConversion"
            :outline="!showConversion"
            :label="`showConversion: ${showConversion ? 'ON' : 'OFF'}`"
            @click="showConversion = !showConversion"
          />
          <D1Button
            size="sm"
            :primary="showPercent"
            :outline="!showPercent"
            :label="`showPercent: ${showPercent ? 'ON' : 'OFF'}`"
            @click="showPercent = !showPercent"
          />
        </DemoFlex>
        <DemoBox>
          <D1ChartFunnelSimple
            data-testid="demo-funnel-interactive"
            aria-label="Checkout conversion funnel"
            :align="align"
            :show-conversion="showConversion"
            :show-percent="showPercent"
            :data="chartFunnelSimpleCheckoutItems"
          />
        </DemoBox>
        <DemoValue label="State" :value="{ align, showConversion, showPercent }"/>
      </D1Group>

      <D1Group label="Skeleton, Empty & Dark Mode">
        <DemoFlex align="center">
          <D1Button
            size="sm"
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
            <div class="d1-dark d1-main d1-padding--md">
              <D1ChartFunnelSimple
                aria-label="Dark mode funnel"
                :data="chartFunnelSimpleCheckoutItems"
              />
            </div>
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
