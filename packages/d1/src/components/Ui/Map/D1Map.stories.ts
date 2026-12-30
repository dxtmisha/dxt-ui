import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Map from './D1Map.vue'
import { MapWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1MapControls from '../MapControls/D1MapControls.vue'
import D1MapControlZoom from '../MapControlZoom/D1MapControlZoom.vue'
import D1MapControlMapType from '../MapControlMapType/D1MapControlMapType.vue'
import D1MapControlScale from '../MapControlScale/D1MapControlScale.vue'
import D1MapMarker from '../MapMarker/D1MapMarker.vue'
import D1MapOverlay from '../MapOverlay/D1MapOverlay.vue'
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import type { MapCoordinates, MapMarkerOptions, MapOverlayHandle, MapType, MapViewAny } from '@dxtmisha/maps'
import type { MapExpose } from '@dxtmisha/constructor/Map'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Map',
  component: D1Map,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: MapWikiStorybook.getDescription()
      }
    }
  },
  argTypes: MapWikiStorybook.getWiki(),
  args: MapWikiStorybook.getValues()
} satisfies Meta<typeof D1Map>

export default meta

type Story = StoryObj<typeof meta>

export const Map: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Map },
    setup: () => ({ args }),
    template: `
      <D1Map v-bind="args" :center="args.center ?? { latitude: 16.0544, longitude: 108.2022 }" />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-map')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'region')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const MapDeclarativeControls: Story = {
  name: 'Декларативные контролы и слои',
  render: () => ({
    components: { D1Map },
    setup() {
      const createMockMapView = (initialCenter: MapCoordinates, initialZoom: number): MapViewAny => {
        let hostElement: HTMLElement | undefined
        let ready = false
        let currentCenter: MapCoordinates = { ...initialCenter }
        let currentZoom = initialZoom
        let currentMapType: MapType = 'roadmap'
        const markerStore = new globalThis.Map<string, { position: MapCoordinates, title?: string }>()
        const overlayStore = new globalThis.Map<string, string>()

        const paint = () => {
          if (!hostElement) {
            return
          }
          hostElement.textContent = 'MapView | ' + currentMapType + ' | z=' + currentZoom + ' | markers=' + markerStore.size + ' | overlays=' + overlayStore.size
        }

        const view = {
          getElement: () => hostElement,
          setElement: async (element: HTMLElement) => {
            hostElement = element
            paint()
          },
          isReady: () => ready,
          render: async () => {
            ready = true
            paint()
          },
          destroy: () => {
            ready = false
          },
          resize: () => {},
          getCenter: () => currentCenter,
          setCenter: (nextCenter: MapCoordinates) => {
            currentCenter = { ...nextCenter }
            paint()
          },
          getZoomNumber: () => currentZoom,
          setZoom: (nextZoom: number) => {
            currentZoom = Number(nextZoom)
            paint()
          },
          zoomIn: (step = 1) => {
            currentZoom += step
            paint()
          },
          zoomOut: (step = 1) => {
            currentZoom -= step
            paint()
          },
          getMapType: () => currentMapType,
          setMapType: (nextMapType: MapType) => {
            currentMapType = nextMapType
            paint()
          },
          getBounds: () => undefined,
          flyTo: (nextCenter: MapCoordinates, nextZoom?: number) => {
            currentCenter = { ...nextCenter }
            if (nextZoom !== undefined) {
              currentZoom = Number(nextZoom)
            }
            paint()
          },
          panTo: (nextCenter: MapCoordinates) => {
            currentCenter = { ...nextCenter }
            paint()
          },
          fitBounds: () => {},
          fitMarkers: () => {},
          onClick: () => () => {},
          onMoveEnd: () => () => {},
          onZoomChange: () => () => {},
          addMarker: async (position: MapCoordinates, options?: MapMarkerOptions) => {
            const identifier = options?.id ?? 'marker-' + (markerStore.size + 1)
            markerStore.set(identifier, { position, title: options?.title })
            paint()
            return identifier
          },
          getMarker: (identifier: string) => markerStore.has(identifier) ? { openPopup: () => {} } : undefined,
          updateMarker: (identifier: string, update: { position?: MapCoordinates }) => {
            const existing = markerStore.get(identifier)
            if (existing && update.position) {
              existing.position = update.position
            }
          },
          removeMarker: (identifier: string) => {
            markerStore.delete(identifier)
            paint()
          },
          addPolyline: (_points: readonly MapCoordinates[], options?: { id?: string }): MapOverlayHandle => {
            const identifier = options?.id ?? 'polyline-' + (overlayStore.size + 1)
            overlayStore.set(identifier, 'polyline')
            paint()
            return {
              id: identifier,
              remove: () => {
                overlayStore.delete(identifier)
                paint()
              }
            }
          },
          addPolygon: (_points: readonly MapCoordinates[], options?: { id?: string }): MapOverlayHandle => {
            const identifier = options?.id ?? 'polygon-' + (overlayStore.size + 1)
            overlayStore.set(identifier, 'polygon')
            paint()
            return {
              id: identifier,
              remove: () => {
                overlayStore.delete(identifier)
                paint()
              }
            }
          },
          addCircle: (_center: MapCoordinates, _radius: number, options?: { id?: string }): MapOverlayHandle => {
            const identifier = options?.id ?? 'circle-' + (overlayStore.size + 1)
            overlayStore.set(identifier, 'circle')
            paint()
            return {
              id: identifier,
              remove: () => {
                overlayStore.delete(identifier)
                paint()
              }
            }
          }
        }
        return view as unknown as MapViewAny
      }
      const center: MapCoordinates = { latitude: 16.0544, longitude: 108.2022 }
      const mapView = createMockMapView(center, 13)
      const markers = [
        { id: 'danang-bridge', coordinates: { latitude: 16.0611, longitude: 108.2275 }, title: 'Dragon Bridge' },
        { id: 'my-khe', coordinates: { latitude: 16.0596, longitude: 108.2456 }, title: 'My Khe Beach' }
      ]
      const circles = [
        { id: 'service-zone', center, radius: 1500 }
      ]
      return { center, mapView, markers, circles }
    },
    template: `
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen">
          <D1Map
            :map-view="mapView"
            :center="center"
            :zoom="13"
            show-controls
            show-zoom
            show-geolocation
            show-map-type
            show-scale
            show-fullscreen
            show-fit-markers
            :markers="markers"
            :circles="circles"
            data-testid="map-declarative"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByTestId('map-declarative')
    await expect(root).toHaveAttribute('role', 'region')
    await waitFor(async () => {
      await expect(root.querySelector('.d1-map__controls')).toBeInTheDocument()
      await expect(root.querySelector('.d1-map__canvas')).toHaveTextContent('markers=2')
      await expect(root.querySelector('.d1-map__canvas')).toHaveTextContent('overlays=1')
    })
  }
}
export const MapModularComposition: Story = {
  name: 'Модульная композиция в слотах',
  render: () => ({
    components: { D1Map, D1MapControls, D1MapControlZoom, D1MapControlMapType, D1MapControlScale, D1MapMarker, D1MapOverlay },
    setup() {
      const center: MapCoordinates = { latitude: 10.7769, longitude: 106.7009 }
      const zoom = ref(12)
      const mapType = ref<MapType>('roadmap')
      let ready = false
      let hostElement: HTMLElement | undefined
      const markerIds = new Set<string>()
      const overlayIds = new Set<string>()
      const paint = () => {
        if (hostElement) {
          hostElement.textContent = 'Composed Map | ' + mapType.value + ' | z=' + zoom.value + ' | markers=' + markerIds.size + ' | overlays=' + overlayIds.size
        }
      }
      const mapView = {
        getElement: () => hostElement,
        setElement: async (element: HTMLElement) => {
          hostElement = element
          paint()
        },
        isReady: () => ready,
        render: async () => {
          ready = true
          paint()
        },
        destroy: () => {
          ready = false
        },
        resize: () => {},
        getCenter: () => center,
        setCenter: () => {},
        getZoomNumber: () => zoom.value,
        setZoom: (nextZoom: number) => {
          zoom.value = Number(nextZoom)
          paint()
        },
        zoomIn: (step = 1) => {
          zoom.value += step
          paint()
        },
        zoomOut: (step = 1) => {
          zoom.value -= step
          paint()
        },
        getMapType: () => mapType.value,
        setMapType: (nextMapType: MapType) => {
          mapType.value = nextMapType
          paint()
        },
        getBounds: () => undefined,
        flyTo: () => {},
        panTo: () => {},
        fitBounds: () => {},
        fitMarkers: () => {},
        onClick: () => () => {},
        onMoveEnd: () => () => {},
        onZoomChange: () => () => {},
        addMarker: async (_position: MapCoordinates, options?: MapMarkerOptions) => {
          const identifier = options?.id ?? 'slot-marker'
          markerIds.add(identifier)
          paint()
          return identifier
        },
        getMarker: (identifier: string) => markerIds.has(identifier) ? { openPopup: () => {} } : undefined,
        updateMarker: () => {},
        removeMarker: (identifier: string) => {
          markerIds.delete(identifier)
          paint()
        },
        addPolyline: (_points: readonly MapCoordinates[], options?: { id?: string }): MapOverlayHandle => {
          const identifier = options?.id ?? 'slot-line'
          overlayIds.add(identifier)
          paint()
          return {
            id: identifier,
            remove: () => {
              overlayIds.delete(identifier)
              paint()
            }
          }
        },
        addPolygon: (): MapOverlayHandle => ({ id: 'polygon', remove: () => {} }),
        addCircle: (): MapOverlayHandle => ({ id: 'circle', remove: () => {} })
      } as unknown as MapViewAny
      const routePoints: MapCoordinates[] = [
        { latitude: 10.7769, longitude: 106.7009 },
        { latitude: 10.7825, longitude: 106.7052 }
      ]
      return { center, zoom, mapType, mapView, routePoints }
    },
    template: `
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen">
          <D1Map
            v-model:zoom="zoom"
            v-model:map-type="mapType"
            :map-view="mapView"
            :center="center"
            :show-controls="false"
            data-testid="map-modular"
          >
            <D1MapMarker id="saigon-hq" :coordinates="center" title="Saigon HQ" />
            <D1MapOverlay id="saigon-route" type="polyline" :points="routePoints" />
            <D1MapControls position="topEnd" direction="vertical">
              <D1MapControlZoom show-level />
              <D1MapControlMapType mode="buttons" :types="['roadmap', 'satellite']" />
            </D1MapControls>
            <D1MapControls position="bottomStart">
              <D1MapControlScale unit="metric" />
            </D1MapControls>
          </D1Map>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByTestId('map-modular')
    await waitFor(async () => {
      await expect(root.querySelector('.d1-map__canvas')).toHaveTextContent('markers=1')
      await expect(root.querySelector('.d1-map__canvas')).toHaveTextContent('overlays=1')
    })
  }
}
export const MapAspectRatio: Story = {
  name: 'Соотношения сторон',
  render: () => ({
    components: { D1Map },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">wide (16 / 9)</div>
            <D1Map aspect-ratio="wide" data-testid="map-aspect-wide" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">standard (4 / 3)</div>
            <D1Map aspect-ratio="standard" data-testid="map-aspect-standard" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">square (1 / 1)</div>
            <D1Map aspect-ratio="square" data-testid="map-aspect-square" />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('map-aspect-wide')).toHaveClass('d1-map--aspectRatio--wide')
    await expect(canvas.getByTestId('map-aspect-standard')).toHaveClass('d1-map--aspectRatio--standard')
    await expect(canvas.getByTestId('map-aspect-square')).toHaveClass('d1-map--aspectRatio--square')
  }
}
export const MapSlots: Story = {
  name: 'Угловые слоты, оверлей и состояния',
  render: () => ({
    components: { D1Map },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1Map :show-controls="false" data-testid="map-slots-empty">
              <template #topStart>
                <span class="wiki-storybook-card">TopStart Slot</span>
              </template>
              <template #overlay>
                <span class="wiki-storybook-card">Overlay Slot</span>
              </template>
              <template #empty>
                <span class="wiki-storybook-card">Custom Empty Slot</span>
              </template>
            </D1Map>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByTestId('map-slots-empty')
    await expect(root.querySelector('.d1-map__controlsTopStart')).toHaveTextContent('TopStart Slot')
    await expect(root.querySelector('.d1-map__overlay')).toHaveTextContent('Overlay Slot')
    await expect(root.querySelector('.d1-map__empty')).toHaveTextContent('Custom Empty Slot')
  }
}
export const MapExposeApi: Story = {
  name: 'Экспортируемый императивный API',
  render: () => ({
    components: { D1Map },
    setup() {
      const mapReference = ref<MapExpose>()
      const zoomSnapshot = ref('12')
      const layerSnapshot = ref('roadmap')
      const center: MapCoordinates = { latitude: 21.0285, longitude: 105.8542 }
      let ready = false
      let currentZoom = 12
      let currentMapType: MapType = 'roadmap'
      const mapView = {
        getElement: () => undefined,
        setElement: async () => {},
        isReady: () => ready,
        render: async () => { ready = true },
        destroy: () => { ready = false },
        resize: () => {},
        getCenter: () => center,
        setCenter: () => {},
        getZoomNumber: () => currentZoom,
        setZoom: (nextZoom: number) => { currentZoom = Number(nextZoom) },
        zoomIn: (step = 1) => { currentZoom += step },
        zoomOut: (step = 1) => { currentZoom -= step },
        getMapType: () => currentMapType,
        setMapType: (nextMapType: MapType) => { currentMapType = nextMapType },
        getBounds: () => undefined,
        flyTo: () => {},
        panTo: () => {},
        fitBounds: () => {},
        fitMarkers: () => {},
        onClick: () => () => {},
        onMoveEnd: () => () => {},
        onZoomChange: () => () => {},
        addMarker: async () => 'marker-1',
        getMarker: () => undefined,
        updateMarker: () => {},
        removeMarker: () => {},
        addPolyline: (): MapOverlayHandle => ({ id: 'polyline', remove: () => {} }),
        addPolygon: (): MapOverlayHandle => ({ id: 'polygon', remove: () => {} }),
        addCircle: (): MapOverlayHandle => ({ id: 'circle', remove: () => {} })
      } as unknown as MapViewAny
      const triggerZoomIn = () => {
        mapReference.value?.zoomIn(2)
        zoomSnapshot.value = String(mapReference.value?.zoom ?? '')
      }
      const switchSatellite = () => {
        mapReference.value?.setMapType('satellite')
        layerSnapshot.value = String(mapReference.value?.mapType ?? '')
      }
      return { mapReference, zoomSnapshot, layerSnapshot, center, mapView, triggerZoomIn, switchSatellite }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1Map
              ref="mapReference"
              :map-view="mapView"
              :center="center"
              :zoom="12"
              data-testid="map-expose"
            />
          </div>
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="button-expose-zoom" @click="triggerZoomIn">
              zoomIn(2)
            </button>
            <button type="button" class="wiki-storybook-button" data-testid="button-expose-layer" @click="switchSatellite">
              setMapType("satellite")
            </button>
            <span class="wiki-storybook-card" data-testid="expose-zoom">{{ zoomSnapshot }}</span>
            <span class="wiki-storybook-card" data-testid="expose-layer">{{ layerSnapshot }}</span>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await step('Invoke exposed zoomIn and setMapType', async () => {
      await userEvent.click(canvas.getByTestId('button-expose-zoom'))
      await userEvent.click(canvas.getByTestId('button-expose-layer'))
    })
    await expect(canvas.getByTestId('expose-zoom')).toHaveTextContent('14')
    await expect(canvas.getByTestId('expose-layer')).toHaveTextContent('satellite')
  }
}
export const MapTestStatesAndModes: Story = {
  name: 'Тест: Пустое, ошибка, загрузка, отключённое, нативный режим и скелетон',
  render: () => ({
    components: { D1Map, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">empty</div>
            <D1Map data-testid="map-state-empty" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">error</div>
            <D1Map error error-message="Map provider failed" data-testid="map-state-error" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">loading</div>
            <D1Map loading data-testid="map-state-loading" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1Map disabled data-testid="map-state-disabled" />
          </div>
          <D1Skeleton :active="true">
            <div class="wiki-storybook-item wiki-storybook-item--squared--md">
              <div class="wiki-storybook-item__label">isSkeleton</div>
              <D1Map is-skeleton data-testid="map-state-skeleton" />
            </div>
          </D1Skeleton>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('map-state-empty').querySelector('.d1-map__empty')).toBeInTheDocument()
    await expect(canvas.getByTestId('map-state-error').querySelector('.d1-map__error')).toHaveTextContent('Map provider failed')
    await expect(canvas.getByTestId('map-state-loading').querySelector('.d1-map__loading')).toBeInTheDocument()
    await expect(canvas.getByTestId('map-state-disabled')).toHaveClass('d1-map--disabled')
    await expect(canvas.getByTestId('map-state-disabled')).toHaveAttribute('aria-disabled', 'true')
    await expect(canvas.getByTestId('map-state-skeleton')).toHaveClass('d1-map--skeleton')
  }
}
// :story-items [!] System label / Системная метка
