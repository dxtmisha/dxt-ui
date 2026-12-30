<script setup lang="ts">
import { ref } from 'vue'
import type { MapOverlayExpose } from '@dxtmisha/constructor/MapOverlay'
import type { MapCoordinates } from '@dxtmisha/maps'

import { createDemoMapView } from '../../media/maps/mapDemoFixtures'

import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const CENTER: MapCoordinates = { latitude: 16.0544, longitude: 108.2022 }
const mapView = createDemoMapView({ initialCenter: CENTER, initialZoom: 13, providerLabel: 'OverlaysDemoMap' })

const showPolyline = ref<boolean>(true)
const showPolygon = ref<boolean>(true)
const showCircle = ref<boolean>(true)
const isDashed = ref<boolean>(true)
const circleRadius = ref<number>(1500)
const fillOpacity = ref<number>(0.22)
const strokeWeight = ref<number>(3)

const routePoints: MapCoordinates[] = [
  { latitude: 16.0460, longitude: 108.1920 },
  { latitude: 16.0544, longitude: 108.2022 },
  { latitude: 16.0611, longitude: 108.2275 },
  { latitude: 16.0680, longitude: 108.2420 }
]

const zonePoints: MapCoordinates[] = [
  { latitude: 16.0420, longitude: 108.2080 },
  { latitude: 16.0620, longitude: 108.2120 },
  { latitude: 16.0560, longitude: 108.2360 },
  { latitude: 16.0400, longitude: 108.2280 }
]

const standaloneOverlayRef = ref<MapOverlayExpose>()
const standaloneId = ref<string>('—')
</script>

<template>
  <D1Page label="MapOverlay">
    <D1Section description="Declarative renderless geometric layers supporting polyline routes, filled polygons, and geographic radius circles inside D1Map">
      <D1Group label="1. Interactive Polyline, Polygon & Circle Overlays inside D1Map">
        <D1Grid>
          <D1GridItem base="12" md="8">
            <D1Map :map-view="mapView" :center="CENTER" :zoom="13" show-zoom show-scale bordered>
              <D1MapOverlay
                v-if="showPolyline"
                id="demo-polyline"
                type="polyline"
                :points="routePoints"
                color="#2563eb"
                :weight="strokeWeight"
                :dashed="isDashed"
              />
              <D1MapOverlay
                v-if="showPolygon"
                id="demo-polygon"
                type="polygon"
                :points="zonePoints"
                stroke-color="#16a34a"
                :stroke-weight="2"
                fill-color="#22c55e"
                :fill-opacity="fillOpacity"
              />
              <D1MapOverlay
                v-if="showCircle"
                id="demo-circle"
                type="circle"
                :center="CENTER"
                :radius="circleRadius"
                stroke-color="#7c3aed"
                :stroke-weight="2"
                fill-color="#8b5cf6"
                :fill-opacity="fillOpacity"
              />
            </D1Map>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1Block>
              <D1Checkbox v-model="showPolyline" label="Show Polyline"/>
              <D1Checkbox v-model="isDashed" label="Polyline dashed"/>
              <D1Checkbox v-model="showPolygon" label="Show Polygon"/>
              <D1Checkbox v-model="showCircle" label="Show Circle"/>
              <D1SliderField v-model="circleRadius" label="Circle radius (m)" :min="300" :max="4000" :step="100"/>
              <D1SliderField v-model="strokeWeight" label="Line weight (px)" :min="1" :max="8" :step="1"/>
              <D1SliderField v-model="fillOpacity" label="Fill opacity" :min="0.05" :max="0.7" :step="0.05"/>
              <DemoValue label="Active layers" :value="[showPolyline && 'polyline', showPolygon && 'polygon', showCircle && 'circle'].filter(Boolean).join(', ') || 'none'"/>
            </D1Block>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="2. Standalone Renderless Safety & Expose getId()">
        <D1MapOverlay ref="standaloneOverlayRef" id="standalone-overlay-id" type="circle" :center="CENTER" :radius="800"/>
        <DemoFlex>
          <D1Button label="Read getId()" size="sm" outline @click="standaloneId = standaloneOverlayRef?.getId() ?? ''"/>
        </DemoFlex>
        <DemoValue label="Exposed getId()" :value="standaloneId"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
