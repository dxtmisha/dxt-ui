import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for MapMarker component properties and stories.
 *
 * Описания свойств и историй компонента MapMarker.
 */
export const wikiDescriptionsMapMarker: StorybookComponentsDescriptionItem = {
  name: 'MapMarker',
  description: {
    en: 'Declarative renderless map marker component that registers into parent Map context with reactive coordinates, drag sync, and click/dragEnd events',
    ru: 'Декларативный renderless-компонент метки карты, регистрируемый в контексте родительского Map с реактивными координатами, перетаскиванием и событиями click/dragEnd'
  },
  possibilities: {
    en: [
      'declarative marker lifecycle inside `<Map>` supporting `v-if` and `v-for`',
      'two-way `v-model:coordinates` sync when `draggable` is enabled',
      'custom `title`, `description`, `label`, `color`, `icon`, `zIndex`, and `openPopup`',
      'safe renderless mount even when instantiated outside `<Map>`'
    ],
    ru: [
      'декларативный жизненный цикл меток внутри `<Map>` с поддержкой `v-if` и `v-for`',
      'двусторонняя синхронизация `v-model:coordinates` при включённом `draggable`',
      'настройка `title`, `description`, `label`, `color`, `icon`, `zIndex` и `openPopup`',
      'безопасный renderless-монтаж даже вне `<Map>`'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { MapCoordinates, MapMarkerOptions, MapOverlayHandle, MapViewAny } from \'@dxtmisha/maps\'',
    'import type { MapMarkerExpose } from \'@dxtmisha/constructor/MapMarker\''
  ],
  render: `
    <DesignComponent v-bind="args" :coordinates="args.coordinates ?? { latitude: 16.0544, longitude: 108.2022 }" />
  `,
  play: `
await expect(canvasElement).toBeInTheDocument()
  `,
  stories: [
    {
      id: 'MapMarkerDeclarative',
      name: {
        en: 'Declarative markers inside Map',
        ru: 'Декларативные метки внутри Map'
      },
      components: ['Map'],
      propsName: ['id', 'coordinates', 'title', 'description', 'draggable'],
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <DesignMap :map-view="mapView" :center="center" :zoom="13" :show-controls="false">
              <DesignComponent
                id="marker-dragon"
                :coordinates="{ latitude: 16.0611, longitude: 108.2275 }"
                title="Dragon Bridge"
                description="Iconic landmark"
                draggable
              />
              <DesignComponent
                id="marker-beach"
                :coordinates="{ latitude: 16.0596, longitude: 108.2456 }"
                title="My Khe Beach"
              />
            </DesignMap>
          </div>
          <span class="wiki-storybook-card" data-testid="registered-markers">{{ registeredTitles.join(', ') }}</span>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await waitFor(async () => {
  await expect(canvas.getByTestId('registered-markers')).toHaveTextContent('Dragon Bridge, My Khe Beach')
})
      `
    },
    {
      id: 'MapMarkerTestStandaloneAndExpose',
      name: {
        en: 'Test: Standalone renderless safety and getId() expose',
        ru: 'Тест: Безопасный автономный рендер и метод getId()'
      },
      propsName: ['id', 'coordinates'],
      setup: `
      const markerReference = ref<MapMarkerExpose>()
      const resolvedId = ref('')
      const inspectId = () => {
        resolvedId.value = markerReference.value?.getId() ?? ''
      }
      return { markerReference, resolvedId, inspectId }
      `,
      template: `
        <div class="wiki-storybook-flex">
          <DesignComponent
            ref="markerReference"
            id="standalone-pin"
            :coordinates="{ latitude: 21.0285, longitude: 105.8542 }"
          />
          <button type="button" class="wiki-storybook-button" data-testid="marker-id-button" @click="inspectId">
            Read getId()
          </button>
          <span class="wiki-storybook-card" data-testid="marker-id-output">{{ resolvedId }}</span>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvas.getByTestId('marker-id-button'))
await expect(canvas.getByTestId('marker-id-output')).toHaveTextContent('standalone-pin')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'MapMarker'} type={'mapMarker'}/>

<StorybookDescriptions componentName={'MapMarker'} type={'declarativeMarker'}/>
<Canvas of={Component.MapMarkerDeclarative}/>
    `,
    events: `
<StorybookDescriptions componentName={'MapMarker'} type={'event.click'}/>
<StorybookDescriptions componentName={'MapMarker'} type={'event.dragEnd'}/>
    `
  },
  ai: {
    hide: true,
    render: `
<div :class="classDemo.item">
  <DesignComponent id="office" :coordinates="{ latitude: 16.0544, longitude: 108.2022 }" title="Office" />
</div>
    `,
    description: 'Declarative renderless marker component registered into an ancestor Map via MapContext with reactive updates and v-model:coordinates drag sync.'
  }
}
