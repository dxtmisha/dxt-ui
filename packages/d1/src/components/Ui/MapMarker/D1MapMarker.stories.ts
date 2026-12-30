import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1MapMarker from './D1MapMarker.vue'
import { MapMarkerWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Map from '../Map/D1Map.vue'
import { ref } from 'vue'
import type { MapCoordinates, MapMarkerOptions, MapOverlayHandle, MapViewAny } from '@dxtmisha/maps'
import type { MapMarkerExpose } from '@dxtmisha/constructor/MapMarker'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/MapMarker',
  component: D1MapMarker,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: MapMarkerWikiStorybook.getDescription()
      }
    }
  },
  argTypes: MapMarkerWikiStorybook.getWiki(),
  args: MapMarkerWikiStorybook.getValues()
} satisfies Meta<typeof D1MapMarker>

export default meta

type Story = StoryObj<typeof meta>

export const MapMarker: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MapMarker },
    setup: () => ({ args }),
    template: `
      <D1MapMarker v-bind="args" :coordinates="args.coordinates ?? { latitude: 16.0544, longitude: 108.2022 }" />
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const MapMarkerDeclarative: Story = {
  name: 'Декларативные метки внутри Map',
  render: () => ({
    components: { D1MapMarker, D1Map },
    setup() {
      const center: MapCoordinates = { latitude: 16.0544, longitude: 108.2022 }
      const registeredTitles = ref<string[]>([])
      let ready = false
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
        addMarker: async (_position: MapCoordinates, options?: MapMarkerOptions) => {
          const title = options?.title ?? options?.id ?? 'marker'
          if (!registeredTitles.value.includes(title)) {
            registeredTitles.value = [...registeredTitles.value, title]
          }
          return options?.id ?? title
        },
        getMarker: () => ({ openPopup: () => {} }),
        updateMarker: () => {},
        removeMarker: () => {},
        addPolyline: (): MapOverlayHandle => ({ id: 'polyline', remove: () => {} }),
        addPolygon: (): MapOverlayHandle => ({ id: 'polygon', remove: () => {} }),
        addCircle: (): MapOverlayHandle => ({ id: 'circle', remove: () => {} })
      } as unknown as MapViewAny
      return { center, registeredTitles, mapView }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1Map :map-view="mapView" :center="center" :zoom="13" :show-controls="false">
              <D1MapMarker
                id="marker-dragon"
                :coordinates="{ latitude: 16.0611, longitude: 108.2275 }"
                title="Dragon Bridge"
                description="Iconic landmark"
                draggable
              />
              <D1MapMarker
                id="marker-beach"
                :coordinates="{ latitude: 16.0596, longitude: 108.2456 }"
                title="My Khe Beach"
              />
            </D1Map>
          </div>
          <span class="wiki-storybook-card" data-testid="registered-markers">{{ registeredTitles.join(', ') }}</span>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await waitFor(async () => {
      await expect(canvas.getByTestId('registered-markers')).toHaveTextContent('Dragon Bridge, My Khe Beach')
    })
  }
}
export const MapMarkerTestStandaloneAndExpose: Story = {
  name: 'Тест: Безопасный автономный рендер и метод getId()',
  render: () => ({
    components: { D1MapMarker },
    setup() {
      const markerReference = ref<MapMarkerExpose>()
      const resolvedId = ref('')
      const inspectId = () => {
        resolvedId.value = markerReference.value?.getId() ?? ''
      }
      return { markerReference, resolvedId, inspectId }
    },
    template: `
        
        <div class="wiki-storybook-flex">
          <D1MapMarker
            ref="markerReference"
            id="standalone-pin"
            :coordinates="{ latitude: 21.0285, longitude: 105.8542 }"
          />
          <button type="button" class="wiki-storybook-button" data-testid="marker-id-button" @click="inspectId">
            Read getId()
          </button>
          <span class="wiki-storybook-card" data-testid="marker-id-output">{{ resolvedId }}</span>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByTestId('marker-id-button'))
    await expect(canvas.getByTestId('marker-id-output')).toHaveTextContent('standalone-pin')
  }
}
// :story-items [!] System label / Системная метка
