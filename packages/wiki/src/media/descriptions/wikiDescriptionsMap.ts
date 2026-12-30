import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Map component properties and stories.
 *
 * Описания свойств и историй компонента Map.
 */
export const wikiDescriptionsMap: StorybookComponentsDescriptionItem = {
  name: 'Map',
  description: {
    en: 'Modular interactive map orchestrator with multi-provider support, custom or native controls, declarative markers and overlays, two-way viewport sync, and full ARIA accessibility',
    ru: 'Модульный оркестратор интерактивных карт с поддержкой множества провайдеров, пользовательскими и нативными контролами, декларативными метками и слоями, двусторонней синхронизацией камеры и полной доступностью ARIA'
  },
  possibilities: {
    en: [
      'connects to any provider configured in `@dxtmisha/maps` via `useMapView()` or an explicit `mapView` prop',
      'shares reactive `MapContext` via Vue `provide`/`inject` for modular `MapControls`, `MapControlZoom`, `MapControlGeolocation`, `MapControlMapType`, `MapControlScale`, `MapMarker`, and `MapOverlay`',
      'zero-boilerplate declarative mode (`showControls`, `showZoom`, `showGeolocation`, `showMapType`, `showScale`, `showFullscreen`, `showFitMarkers`, `markers`, `polylines`, `polygons`, `circles`)',
      'two-way `v-model:center`, `v-model:zoom`, `v-model:mapType`, four corner slots, plus `loading`, `error`, `empty`, and `isSkeleton` states'
    ],
    ru: [
      'подключается к любому провайдеру из `@dxtmisha/maps` через `useMapView()` или явный prop `mapView`',
      'предоставляет реактивный `MapContext` через Vue `provide`/`inject` для модульных `MapControls`, `MapControlZoom`, `MapControlGeolocation`, `MapControlMapType`, `MapControlScale`, `MapMarker` и `MapOverlay`',
      'декларативный режим без лишней разметки (`showControls`, `showZoom`, `showGeolocation`, `showMapType`, `showScale`, `showFullscreen`, `showFitMarkers`, `markers`, `polylines`, `polygons`, `circles`)',
      'двусторонние `v-model:center`, `v-model:zoom`, `v-model:mapType`, 4 угловых слота, а также состояния `loading`, `error`, `empty` и `isSkeleton`'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { MapCoordinates, MapMarkerOptions, MapOverlayHandle, MapType, MapViewAny } from \'@dxtmisha/maps\'',
    'import type { MapExpose } from \'@dxtmisha/constructor/Map\''
  ],
  render: `
    <DesignComponent v-bind="args" :center="args.center ?? { latitude: 16.0544, longitude: 108.2022 }" />
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('role', 'region')
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (1:1 with MDX descriptions)
    // =========================================================================
    {
      id: 'MapDeclarativeControls',
      name: {
        en: 'Declarative controls and layers',
        ru: 'Декларативные контролы и слои'
      },
      propsName: ['showControls', 'showZoom', 'showGeolocation', 'showMapType', 'showScale', 'showFullscreen', 'showFitMarkers', 'markers', 'polylines', 'circles'],
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-item wiki-storybook-item--widescreen">
          <DesignComponent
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
      `,
      play: `
const canvas = within(canvasElement)
const root = canvas.getByTestId('map-declarative')
await expect(root).toHaveAttribute('role', 'region')
await waitFor(async () => {
  await expect(root.querySelector('.design-component__controls')).toBeInTheDocument()
  await expect(root.querySelector('.design-component__canvas')).toHaveTextContent('markers=2')
  await expect(root.querySelector('.design-component__canvas')).toHaveTextContent('overlays=1')
})
      `
    },
    {
      id: 'MapModularComposition',
      name: {
        en: 'Modular slot composition',
        ru: 'Модульная композиция в слотах'
      },
      components: ['MapControls', 'MapControlZoom', 'MapControlMapType', 'MapControlScale', 'MapMarker', 'MapOverlay'],
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-item wiki-storybook-item--widescreen">
          <DesignComponent
            v-model:zoom="zoom"
            v-model:map-type="mapType"
            :map-view="mapView"
            :center="center"
            :show-controls="false"
            data-testid="map-modular"
          >
            <DesignMapMarker id="saigon-hq" :coordinates="center" title="Saigon HQ" />
            <DesignMapOverlay id="saigon-route" type="polyline" :points="routePoints" />
            <DesignMapControls position="topEnd" direction="vertical">
              <DesignMapControlZoom show-level />
              <DesignMapControlMapType mode="buttons" :types="['roadmap', 'satellite']" />
            </DesignMapControls>
            <DesignMapControls position="bottomStart">
              <DesignMapControlScale unit="metric" />
            </DesignMapControls>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const root = canvas.getByTestId('map-modular')
await waitFor(async () => {
  await expect(root.querySelector('.design-component__canvas')).toHaveTextContent('markers=1')
  await expect(root.querySelector('.design-component__canvas')).toHaveTextContent('overlays=1')
})
      `
    },
    {
      id: 'MapAspectRatio',
      name: {
        en: 'Aspect ratios',
        ru: 'Соотношения сторон'
      },
      propsName: ['aspectRatio'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">wide (16 / 9)</div>
            <DesignComponent aspect-ratio="wide" data-testid="map-aspect-wide" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">standard (4 / 3)</div>
            <DesignComponent aspect-ratio="standard" data-testid="map-aspect-standard" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">square (1 / 1)</div>
            <DesignComponent aspect-ratio="square" data-testid="map-aspect-square" />
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('map-aspect-wide')).toHaveClass('design-component--aspectRatio--wide')
await expect(canvas.getByTestId('map-aspect-standard')).toHaveClass('design-component--aspectRatio--standard')
await expect(canvas.getByTestId('map-aspect-square')).toHaveClass('design-component--aspectRatio--square')
      `
    },
    {
      id: 'MapSlots',
      name: {
        en: 'Corner, overlay, and state slots',
        ru: 'Угловые слоты, оверлей и состояния'
      },
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <DesignComponent :show-controls="false" data-testid="map-slots-empty">
              <template #topStart>
                <span class="wiki-storybook-card">TopStart Slot</span>
              </template>
              <template #overlay>
                <span class="wiki-storybook-card">Overlay Slot</span>
              </template>
              <template #empty>
                <span class="wiki-storybook-card">Custom Empty Slot</span>
              </template>
            </DesignComponent>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const root = canvas.getByTestId('map-slots-empty')
await expect(root.querySelector('.design-component__controlsTopStart')).toHaveTextContent('TopStart Slot')
await expect(root.querySelector('.design-component__overlay')).toHaveTextContent('Overlay Slot')
await expect(root.querySelector('.design-component__empty')).toHaveTextContent('Custom Empty Slot')
      `
    },
    {
      id: 'MapExposeApi',
      name: {
        en: 'Exposed imperative API',
        ru: 'Экспортируемый императивный API'
      },
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <DesignComponent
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
      `,
      play: `
const canvas = within(canvasElement)
await step('Invoke exposed zoomIn and setMapType', async () => {
  await userEvent.click(canvas.getByTestId('button-expose-zoom'))
  await userEvent.click(canvas.getByTestId('button-expose-layer'))
})
await expect(canvas.getByTestId('expose-zoom')).toHaveTextContent('14')
await expect(canvas.getByTestId('expose-layer')).toHaveTextContent('satellite')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor QA only — NEVER in documentation)
    // =========================================================================
    {
      id: 'MapTestStatesAndModes',
      name: {
        en: 'Test: Empty, error, loading, disabled, native controlsMode, and skeleton',
        ru: 'Тест: Пустое, ошибка, загрузка, отключённое, нативный режим и скелетон'
      },
      components: ['Skeleton'],
      propsName: ['error', 'errorMessage', 'loading', 'disabled', 'isSkeleton', 'controlsMode'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">empty</div>
            <DesignComponent data-testid="map-state-empty" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">error</div>
            <DesignComponent error error-message="Map provider failed" data-testid="map-state-error" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">loading</div>
            <DesignComponent loading data-testid="map-state-loading" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">disabled</div>
            <DesignComponent disabled data-testid="map-state-disabled" />
          </div>
          <DesignSkeleton :active="true">
            <div class="wiki-storybook-item wiki-storybook-item--squared--md">
              <div class="wiki-storybook-item__label">isSkeleton</div>
              <DesignComponent is-skeleton data-testid="map-state-skeleton" />
            </div>
          </DesignSkeleton>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('map-state-empty').querySelector('.design-component__empty')).toBeInTheDocument()
await expect(canvas.getByTestId('map-state-error').querySelector('.design-component__error')).toHaveTextContent('Map provider failed')
await expect(canvas.getByTestId('map-state-loading').querySelector('.design-component__loading')).toBeInTheDocument()
await expect(canvas.getByTestId('map-state-disabled')).toHaveClass('design-component--disabled')
await expect(canvas.getByTestId('map-state-disabled')).toHaveAttribute('aria-disabled', 'true')
await expect(canvas.getByTestId('map-state-skeleton')).toHaveClass('design-component--skeleton')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Map'} type={'map'}/>

<StorybookDescriptions componentName={'Map'} type={'declarativeControls'}/>
<Canvas of={Component.MapDeclarativeControls}/>

<StorybookDescriptions componentName={'Map'} type={'modularComposition'}/>
<Canvas of={Component.MapModularComposition}/>

<StorybookDescriptions componentName={'Map'} type={'aspectRatio'}/>
<Canvas of={Component.MapAspectRatio}/>
    `,
    events: `
<StorybookDescriptions componentName={'Map'} type={'event.ready'}/>
<StorybookDescriptions componentName={'Map'} type={'event.click'}/>
<StorybookDescriptions componentName={'Map'} type={'event.moveEnd'}/>
<StorybookDescriptions componentName={'Map'} type={'event.zoomChange'}/>
<StorybookDescriptions componentName={'Map'} type={'event.mapTypeChange'}/>
<StorybookDescriptions componentName={'Map'} type={'event.markerClick'}/>
<StorybookDescriptions componentName={'Map'} type={'event.markerDragEnd'}/>
<StorybookDescriptions componentName={'Map'} type={'event.locate'}/>
<StorybookDescriptions componentName={'Map'} type={'event.fullscreenChange'}/>
<StorybookDescriptions componentName={'Map'} type={'event.error'}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Map'} type={'slots'}/>
<Canvas of={Component.MapSlots}/>
    `,
    expose: `
<StorybookDescriptions componentName={'Map'} type={'expose'}/>
<Canvas of={Component.MapExposeApi}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent :center="{ latitude: 16.0544, longitude: 108.2022 }" :zoom="13" show-zoom show-scale />
</div>
    `,
    description: 'Modular interactive map orchestrator with multi-provider engine, custom/native controls, composable MapControls/MapControl*/MapMarker/MapOverlay children, corner slots, and loading/error/empty/skeleton states.'
  }
}
