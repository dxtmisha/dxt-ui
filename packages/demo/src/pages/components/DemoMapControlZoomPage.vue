<script setup lang="ts">
import { ref } from 'vue'
import type { MapControlZoomExpose } from '@dxtmisha/constructor/MapControlZoom'
import type { MapCoordinates } from '@dxtmisha/maps'

import { createDemoMapView } from '../../media/maps/mapDemoFixtures'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const CENTER: MapCoordinates = { latitude: 16.0544, longitude: 108.2022 }
const standaloneZoom = ref<number>(12)
const stepZoom = ref<number>(10)
const zoomRef = ref<MapControlZoomExpose>()
const mapZoom = ref<number>(13)
const mapView = createDemoMapView({ initialCenter: CENTER, initialZoom: 13, providerLabel: 'ZoomContextMap' })
const isMounted = ref<boolean>(true)
</script>

<template>
  <D1Page label="MapControlZoom">
    <D1Section description="Accessible zoom-in and zoom-out control group with min/max clamping, numeric zoom readout, vertical/horizontal orientations, custom slots, and MapContext sync">
      <D1Group label="1. Standalone Vertical & Horizontal Controls + Step & Level">
        <DemoFlex align="center">
          <DemoBox>
            <D1TextLabel>vertical + showLevel</D1TextLabel>
            <D1MapControlZoom
              ref="zoomRef"
              :zoom="standaloneZoom"
              :min-zoom="2"
              :max-zoom="18"
              show-level
              direction="vertical"
              @zoom-in="(value: number) => { standaloneZoom = value }"
              @zoom-out="(value: number) => { standaloneZoom = value }"
            />
          </DemoBox>
          <DemoBox>
            <D1TextLabel>horizontal + showLevel</D1TextLabel>
            <D1MapControlZoom
              :zoom="standaloneZoom"
              :min-zoom="2"
              :max-zoom="18"
              show-level
              direction="horizontal"
              @zoom-in="(value: number) => { standaloneZoom = value }"
              @zoom-out="(value: number) => { standaloneZoom = value }"
            />
          </DemoBox>
          <DemoBox>
            <D1TextLabel>step=2</D1TextLabel>
            <D1MapControlZoom
              :zoom="stepZoom"
              :min-zoom="0"
              :max-zoom="20"
              :step="2"
              show-level
              direction="horizontal"
              @zoom-in="(value: number) => { stepZoom = value }"
              @zoom-out="(value: number) => { stepZoom = value }"
            />
          </DemoBox>
        </DemoFlex>
        <DemoFlex>
          <D1Button label="Expose zoomIn()" size="sm" @click="zoomRef?.zoomIn()"/>
          <D1Button label="Expose zoomOut()" size="sm" outline @click="zoomRef?.zoomOut()"/>
          <D1Button label="Set min (2)" size="sm" outline @click="standaloneZoom = 2"/>
          <D1Button label="Set max (18)" size="sm" outline @click="standaloneZoom = 18"/>
        </DemoFlex>
        <DemoValue label="Standalone zoom" :value="standaloneZoom"/>
        <DemoValue label="Step=2 zoom" :value="stepZoom"/>
      </D1Group>

      <D1Group label="2. Boundary Clamping (minZoom, maxZoom), Disabled, Custom Icons & Slots">
        <DemoFlex align="center">
          <DemoBox>
            <D1TextLabel>At maxZoom (zoomIn disabled)</D1TextLabel>
            <D1MapControlZoom :zoom="20" :min-zoom="0" :max-zoom="20" show-level/>
          </DemoBox>
          <DemoBox>
            <D1TextLabel>At minZoom (zoomOut disabled)</D1TextLabel>
            <D1MapControlZoom :zoom="0" :min-zoom="0" :max-zoom="20" show-level/>
          </DemoBox>
          <DemoBox>
            <D1TextLabel>disabled</D1TextLabel>
            <D1MapControlZoom :zoom="12" show-level disabled/>
          </DemoBox>
          <DemoBox>
            <D1TextLabel>Custom Icons</D1TextLabel>
            <D1MapControlZoom :zoom="12" icon-zoom-in="zoom_in" icon-zoom-out="zoom_out" direction="horizontal"/>
          </DemoBox>
          <DemoBox>
            <D1TextLabel>Custom #zoomIn / #level / #zoomOut Slots</D1TextLabel>
            <D1MapControlZoom
              :zoom="standaloneZoom"
              :min-zoom="2"
              :max-zoom="18"
              show-level
              direction="horizontal"
              @zoom-in="(value: number) => { standaloneZoom = value }"
              @zoom-out="(value: number) => { standaloneZoom = value }"
            >
              <template #zoomIn><span>+1</span></template>
              <template #level="{ zoom }"><strong>Z{{ zoom }}</strong></template>
              <template #zoomOut><span>-1</span></template>
            </D1MapControlZoom>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="3. Context Sync inside D1Map, Dark Mode, RTL & Lifecycle">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1Map v-model:zoom="mapZoom" :map-view="mapView" :center="CENTER" :show-controls="false" bordered>
              <D1MapControls position="topEnd" direction="vertical">
                <D1MapControlZoom show-level/>
              </D1MapControls>
            </D1Map>
            <DemoValue label="Synced Map zoom" :value="mapZoom"/>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Block class="d1-dark">
              <D1TextLabel>Dark Mode</D1TextLabel>
              <D1MapControlZoom :zoom="14" show-level direction="horizontal"/>
            </D1Block>
            <D1Block dir="rtl">
              <D1TextLabel>RTL (dir="rtl")</D1TextLabel>
              <D1MapControlZoom :zoom="14" show-level direction="horizontal"/>
            </D1Block>
            <D1Button :label="isMounted ? 'Unmount' : 'Mount'" size="sm" outline @click="isMounted = !isMounted"/>
            <D1MapControlZoom v-if="isMounted" :zoom="12" show-level direction="horizontal"/>
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
