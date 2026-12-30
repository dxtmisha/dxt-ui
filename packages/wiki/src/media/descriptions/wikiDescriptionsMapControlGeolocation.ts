import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for MapControlGeolocation component properties and stories.
 *
 * Описания свойств и историй компонента MapControlGeolocation.
 */
export const wikiDescriptionsMapControlGeolocation: StorybookComponentsDescriptionItem = {
  name: 'MapControlGeolocation',
  description: {
    en: 'Custom locate-me map control button with loading indicator, optional reverse geocoding, error handling, and automatic Map camera centering',
    ru: 'Пользовательская кнопка определения текущего местоположения на карте с индикацией загрузки, обратным геокодированием, обработкой ошибок и центрированием камеры Map'
  },
  possibilities: {
    en: [
      'one-click browser geolocation lookup with loading guard',
      'optional reverse geocoding via `resolvePlace` returning structured `MapPlaceData` and `PlaceAbstract`',
      'automatic `flyTo` centering on parent `Map` with configurable target `zoom`',
      'works both inside `<Map>` and standalone with an explicit `geolocation` service'
    ],
    ru: [
      'определение геолокации в один клик с индикатором загрузки и защитой от повторных вызовов',
      'опциональное обратное геокодирование через `resolvePlace` с возвратом `MapPlaceData` и `PlaceAbstract`',
      'автоматический перелёт `flyTo` на родительской карте `Map` с целевым масштабом `zoom`',
      'работает как внутри `<Map>`, так и автономно через явный сервис `geolocation`'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import { PlaceAbstract, type MapPlaceData } from \'@dxtmisha/maps\'',
    'import type { MapErrorEvent, MapGeolocationContract, MapGeolocationEvent } from \'@dxtmisha/constructor\'',
    'import type { MapControlGeolocationExpose } from \'@dxtmisha/constructor/MapControlGeolocation\''
  ],
  render: `
    <DesignComponent v-bind="args" />
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
const button = canvasElement.querySelector('button')
await expect(button).toBeInTheDocument()
  `,
  stories: [
    {
      id: 'MapControlGeolocationLocate',
      name: {
        en: 'Locating current position',
        ru: 'Определение текущего местоположения'
      },
      propsName: ['geolocation', 'resolvePlace', 'flyTo', 'zoom'],
      setup: `
      const locatedText = ref('not located')
      class GeoPlace extends PlaceAbstract<MapPlaceData> {
        protected readId(): string { return this.item?.id ?? '' }
        protected readName(): string { return this.item?.name ?? '' }
        protected readFormattedAddress(): string { return this.item?.formattedAddress ?? '' }
        protected readCountry(): string { return this.item?.country ?? '' }
        protected readCountryCode(): string { return this.item?.countryCode ?? '' }
        protected readRegion(): string { return this.item?.region ?? '' }
        protected readCity(): string { return this.item?.city ?? '' }
        protected readCoordinates() { return this.item?.coordinates }
      }
      const mockData: MapPlaceData = {
        id: 'geo-1',
        name: 'Hoan Kiem Lake',
        formattedAddress: 'Hoan Kiem, Hanoi, Vietnam',
        country: 'Vietnam',
        countryCode: 'VN',
        region: 'Hanoi',
        city: 'Hanoi',
        district: 'Hoan Kiem',
        street: '',
        houseNumber: '',
        postalCode: '100000',
        coordinates: { latitude: 21.0285, longitude: 105.8542 },
        types: ['point_of_interest']
      }
      const mockGeolocation: MapGeolocationContract = {
        getCoordinates: async () => mockData.coordinates,
        getPlace: async () => new GeoPlace(mockData)
      }
      const onLocate = (event: MapGeolocationEvent) => {
        locatedText.value = (event.data?.city ?? '') + ' ' + event.coordinates.latitude.toFixed(4) + ',' + event.coordinates.longitude.toFixed(4)
      }
      return { locatedText, mockGeolocation, onLocate }
      `,
      template: `
        <div class="wiki-storybook-flex">
          <DesignComponent
            :geolocation="mockGeolocation"
            resolve-place
            :zoom="15"
            data-testid="geo-control"
            @locate="onLocate"
          />
          <span class="wiki-storybook-card" data-testid="geo-result">{{ locatedText }}</span>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const button = canvas.getByTestId('geo-control').querySelector('button') as HTMLButtonElement
await step('Locate current coordinates and reverse geocode place', async () => {
  await userEvent.click(button)
})
await waitFor(async () => {
  await expect(canvas.getByTestId('geo-result')).toHaveTextContent('Hanoi 21.0285,105.8542')
})
      `
    },
    {
      id: 'MapControlGeolocationTestErrorAndDisabled',
      name: {
        en: 'Test: Error handling, disabled state, and expose API',
        ru: 'Тест: Обработка ошибок, отключённое состояние и expose API'
      },
      propsName: ['disabled', 'geolocation'],
      setup: `
      const geoReference = ref<MapControlGeolocationExpose>()
      const errorText = ref('none')
      const failingGeolocation: MapGeolocationContract = {
        getCoordinates: async () => {
          throw new Error('Permission denied')
        },
        getPlace: async () => {
          throw new Error('Permission denied')
        }
      }
      const onError = (event: MapErrorEvent) => {
        errorText.value = event.message
      }
      const runExpose = () => {
        void geoReference.value?.locate()
      }
      return { geoReference, errorText, failingGeolocation, onError, runExpose }
      `,
      template: `
        <div class="wiki-storybook-flex">
          <DesignComponent
            ref="geoReference"
            :geolocation="failingGeolocation"
            data-testid="geo-error"
            @error="onError"
          />
          <DesignComponent disabled data-testid="geo-disabled" />
          <button type="button" class="wiki-storybook-button" data-testid="geo-expose-trigger" @click="runExpose">
            Call locate()
          </button>
          <span class="wiki-storybook-card" data-testid="geo-error-output">{{ errorText }}</span>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('geo-disabled')).toHaveClass('design-component--disabled')
await expect(canvas.getByTestId('geo-disabled').querySelector('button')).toBeDisabled()
await step('Trigger geolocation failure via exposed locate()', async () => {
  await userEvent.click(canvas.getByTestId('geo-expose-trigger'))
})
await waitFor(async () => {
  await expect(canvas.getByTestId('geo-error-output')).toHaveTextContent('Permission denied')
})
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'MapControlGeolocation'} type={'mapControlGeolocation'}/>

<StorybookDescriptions componentName={'MapControlGeolocation'} type={'locateAction'}/>
<Canvas of={Component.MapControlGeolocationLocate}/>
    `,
    events: `
<StorybookDescriptions componentName={'MapControlGeolocation'} type={'event.locate'}/>
<StorybookDescriptions componentName={'MapControlGeolocation'} type={'event.error'}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent />
</div>
    `,
    description: 'Accessible geolocation map control button with loading feedback, optional reverse geocoding, error reporting, and automatic Map camera centering.'
  }
}
