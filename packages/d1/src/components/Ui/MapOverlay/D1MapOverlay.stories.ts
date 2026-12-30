import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1MapOverlay from './D1MapOverlay.vue'
import { MapOverlayWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Map from '../Map/D1Map.vue'
import { ref } from 'vue'
import type { MapCoordinates, MapOverlayHandle, MapViewAny } from '@dxtmisha/maps'
import type { MapOverlayExpose } from '@dxtmisha/constructor/MapOverlay'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/MapOverlay',
  component: D1MapOverlay,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: MapOverlayWikiStorybook.getDescription()
      }
    }
  },
  argTypes: MapOverlayWikiStorybook.getWiki(),
  args: MapOverlayWikiStorybook.getValues()
} satisfies Meta<typeof D1MapOverlay>

export default meta

type Story = StoryObj<typeof meta>

export const MapOverlay: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MapOverlay },
    setup: () => ({ args }),
    template: `
      <D1MapOverlay v-bind="args" />
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const MapOverlayGeometryTypes: Story = {
  name: 'Полилинии, многоугольники и окружности',
  render: () => ({
    components: { D1MapOverlay, D1Map },
    setup() {
      const center: MapCoordinates = { latitude: 16.0544, longitude: 108.2022 }
      const routePoints: MapCoordinates[] = [
        { latitude: 16.0544, longitude: 108.2022 },
        { latitude: 16.0611, longitude: 108.2275 }
      ]
      const zonePoints: MapCoordinates[] = [
        { latitude: 16.0500, longitude: 108.2000 },
        { latitude: 16.0650, longitude: 108.2100 },
        { latitude: 16.0550, longitude: 108.2300 }
      ]
      const registeredKinds = ref<string[]>([])
      let ready = false
      const trackKind = (kind: string) => {
        if (!registeredKinds.value.includes(kind)) {
          registeredKinds.value = [...registeredKinds.value, kind]
        }
      }
      const mapView = {
        getElement: () => undefined,
        setElement: async () => {},
        isReady: () => ready,
        render: async () => { ready = true },
        destroy: () => { ready = false },
        resize: () => {},
        getCenter: () => center,
        setCenter: () => {},
        getZoomNumber: () => 13,
        setZoom: () => {},
        zoomIn: () => {},
        zoomOut: () => {},
        getMapType: () => 'roadmap',
        setMapType: () => {},
        getBounds: () => undefined,
        flyTo: () => {},
        panTo: () => {},
        fitBounds: () => {},
        fitMarkers: () => {},
        onClick: () => () => {},
        onMoveEnd: () => () => {},
        onZoomChange: () => () => {},
        addMarker: async () => 'marker',
        getMarker: () => undefined,
        updateMarker: () => {},
        removeMarker: () => {},
        addPolyline: (): MapOverlayHandle => {
          trackKind('polyline')
          return { id: 'polyline', remove: () => {} }
        },
        addPolygon: (): MapOverlayHandle => {
          trackKind('polygon')
          return { id: 'polygon', remove: () => {} }
        },
        addCircle: (): MapOverlayHandle => {
          trackKind('circle')
          return { id: 'circle', remove: () => {} }
        }
      } as unknown as MapViewAny
      return { center, routePoints, zonePoints, registeredKinds, mapView }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1Map :map-view="mapView" :center="center" :zoom="13" :show-controls="false">
              <D1MapOverlay id="route-1" type="polyline" :points="routePoints" dashed />
              <D1MapOverlay id="zone-1" type="polygon" :points="zonePoints" :fill-opacity="0.2" />
              <D1MapOverlay id="radius-1" type="circle" :center="center" :radius="1200" :fill-opacity="0.15" />
            </D1Map>
          </div>
          <span class="wiki-storybook-card" data-testid="registered-overlays">{{ registeredKinds.join(', ') }}</span>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await waitFor(async () => {
      await expect(canvas.getByTestId('registered-overlays')).toHaveTextContent('polyline, polygon, circle')
    })
  }
}
export const MapOverlayTestStandaloneAndExpose: Story = {
  name: 'Тест: Безопасный автономный рендер и метод getId()',
  render: () => ({
    components: { D1MapOverlay },
    setup() {
      const overlayReference = ref<MapOverlayExpose>()
      const resolvedId = ref('')
      const inspectId = () => {
        resolvedId.value = overlayReference.value?.getId() ?? ''
      }
      return { overlayReference, resolvedId, inspectId }
    },
    template: `
        
        <div class="wiki-storybook-flex">
          <D1MapOverlay
            ref="overlayReference"
            id="standalone-circle"
            type="circle"
            :center="{ latitude: 16.0544, longitude: 108.2022 }"
            :radius="500"
          />
          <button type="button" class="wiki-storybook-button" data-testid="overlay-id-button" @click="inspectId">
            Read getId()
          </button>
          <span class="wiki-storybook-card" data-testid="overlay-id-output">{{ resolvedId }}</span>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByTestId('overlay-id-button'))
    await expect(canvas.getByTestId('overlay-id-output')).toHaveTextContent('standalone-circle')
  }
}
// :story-items [!] System label / Системная метка
