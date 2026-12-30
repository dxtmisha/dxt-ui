<script setup lang="ts">
import { ref } from 'vue'
import type { MapControlMapTypeExpose } from '@dxtmisha/constructor/MapControlMapType'
import type { MapCoordinates, MapType } from '@dxtmisha/maps'

import { createDemoMapView } from '../../media/maps/mapDemoFixtures'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const CENTER: MapCoordinates = { latitude: 16.0544, longitude: 108.2022 }
const activeLayer = ref<MapType>('roadmap')
const lastChangeEvent = ref<string>('—')
const switcherRef = ref<MapControlMapTypeExpose>()

const mapLayer = ref<MapType>('roadmap')
const mapView = createDemoMapView({ initialCenter: CENTER, initialZoom: 13, providerLabel: 'LayerSwitchMap' })
const isMounted = ref<boolean>(true)

const handleLayerChange = (nextLayer: MapType): void => {
  lastChangeEvent.value = `change: ${nextLayer}`
}
</script>

<template>
  <D1Page label="MapControlMapType">
    <D1Section description="Base map layer switcher (roadmap, satellite, hybrid, terrain) supporting compact menu dropdown, horizontal/vertical button modes, v-model:mapType, custom slots, and MapContext sync">
      <D1Group label="1. Presentation Modes (menu, buttons horizontal, buttons vertical) & v-model">
        <DemoFlex align="center">
          <DemoBox>
            <D1TextLabel>mode="menu"</D1TextLabel>
            <D1MapControlMapType ref="switcherRef" v-model:map-type="activeLayer" mode="menu" @change="handleLayerChange"/>
          </DemoBox>
          <DemoBox>
            <D1TextLabel>mode="buttons" (horizontal)</D1TextLabel>
            <D1MapControlMapType v-model:map-type="activeLayer" mode="buttons" direction="horizontal" @change="handleLayerChange"/>
          </DemoBox>
          <DemoBox>
            <D1TextLabel>mode="buttons" (vertical, subset)</D1TextLabel>
            <D1MapControlMapType
              v-model:map-type="activeLayer"
              mode="buttons"
              direction="vertical"
              :types="['roadmap', 'satellite']"
              @change="handleLayerChange"
            />
          </DemoBox>
        </DemoFlex>
        <DemoFlex>
          <D1Button label="Expose setMapType('hybrid')" size="sm" @click="switcherRef?.setMapType('hybrid')"/>
          <D1Button label="Expose setMapType('terrain')" size="sm" outline @click="switcherRef?.setMapType('terrain')"/>
          <D1Button label="Expose setMapType('roadmap')" size="sm" outline @click="switcherRef?.setMapType('roadmap')"/>
        </DemoFlex>
        <DemoValue label="Active mapType" :value="activeLayer"/>
        <DemoValue label="Last event" :value="lastChangeEvent"/>
      </D1Group>

      <D1Group label="2. Disabled, Custom Labels, Custom #trigger & #option Slots">
        <DemoFlex align="center">
          <DemoBox>
            <D1TextLabel>disabled (buttons)</D1TextLabel>
            <D1MapControlMapType mode="buttons" disabled/>
          </DemoBox>
          <DemoBox>
            <D1TextLabel>disabled (menu)</D1TextLabel>
            <D1MapControlMapType mode="menu" disabled/>
          </DemoBox>
          <DemoBox>
            <D1TextLabel>Localized labels (RU)</D1TextLabel>
            <D1MapControlMapType
              v-model:map-type="activeLayer"
              mode="buttons"
              text-map-roadmap="Схема"
              text-map-satellite="Спутник"
              text-map-hybrid="Гибрид"
              text-map-terrain="Рельеф"
            />
          </DemoBox>
          <DemoBox>
            <D1TextLabel>Custom #option slot</D1TextLabel>
            <D1MapControlMapType v-model:map-type="activeLayer" mode="buttons">
              <template #option="{ label, selected }">
                <strong>{{ selected ? `★ ${label}` : label }}</strong>
              </template>
            </D1MapControlMapType>
          </DemoBox>
          <DemoBox>
            <D1TextLabel>Custom #trigger slot (menu)</D1TextLabel>
            <D1MapControlMapType v-model:map-type="activeLayer" mode="menu">
              <template #trigger="{ label }">
                <span>Layer: {{ label }}</span>
              </template>
            </D1MapControlMapType>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="3. Live Visual Layer Switching inside D1Map, Dark Mode, RTL & Lifecycle">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1Map v-model:map-type="mapLayer" :map-view="mapView" :center="CENTER" :show-controls="false" bordered>
              <D1MapControls position="topStart" direction="horizontal">
                <D1MapControlMapType mode="buttons"/>
              </D1MapControls>
              <D1MapControls position="topEnd">
                <D1MapControlMapType mode="menu"/>
              </D1MapControls>
            </D1Map>
            <DemoValue label="Map layer" :value="mapLayer"/>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Block class="d1-dark">
              <D1TextLabel>Dark Mode</D1TextLabel>
              <D1MapControlMapType v-model:map-type="activeLayer" mode="buttons"/>
            </D1Block>
            <D1Block dir="rtl">
              <D1TextLabel>RTL (dir="rtl")</D1TextLabel>
              <D1MapControlMapType v-model:map-type="activeLayer" mode="buttons"/>
            </D1Block>
            <D1Button :label="isMounted ? 'Unmount' : 'Mount'" size="sm" outline @click="isMounted = !isMounted"/>
            <D1MapControlMapType v-if="isMounted" v-model:map-type="activeLayer" mode="buttons"/>
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
