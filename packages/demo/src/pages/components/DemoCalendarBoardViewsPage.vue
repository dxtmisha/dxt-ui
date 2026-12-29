<script setup lang="ts">
import { ref } from 'vue'
import type { CalendarBoardView, CalendarBoardViewsExpose } from '@dxtmisha/constructor/CalendarBoardViews'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { onEvent } = useDemoEvent()

const activeView = ref<CalendarBoardView>('month')
const showDay = ref(true)
const showWeek = ref(true)
const showMonth = ref(true)
const showYear = ref(true)
const hideSingle = ref(true)
const isDisabled = ref(false)
const isReadonly = ref(false)
const isRtl = ref(false)
const lastSelected = ref<string>('none')
const lastChanged = ref<string>('none')
const viewsRef = ref<CalendarBoardViewsExpose>()

const onSelect = (view: CalendarBoardView): void => {
  lastSelected.value = view
  onEvent(`select: ${view}`)
}

const onChange = (view: CalendarBoardView): void => {
  lastChanged.value = view
  onEvent(`change: ${view}`)
}

const setViaExpose = (view: CalendarBoardView): void => {
  viewsRef.value?.setValue(view)
  onEvent(`expose.setValue: ${view}`)
}
</script>

<template>
  <D1Page label="CalendarBoardViews">
    <D1Section label="Default Example">
      <DemoBox>
        <D1CalendarBoardViews v-model="activeView"/>
      </DemoBox>
    </D1Section>

    <D1Section label="Interactive Controls & Filtering">
      <div class="demo-cb-views__controls">
        <DemoFlex>
          <D1Button label="Day" :secondary="!showDay" @click="showDay = !showDay"/>
          <D1Button label="Week" :secondary="!showWeek" @click="showWeek = !showWeek"/>
          <D1Button label="Month" :secondary="!showMonth" @click="showMonth = !showMonth"/>
          <D1Button label="Year" :secondary="!showYear" @click="showYear = !showYear"/>
          <D1Button label="hideSingle" :secondary="!hideSingle" @click="hideSingle = !hideSingle"/>
          <D1Button label="Disabled" :secondary="!isDisabled" @click="isDisabled = !isDisabled"/>
          <D1Button label="Readonly" :secondary="!isReadonly" @click="isReadonly = !isReadonly"/>
          <D1Button label="RTL" :secondary="!isRtl" @click="isRtl = !isRtl"/>
        </DemoFlex>
        <DemoFlex>
          <D1Button label="Expose: Day" outline @click="setViaExpose('day')"/>
          <D1Button label="Expose: Week" outline @click="setViaExpose('week')"/>
          <D1Button label="Expose: Month" outline @click="setViaExpose('month')"/>
          <D1Button label="Expose: Year" outline @click="setViaExpose('year')"/>
        </DemoFlex>
      </div>

      <div :dir="isRtl ? 'rtl' : 'ltr'">
        <DemoBox>
          <D1CalendarBoardViews
            ref="viewsRef"
            v-model="activeView"
            :show-day="showDay"
            :show-week="showWeek"
            :show-month="showMonth"
            :show-year="showYear"
            :hide-single="hideSingle"
            :disabled="isDisabled"
            :readonly="isReadonly"
            @select="onSelect"
            @change="onChange"
          />
        </DemoBox>
      </div>

      <DemoFlex class="demo-cb-views__metrics">
        <DemoValue label="Active View" :value="activeView"/>
        <DemoValue label="Last select" :value="lastSelected"/>
        <DemoValue label="Last change" :value="lastChanged"/>
        <DemoValue label="Visible views" :value="(viewsRef?.getViews() ?? []).join(', ')"/>
      </DemoFlex>
    </D1Section>

    <D1Section label="Presets">
      <DemoFlex>
        <DemoBox label="Workweek (Day + Week)">
          <D1CalendarBoardViews model-value="week" :views="['day', 'week']"/>
        </DemoBox>
        <DemoBox label="Overview (Month + Year)">
          <D1CalendarBoardViews model-value="month" :views="['month', 'year']"/>
        </DemoBox>
        <DemoBox label="Single Visible (hideSingle = false)">
          <D1CalendarBoardViews model-value="month" :views="['month']" :hide-single="false"/>
        </DemoBox>
        <DemoBox label="Custom Labels">
          <D1CalendarBoardViews
            model-value="day"
            text-day="1D"
            text-week="7D"
            text-month="30D"
            text-year="12M"
          />
        </DemoBox>
      </DemoFlex>
    </D1Section>
  </D1Page>
</template>

<style scoped lang="scss">
.demo-cb-views {
  &__controls {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;
  }

  &__metrics {
    margin-top: 12px;
  }
}
</style>
