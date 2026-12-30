import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for MapOverlay component properties and stories.
 *
 * Описания свойств и историй компонента MapOverlay.
 */
export const wikiDescriptionsMapOverlay: StorybookComponentsDescriptionItem = {
  name: 'MapOverlay',
  description: {
    en: 'Declarative renderless geometric overlay component registering polylines, polygons, and geographic circles into parent Map context',
    ru: 'Декларативный renderless-компонент геометрических слоёв, регистрирующий полилинии, многоугольники и окружности в контексте родительского Map'
  },
  possibilities: {
    en: [
      'supports `polyline` routes, `polygon` regions, and `circle` radius rings via `type`',
      'reactive stroke and fill styling (`color`, `weight`, `opacity`, `dashed`, `strokeColor`, `strokeWeight`, `fillColor`, `fillOpacity`)',
      'automatic registration and cleanup inside `<Map>` via `MapContext`'
    ],
    ru: [
      'поддерживает маршруты `polyline`, зоны `polygon` и радиусы `circle` через `type`',
      'реактивные стили обводки и заливки (`color`, `weight`, `opacity`, `dashed`, `strokeColor`, `strokeWeight`, `fillColor`, `fillOpacity`)',
      'автоматическая регистрация и очистка внутри `<Map>` через `MapContext`'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { MapCoordinates, MapOverlayHandle, MapViewAny } from \'@dxtmisha/maps\'',
    'import type { MapOverlayExpose } from \'@dxtmisha/constructor/MapOverlay\''
  ],
  render: `
    <DesignComponent v-bind="args" />
  `,
  play: `
await expect(canvasElement).toBeInTheDocument()
  `,
  stories: [
    {
      id: 'MapOverlayGeometryTypes',
      name: {
        en: 'Polyline, polygon, and circle overlays',
        ru: 'Полилинии, многоугольники и окружности'
      },
      components: ['Map'],
      propsName: ['type', 'points', 'center', 'radius', 'dashed', 'strokeColor', 'fillColor'],
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <DesignMap :map-view="mapView" :center="center" :zoom="13" :show-controls="false">
              <DesignComponent id="route-1" type="polyline" :points="routePoints" dashed />
              <DesignComponent id="zone-1" type="polygon" :points="zonePoints" :fill-opacity="0.2" />
              <DesignComponent id="radius-1" type="circle" :center="center" :radius="1200" :fill-opacity="0.15" />
            </DesignMap>
          </div>
          <span class="wiki-storybook-card" data-testid="registered-overlays">{{ registeredKinds.join(', ') }}</span>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await waitFor(async () => {
  await expect(canvas.getByTestId('registered-overlays')).toHaveTextContent('polyline, polygon, circle')
})
      `
    },
    {
      id: 'MapOverlayTestStandaloneAndExpose',
      name: {
        en: 'Test: Standalone renderless safety and getId() expose',
        ru: 'Тест: Безопасный автономный рендер и метод getId()'
      },
      propsName: ['id', 'type', 'center', 'radius'],
      setup: `
      const overlayReference = ref<MapOverlayExpose>()
      const resolvedId = ref('')
      const inspectId = () => {
        resolvedId.value = overlayReference.value?.getId() ?? ''
      }
      return { overlayReference, resolvedId, inspectId }
      `,
      template: `
        <div class="wiki-storybook-flex">
          <DesignComponent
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
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvas.getByTestId('overlay-id-button'))
await expect(canvas.getByTestId('overlay-id-output')).toHaveTextContent('standalone-circle')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'MapOverlay'} type={'mapOverlay'}/>

<StorybookDescriptions componentName={'MapOverlay'} type={'geometryTypes'}/>
<Canvas of={Component.MapOverlayGeometryTypes}/>
    `
  },
  ai: {
    hide: true,
    render: `
<div :class="classDemo.item">
  <DesignComponent id="zone" type="circle" :center="{ latitude: 16.0544, longitude: 108.2022 }" :radius="1000" />
</div>
    `,
    description: 'Declarative renderless geometric overlay component supporting polyline, polygon, and circle layers inside Map.'
  }
}
