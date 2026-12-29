<script setup lang="ts">
import { ref } from 'vue'
import DemoFlex from '../DemoFlex.vue'
import {
  demoDashboardNumbers,
  demoDashboardSales,
  demoDashboardStorage,
  demoDashboardTeam,
  demoDashboardTraffic,
  getDemoDashboardIcon,
  toDemoDashboardList
} from './demoWidgetDashboardData'

const list = ref(toDemoDashboardList())
const editable = ref(false)

const onReset = () => {
  list.value = toDemoDashboardList()
}
</script>

<template>
  <D1Group label="Dashboard: numbers, charts and people">
    <DemoFlex>
      <D1Button
        :label="editable ? 'Done' : 'Edit layout'"
        size="sm"
        secondary
        data-testid="dashboard-editable"
        @click="editable = !editable"
      />
      <D1Button label="Reset" size="sm" outline data-testid="dashboard-reset" @click="onReset"/>
    </DemoFlex>

    <D1WidgetGrid
      v-model:list="list"
      data-testid="dashboard-grid"
      mode="dense"
      :columns="1"
      :adaptive="{ sm: { columns: 2 }, md: { columns: 4 } }"
      :cell-height="184"
      :editable="editable"
    >
      <template #item="{ item }">
        <D1Surface style="height: 100%">
          <div style="display: flex; flex-direction: column; gap: 8px; height: 100%">
            <div class="d1-font--labelLarge" style="display: flex; align-items: center; gap: 8px">
              <D1Icon :icon="getDemoDashboardIcon(item.value)" aria-hidden="true"/>
              <span>{{ item.label }}</span>
            </div>

            <template v-if="demoDashboardNumbers[item.value]">
              <div class="d1-font--headlineMedium">
                <D1FormattedNumber
                  :value="demoDashboardNumbers[item.value].value"
                  :currency="demoDashboardNumbers[item.value].currency"
                  language="en-US"
                />
              </div>
              <div
                class="d1-font--bodySmall"
                :class="demoDashboardNumbers[item.value].isUp ? 'd1-palette--emerald' : 'd1-palette--rose'"
                style="color: rgb(var(--d1-palette-basic600))"
              >
                {{ demoDashboardNumbers[item.value].trend }}
              </div>
              <D1ChartSparkline
                :aria-label="`${item.label} trend`"
                :variant="demoDashboardNumbers[item.value].variant"
                :data="demoDashboardNumbers[item.value].data"
                :palette="demoDashboardNumbers[item.value].isUp ? 'emerald' : 'rose'"
                :width="180"
              />
            </template>

            <template v-else-if="item.value === 'rating'">
              <div class="d1-font--headlineMedium">4.8</div>
              <D1Rating :value="4.8" :count="2315" value-hide/>
              <div class="d1-font--bodySmall">Based on reviews of the last year</div>
            </template>

            <D1ChartBarSimple
              v-else-if="item.value === 'sales'"
              aria-label="Sales by month"
              :data="demoDashboardSales"
            />

            <D1ChartPieSimple
              v-else-if="item.value === 'traffic'"
              aria-label="Traffic sources"
              donut
              legend-position="bottom"
              center-label="Total"
              center-value="100%"
              :data="demoDashboardTraffic"
            />

            <D1ChartGaugeSimple
              v-else-if="item.value === 'goal'"
              shape="arch"
              :value="76"
              :target="90"
              label="Completed"
              unit="%"
              palette="indigo"
            />

            <template v-else-if="item.value === 'storage'">
              <div v-for="storage in demoDashboardStorage" :key="storage.label">
                <div class="d1-font--bodySmall">{{ storage.label }} — {{ storage.value }}%</div>
                <D1ProgressBar :value="storage.value" :max="100" :palette="storage.palette"/>
              </div>
            </template>

            <template v-else-if="item.value === 'team'">
              <div
                v-for="person in demoDashboardTeam"
                :key="person.name"
                style="display: flex; align-items: center; gap: 12px"
              >
                <D1Avatar :label="person.name" tabindex="-1"/>
                <div>
                  <div class="d1-font--bodyMedium">{{ person.name }}</div>
                  <div class="d1-font--bodySmall">{{ person.role }}</div>
                </div>
              </div>
            </template>

            <template v-else>
              <D1Price :value="49" :value-old="79" currency="USD" language="en-US" suffix="/ month"/>
              <div class="d1-font--bodySmall">Team plan, billed yearly</div>
            </template>
          </div>
        </D1Surface>
      </template>
    </D1WidgetGrid>
  </D1Group>
</template>
