<script setup lang="ts">
import { ref } from 'vue'
import type { MapErrorEvent, MapGeolocationEvent } from '@dxtmisha/constructor'
import type { MapControlGeolocationExpose } from '@dxtmisha/constructor/MapControlGeolocation'
import type { MapCoordinates } from '@dxtmisha/maps'

import {
  createDemoGeolocation,
  createDemoMapView,
  type DemoGeolocationMode
} from '../../media/maps/mapDemoFixtures'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const HANOI_CENTER: MapCoordinates = { latitude: 21.0285, longitude: 105.8542 }
const mode = ref<DemoGeolocationMode>('success')
const resolvePlace = ref<boolean>(true)
const lastEvent = ref<string>('No lookup triggered yet')
const geoRef = ref<MapControlGeolocationExpose>()

const standaloneGeolocation = createDemoGeolocation(() => mode.value, 'address-bach-dang-42')
const mapCenter = ref<MapCoordinates>({ ...HANOI_CENTER })
const mapZoom = ref<number>(11)
const mapView = createDemoMapView({ initialCenter: HANOI_CENTER, initialZoom: 11, providerLabel: 'GeoFlyToMap' })
const isMounted = ref<boolean>(true)

const handleLocate = (event: MapGeolocationEvent): void => {
  lastEvent.value = `locate: ${event.coordinates.latitude}, ${event.coordinates.longitude}${event.data ? ` (${event.data.formattedAddress})` : ''}`
}

const handleError = (event: MapErrorEvent): void => {
  lastEvent.value = `error: ${event.message}`
}
</script>

<template>
  <D1Page label="MapControlGeolocation">
    <D1Section description="Accessible geolocation trigger button supporting loading state, reverse geocoding (resolvePlace), error handling, custom icon/slot, and automatic Map camera flyTo">
      <D1Group label="1. Standalone Lookup Modes (success, coordinatesOnly, delayed, denied)">
        <DemoFlex>
          <D1Button label="success" size="sm" :primary="mode === 'success'" :outline="mode !== 'success'" @click="mode = 'success'"/>
          <D1Button label="coordinatesOnly" size="sm" :primary="mode === 'coordinatesOnly'" :outline="mode !== 'coordinatesOnly'" @click="mode = 'coordinatesOnly'"/>
          <D1Button label="delayed (650ms)" size="sm" :primary="mode === 'delayed'" :outline="mode !== 'delayed'" @click="mode = 'delayed'"/>
          <D1Button label="denied (error)" size="sm" :primary="mode === 'denied'" :outline="mode !== 'denied'" @click="mode = 'denied'"/>
          <D1Checkbox v-model="resolvePlace" label="resolvePlace"/>
        </DemoFlex>
        <DemoFlex align="center">
          <D1MapControlGeolocation
            ref="geoRef"
            :geolocation="standaloneGeolocation"
            :resolve-place="resolvePlace"
            @locate="handleLocate"
            @error="handleError"
          />
          <D1Button label="Expose locate()" size="sm" outline @click="geoRef?.locate()"/>
        </DemoFlex>
        <DemoValue label="Last result" :value="lastEvent"/>
      </D1Group>

      <D1Group label="2. States, Custom Icon & Custom #default Slot">
        <DemoFlex align="center">
          <DemoBox>
            <D1TextLabel>disabled</D1TextLabel>
            <D1MapControlGeolocation disabled/>
          </DemoBox>
          <DemoBox>
            <D1TextLabel>Custom icon='near_me'</D1TextLabel>
            <D1MapControlGeolocation :geolocation="standaloneGeolocation" icon-geolocation="near_me" @locate="handleLocate"/>
          </DemoBox>
          <DemoBox>
            <D1TextLabel>Custom #default slot</D1TextLabel>
            <D1MapControlGeolocation :geolocation="standaloneGeolocation" @locate="handleLocate">
              <template #default="{ loading }">
                <span>{{ loading ? 'Finding...' : 'Find Me' }}</span>
              </template>
            </D1MapControlGeolocation>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="3. Connected to D1Map (flyTo + zoom=15), Dark Mode & Lifecycle">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1Map v-model:center="mapCenter" v-model:zoom="mapZoom" :map-view="mapView" :geolocation="standaloneGeolocation" :show-controls="false" bordered>
              <D1MapControls position="topEnd">
                <D1MapControlGeolocation fly-to :zoom="15" resolve-place @locate="handleLocate"/>
              </D1MapControls>
            </D1Map>
            <DemoValue label="Map center / zoom" :value="`${mapCenter.latitude.toFixed(4)}, ${mapCenter.longitude.toFixed(4)} @ z=${mapZoom}`"/>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Block class="d1-dark">
              <D1TextLabel>Dark Mode</D1TextLabel>
              <D1MapControlGeolocation :geolocation="standaloneGeolocation" @locate="handleLocate"/>
            </D1Block>
            <D1Button :label="isMounted ? 'Unmount' : 'Mount'" size="sm" outline @click="isMounted = !isMounted"/>
            <D1MapControlGeolocation v-if="isMounted" :geolocation="standaloneGeolocation"/>
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
