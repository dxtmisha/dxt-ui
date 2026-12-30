<script setup lang="ts">
import { ref } from 'vue'
import type { MapMarkerEvent } from '@dxtmisha/constructor'
import type { MapMarkerExpose } from '@dxtmisha/constructor/MapMarker'
import type { MapCoordinates } from '@dxtmisha/maps'

import { createDemoMapView } from '../../media/maps/mapDemoFixtures'

import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

interface DynamicPinItem {
  id: string
  title: string
  description: string
  label: string
  color: string
  draggable: boolean
  openPopup: boolean
  coordinates: MapCoordinates
}

const CENTER: MapCoordinates = { latitude: 16.0544, longitude: 108.2022 }
const mapView = createDemoMapView({ initialCenter: CENTER, initialZoom: 13, providerLabel: 'MarkersDemoMap' })

const draggablePin = ref<MapCoordinates>({ latitude: 16.0611, longitude: 108.2275 })
const dynamicPins = ref<DynamicPinItem[]>([
  {
    id: 'pin-beach',
    title: 'My Khe Beach',
    description: 'Open popup marker',
    label: 'Beach',
    color: '#059669',
    draggable: false,
    openPopup: true,
    coordinates: { latitude: 16.0596, longitude: 108.2456 }
  },
  {
    id: 'pin-bridge',
    title: 'Han River Bridge',
    description: 'Click pin to toggle popup',
    label: 'Bridge',
    color: '#7c3aed',
    draggable: true,
    openPopup: false,
    coordinates: { latitude: 16.0719, longitude: 108.2268 }
  }
])

const markerEvents = ref<string[]>([])
const standaloneMarkerRef = ref<MapMarkerExpose>()
const standaloneId = ref<string>('—')
const showDraggablePin = ref<boolean>(true)

const logMarkerEvent = (name: string, event: MapMarkerEvent): void => {
  markerEvents.value = [
    `${name}: ${event.id} @ ${event.coordinates.latitude}, ${event.coordinates.longitude}`,
    ...markerEvents.value.slice(0, 6)
  ]
}

const addPin = (): void => {
  const index = dynamicPins.value.length + 1
  dynamicPins.value = [
    ...dynamicPins.value,
    {
      id: `pin-custom-${index}`,
      title: `Custom Pin ${index}`,
      description: 'Added dynamically via v-for',
      label: `C${index}`,
      color: '#ea580c',
      draggable: true,
      openPopup: false,
      coordinates: {
        latitude: Number((16.046 + index * 0.004).toFixed(4)),
        longitude: Number((108.198 + index * 0.006).toFixed(4))
      }
    }
  ]
}

const removePin = (): void => {
  if (dynamicPins.value.length > 0) {
    dynamicPins.value = dynamicPins.value.slice(0, -1)
  }
}
</script>

<template>
  <D1Page label="MapMarker">
    <D1Section description="Declarative renderless map marker registering into parent D1Map with reactive coordinates, v-model:coordinates drag sync, popups, dynamic v-for lifecycle, and click/dragEnd events">
      <D1Group label="1. Interactive Declarative Markers & v-model:coordinates Drag Sync">
        <D1Grid>
          <D1GridItem base="12" md="8">
            <D1Map :map-view="mapView" :center="CENTER" :zoom="13" show-zoom show-fit-markers bordered>
              <D1MapMarker
                v-if="showDraggablePin"
                id="pin-draggable-main"
                v-model:coordinates="draggablePin"
                title="Draggable Pin"
                description="Click Drag button on marker to move"
                label="Main Drag"
                color="#2563eb"
                draggable
                @click="(event: MapMarkerEvent) => logMarkerEvent('click', event)"
                @drag-end="(event: MapMarkerEvent) => logMarkerEvent('dragEnd', event)"
              />
              <D1MapMarker
                v-for="pin in dynamicPins"
                :id="pin.id"
                :key="pin.id"
                v-model:coordinates="pin.coordinates"
                :title="pin.title"
                :description="pin.description"
                :label="pin.label"
                :color="pin.color"
                :draggable="pin.draggable"
                :open-popup="pin.openPopup"
                @click="(event: MapMarkerEvent) => logMarkerEvent('click', event)"
                @drag-end="(event: MapMarkerEvent) => logMarkerEvent('dragEnd', event)"
              />
            </D1Map>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1Block>
              <DemoFlex>
                <D1Button label="+ Add Dynamic Pin" size="sm" @click="addPin"/>
                <D1Button label="- Remove Pin" size="sm" outline @click="removePin"/>
                <D1Button :label="showDraggablePin ? 'Unmount Main Pin' : 'Mount Main Pin'" size="sm" outline @click="showDraggablePin = !showDraggablePin"/>
                <D1Button label="Move Main Pin via Prop" size="sm" outline @click="draggablePin = { latitude: 16.0544, longitude: 108.2022 }"/>
              </DemoFlex>
              <DemoValue label="Main pin v-model:coordinates" :value="`${draggablePin.latitude}, ${draggablePin.longitude}`"/>
              <DemoValue label="Total v-for pins" :value="dynamicPins.length"/>
              <DemoValue v-if="markerEvents.length" label="Marker events" :value="markerEvents.join(' | ')"/>
            </D1Block>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="2. Standalone Renderless Safety & Expose getId()">
        <D1MapMarker ref="standaloneMarkerRef" id="standalone-marker-id" :coordinates="CENTER"/>
        <DemoFlex>
          <D1Button label="Read getId()" size="sm" outline @click="standaloneId = standaloneMarkerRef?.getId() ?? ''"/>
        </DemoFlex>
        <DemoValue label="Exposed getId()" :value="standaloneId"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
