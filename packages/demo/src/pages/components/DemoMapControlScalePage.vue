<script setup lang="ts">
import { ref } from 'vue'
import type { MapScaleUnit } from '@dxtmisha/constructor'
import type { MapControlScaleExpose } from '@dxtmisha/constructor/MapControlScale'
import type { MapCoordinates } from '@dxtmisha/maps'

import { createDemoMapView } from '../../media/maps/mapDemoFixtures'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const CENTER: MapCoordinates = { latitude: 16.0544, longitude: 108.2022 }
const interactiveZoom = ref<number>(13)
const interactiveLatitude = ref<number>(16)
const interactiveMaxWidth = ref<number>(120)
const interactiveUnit = ref<MapScaleUnit>('metric')
const scaleRef = ref<MapControlScaleExpose>()
const inspectedScale = ref<string>('Click getScale() to inspect metrics')

const mapZoom = ref<number>(13)
const mapView = createDemoMapView({ initialCenter: CENTER, initialZoom: 13, providerLabel: 'ScaleSyncMap' })
const isMounted = ref<boolean>(true)

const readScaleMetrics = (): void => {
  inspectedScale.value = JSON.stringify(scaleRef.value?.getScale() ?? null)
}
</script>

<template>
  <D1Page label="MapControlScale">
    <D1Section description="Geodesic distance scale bar dynamically computing localized metric/imperial bars from latitude, zoom, and maxWidth">
      <D1Group label="1. Interactive Geodesic Calculator (zoom, latitude, maxWidth, unit)">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1Block>
              <D1SliderField v-model="interactiveZoom" label="Zoom" :min="1" :max="20" :step="1"/>
              <D1SliderField v-model="interactiveLatitude" label="Latitude (deg)" :min="-75" :max="75" :step="5"/>
              <D1SliderField v-model="interactiveMaxWidth" label="maxWidth (px)" :min="60" :max="240" :step="10"/>
              <DemoFlex>
                <D1Button label="metric" size="sm" :primary="interactiveUnit === 'metric'" :outline="interactiveUnit !== 'metric'" @click="interactiveUnit = 'metric'"/>
                <D1Button label="imperial" size="sm" :primary="interactiveUnit === 'imperial'" :outline="interactiveUnit !== 'imperial'" @click="interactiveUnit = 'imperial'"/>
                <D1Button label="getScale()" size="sm" outline @click="readScaleMetrics"/>
              </DemoFlex>
            </D1Block>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox center>
              <D1MapControlScale
                ref="scaleRef"
                :zoom="interactiveZoom"
                :latitude="interactiveLatitude"
                :max-width="interactiveMaxWidth"
                :unit="interactiveUnit"
              />
            </DemoBox>
            <DemoValue label="getScale() output" :value="inspectedScale"/>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="2. Zoom & Latitude Projection Matrix + Custom Scoped Slot">
        <DemoFlex align="center">
          <DemoBox><D1TextLabel>Equator 0° / z=3 (metric)</D1TextLabel><D1MapControlScale :latitude="0" :zoom="3" unit="metric"/></DemoBox>
          <DemoBox><D1TextLabel>Da Nang 16° / z=13 (metric)</D1TextLabel><D1MapControlScale :latitude="16.0544" :zoom="13" unit="metric"/></DemoBox>
          <DemoBox><D1TextLabel>Moscow 55.7° / z=13 (metric)</D1TextLabel><D1MapControlScale :latitude="55.7558" :zoom="13" unit="metric"/></DemoBox>
          <DemoBox><D1TextLabel>Arctic 70° / z=13 (metric)</D1TextLabel><D1MapControlScale :latitude="70" :zoom="13" unit="metric"/></DemoBox>
          <DemoBox><D1TextLabel>New York 40.7° / z=14 (imperial)</D1TextLabel><D1MapControlScale :latitude="40.7128" :zoom="14" unit="imperial"/></DemoBox>
          <DemoBox><D1TextLabel>Street z=18 (metric)</D1TextLabel><D1MapControlScale :latitude="16.0544" :zoom="18" unit="metric"/></DemoBox>
          <DemoBox>
            <D1TextLabel>Scoped #default slot</D1TextLabel>
            <D1MapControlScale :latitude="16.0544" :zoom="14" unit="metric">
              <template #default="{ label, widthPixels, meters }">
                <span>{{ label }} ({{ meters }}m / {{ widthPixels }}px)</span>
              </template>
            </D1MapControlScale>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="3. Live Sync with D1Map Zoom, Dark Mode & Lifecycle">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1Map v-model:zoom="mapZoom" :map-view="mapView" :center="CENTER" :show-controls="false" bordered>
              <D1MapControls position="topEnd"><D1MapControlZoom show-level/></D1MapControls>
              <D1MapControls position="bottomStart" direction="horizontal">
                <D1MapControlScale unit="metric"/>
                <D1MapControlScale unit="imperial"/>
              </D1MapControls>
            </D1Map>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Block class="d1-dark">
              <D1TextLabel>Dark Mode</D1TextLabel>
              <D1MapControlScale :latitude="16.0544" :zoom="13" unit="metric"/>
            </D1Block>
            <D1Button :label="isMounted ? 'Unmount' : 'Mount'" size="sm" outline @click="isMounted = !isMounted"/>
            <D1MapControlScale v-if="isMounted" :latitude="16.0544" :zoom="13" unit="metric"/>
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
