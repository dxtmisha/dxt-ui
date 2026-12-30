<script setup lang="ts">
import { ref } from 'vue'
import type { MapControlDirection, MapControlPosition } from '@dxtmisha/constructor'
import type { MapCoordinates } from '@dxtmisha/maps'

import { createDemoGeolocation, createDemoMapView } from '../../media/maps/mapDemoFixtures'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const CENTER: MapCoordinates = { latitude: 16.0544, longitude: 108.2022 }
const position = ref<MapControlPosition>('topEnd')
const direction = ref<MapControlDirection>('vertical')
const showZoom = ref<boolean>(true)
const showGeolocation = ref<boolean>(true)
const showMapType = ref<boolean>(true)
const showScale = ref<boolean>(false)
const showFitMarkers = ref<boolean>(true)
const showFullscreen = ref<boolean>(true)
const isDisabled = ref<boolean>(false)

const fitMarkersCount = ref<number>(0)
const fullscreenEventValue = ref<boolean>(false)
const isMounted = ref<boolean>(true)

const mapViewCorners = createDemoMapView({ initialCenter: CENTER, initialZoom: 13, providerLabel: 'All4Corners' })
const mapViewInteractive = createDemoMapView({ initialCenter: CENTER, initialZoom: 13, providerLabel: 'InteractiveToolbar' })
const mapViewCustom = createDemoMapView({ initialCenter: CENTER, initialZoom: 13, providerLabel: 'CustomSlotToolbar' })
const geolocation = createDemoGeolocation(() => 'success')
</script>

<template>
  <D1Page label="MapControls">
    <D1Section description="Positioned floating toolbar container anchoring built-in or slot-composed map controls to any RTL-aware corner">
      <D1Group label="1. Interactive Position, Direction & Auto-Control Flags inside D1Map">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <D1Block>
              <D1Select v-model="position" label="position" :option="['topStart', 'topEnd', 'bottomStart', 'bottomEnd'].map(value => ({ label: value, value }))"/>
              <D1Select v-model="direction" label="direction" :option="[{ label: 'vertical', value: 'vertical' }, { label: 'horizontal', value: 'horizontal' }]"/>
              <D1Checkbox v-model="showZoom" label="showZoom"/>
              <D1Checkbox v-model="showGeolocation" label="showGeolocation"/>
              <D1Checkbox v-model="showMapType" label="showMapType"/>
              <D1Checkbox v-model="showScale" label="showScale"/>
              <D1Checkbox v-model="showFitMarkers" label="showFitMarkers"/>
              <D1Checkbox v-model="showFullscreen" label="showFullscreen"/>
              <D1Checkbox v-model="isDisabled" label="disabled"/>
              <DemoValue label="fitMarkers clicks" :value="fitMarkersCount"/>
              <DemoValue label="fullscreenToggle" :value="String(fullscreenEventValue)"/>
            </D1Block>
          </D1GridItem>
          <D1GridItem base="12" md="8">
            <D1Map
              :map-view="mapViewInteractive"
              :geolocation="geolocation"
              :center="CENTER"
              :markers="[{ id: 'p1', coordinates: CENTER, title: 'Center Pin' }]"
              :show-controls="false"
              bordered
            >
              <D1MapControls
                :position="position"
                :direction="direction"
                :show-zoom="showZoom"
                :show-geolocation="showGeolocation"
                :show-map-type="showMapType"
                :show-scale="showScale"
                :show-fit-markers="showFitMarkers"
                :show-fullscreen="showFullscreen"
                :disabled="isDisabled"
                @fit-markers="fitMarkersCount += 1"
                @fullscreen-toggle="(value: boolean) => { fullscreenEventValue = value }"
              />
            </D1Map>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="2. All 4 Corners Simultaneously (topStart, topEnd, bottomStart, bottomEnd)">
        <D1Map :map-view="mapViewCorners" :geolocation="geolocation" :center="CENTER" :show-controls="false" bordered>
          <D1MapControls position="topStart" direction="horizontal" :show-zoom="false" show-map-type/>
          <D1MapControls position="topEnd" direction="vertical" show-zoom show-geolocation/>
          <D1MapControls position="bottomStart" direction="horizontal" :show-zoom="false" show-scale/>
          <D1MapControls position="bottomEnd" direction="horizontal" :show-zoom="false" show-fit-markers show-fullscreen/>
        </D1Map>
      </D1Group>

      <D1Group label="3. Custom #default Slot Composition & Dark / RTL / Lifecycle">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1Map :map-view="mapViewCustom" :center="CENTER" :show-controls="false" bordered>
              <D1MapControls position="topStart" direction="horizontal">
                <template #default="{ isFullscreen }">
                  <D1Button label="Traffic" size="xs" secondary/>
                  <D1Button :label="isFullscreen ? 'FS On' : 'FS Off'" size="xs" outline/>
                </template>
              </D1MapControls>
            </D1Map>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Block class="d1-dark">
              <D1TextLabel>Dark Mode Standalone Container</D1TextLabel>
              <DemoBox style="position: relative; height: 180px">
                <D1MapControls position="topStart" direction="horizontal" show-zoom show-fullscreen/>
                <D1MapControls position="bottomEnd" direction="horizontal" disabled show-zoom/>
              </DemoBox>
            </D1Block>
          </D1GridItem>
        </D1Grid>
        <DemoFlex>
          <D1Button :label="isMounted ? 'Unmount MapControls' : 'Mount MapControls'" size="sm" outline @click="isMounted = !isMounted"/>
        </DemoFlex>
        <DemoBox style="position: relative; height: 140px">
          <D1MapControls v-if="isMounted" position="topStart" direction="horizontal" show-zoom show-map-type show-fullscreen/>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
