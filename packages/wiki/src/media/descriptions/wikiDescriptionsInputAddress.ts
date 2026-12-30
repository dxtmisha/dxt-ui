import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for InputAddress component properties and stories.
 *
 * Описания свойств и историй компонента InputAddress.
 */
export const wikiDescriptionsInputAddress: StorybookComponentsDescriptionItem = {
  name: 'InputAddress',
  description: {
    en: 'Street address autocomplete input inheriting InputPlace with hidden city/country scoping and optional browser geolocation reverse-geocoding button',
    ru: 'Поле автодополнения почтового и уличного адреса на базе InputPlace со скрытым контекстом страны/города и опциональной кнопкой определения адреса по геолокации'
  },
  possibilities: {
    en: [
      'preconfigured for street addresses (`placeType="address"`, `autocomplete="street-address"`)',
      'hidden parent location scoping (`country`, `countryCode`, `region`, `city`, `district`, `queryPrefix`)',
      'optional trailing geolocation button (`showGeolocation`) reverse-geocoding current position into a structured address',
      'dual primary `v-model` (`string` or `MapPlaceData`), `v-model:place`, `v-model:coordinates`, and `@locate` event',
      'imperative `locate()` exposed method and reactive `locating` status'
    ],
    ru: [
      'преднастроено для адресов (`placeType="address"`, `autocomplete="street-address"`)',
      'скрытый географический контекст (`country`, `countryCode`, `region`, `city`, `district`, `queryPrefix`)',
      'опциональная кнопка геолокации (`showGeolocation`) с обратным геокодированием в полный адрес',
      'двойной `v-model` (`string` или `MapPlaceData`), `v-model:place`, `v-model:coordinates` и событие `@locate`',
      'императивный метод `locate()` и реактивное состояние `locating`'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import { PlaceAbstract, type MapPlaceData } from \'@dxtmisha/maps\'',
    'import type { MapGeolocationContract, MapGeolocationEvent } from \'@dxtmisha/constructor\'',
    'import type { InputAddressExpose } from \'@dxtmisha/constructor/InputAddress\''
  ],
  render: `
    <DesignComponent v-bind="args" />
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
const input = canvasElement.querySelector('input')
await expect(input).toHaveAttribute('autocomplete', 'street-address')
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (1:1 with MDX descriptions)
    // =========================================================================
    {
      id: 'InputAddressGeolocation',
      name: {
        en: 'Geolocation auto-fill',
        ru: 'Автозаполнение по геолокации'
      },
      propsName: ['showGeolocation', 'geolocation', 'iconGeolocation'],
      setup: `
      const address = ref('')
      const locatedCoordinates = ref('none')
      class LocatedPlace extends PlaceAbstract<MapPlaceData> {
        protected readId(): string { return this.item?.id ?? '' }
        protected readName(): string { return this.item?.name ?? '' }
        protected readFormattedAddress(): string { return this.item?.formattedAddress ?? '' }
        protected readCountry(): string { return this.item?.country ?? '' }
        protected readCountryCode(): string { return this.item?.countryCode ?? '' }
        protected readRegion(): string { return this.item?.region ?? '' }
        protected readCity(): string { return this.item?.city ?? '' }
        protected readCoordinates() { return this.item?.coordinates }
      }
      const placeData: MapPlaceData = {
        id: 'addr-1',
        name: '42 Bach Dang',
        formattedAddress: '42 Bach Dang, Hai Chau, Da Nang, Vietnam',
        country: 'Vietnam',
        countryCode: 'VN',
        region: 'Da Nang',
        city: 'Da Nang',
        district: 'Hai Chau',
        street: 'Bach Dang',
        houseNumber: '42',
        postalCode: '550000',
        coordinates: { latitude: 16.0678, longitude: 108.2208 },
        types: ['street_address']
      }
      const mockGeolocation: MapGeolocationContract = {
        getCoordinates: async () => placeData.coordinates,
        getPlace: async () => new LocatedPlace(placeData)
      }
      const onLocate = (event: MapGeolocationEvent) => {
        locatedCoordinates.value = event.coordinates.latitude.toFixed(4) + ', ' + event.coordinates.longitude.toFixed(4)
      }
      return { address, locatedCoordinates, mockGeolocation, onLocate }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            v-model="address"
            label="Delivery address"
            show-geolocation
            :geolocation="mockGeolocation"
            data-testid="input-address-geo"
            @locate="onLocate"
          />
          <span class="wiki-storybook-card" data-testid="located-address">{{ address || 'empty' }}</span>
          <span class="wiki-storybook-card" data-testid="located-coords">{{ locatedCoordinates }}</span>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const geolocationButton = canvas.getByTestId('input-address-geo').querySelector('.design-component__geolocation') as HTMLButtonElement
await expect(geolocationButton).toBeInTheDocument()
await step('Click geolocation trigger to reverse-geocode current address', async () => {
  await userEvent.click(geolocationButton)
})
await waitFor(async () => {
  await expect(canvas.getByTestId('located-address')).toHaveTextContent('42 Bach Dang, Hai Chau, Da Nang, Vietnam')
  await expect(canvas.getByTestId('located-coords')).toHaveTextContent('16.0678, 108.2208')
})
      `
    },
    {
      id: 'InputAddressHiddenContext',
      name: {
        en: 'Hidden city and country scoping',
        ru: 'Скрытый контекст города и страны'
      },
      propsName: ['country', 'countryCode', 'city'],
      setup: `
      const addressReference = ref<InputAddressExpose>()
      const outgoingQuery = ref('')
      const readServerQuery = () => {
        outgoingQuery.value = addressReference.value?.getServerQuery('12 Le Loi') ?? ''
      }
      return { addressReference, outgoingQuery, readServerQuery }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            ref="addressReference"
            label="Street and house"
            country="Vietnam"
            country-code="VN"
            city="Ho Chi Minh City"
            data-testid="input-address-scoped"
          />
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="read-address-query" @click="readServerQuery">
              Preview server query
            </button>
            <span class="wiki-storybook-card" data-testid="address-query-output">{{ outgoingQuery }}</span>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await step('Compose full server query with hidden country and city', async () => {
  await userEvent.click(canvas.getByTestId('read-address-query'))
})
await expect(canvas.getByTestId('address-query-output')).toHaveTextContent('Vietnam, Ho Chi Minh City, 12 Le Loi')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor QA only — NEVER in documentation)
    // =========================================================================
    {
      id: 'InputAddressTestStatesAndExpose',
      name: {
        en: 'Test: Disabled, readonly, and object valueMode',
        ru: 'Тест: Отключённое, readonly и объектный valueMode'
      },
      propsName: ['disabled', 'readonly', 'valueMode', 'showGeolocation'],
      setup: `
      const objectAddress = ref<MapPlaceData | undefined>({
        id: 'addr-2',
        name: '10 Tverskaya',
        formattedAddress: '10 Tverskaya St, Moscow, Russia',
        country: 'Russia',
        countryCode: 'RU',
        region: 'Moscow',
        city: 'Moscow',
        district: 'Tverskoy',
        street: 'Tverskaya St',
        houseNumber: '10',
        postalCode: '101000',
        coordinates: { latitude: 55.7616, longitude: 37.6095 },
        types: ['street_address']
      })
      return { objectAddress }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            v-model="objectAddress"
            label="Object address"
            value-mode="object"
            data-testid="address-test-object"
          />
          <DesignComponent label="Disabled address" disabled show-geolocation value="Blocked street" data-testid="address-test-disabled" />
          <DesignComponent label="Readonly address" readonly show-geolocation value="Fixed street" data-testid="address-test-readonly" />
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const objectInput = canvas.getByTestId('address-test-object').querySelector('input') as HTMLInputElement
await expect(objectInput.value).toBe('10 Tverskaya St, Moscow, Russia')
await expect(canvas.getByTestId('address-test-disabled').querySelector('input')).toBeDisabled()
await expect(canvas.getByTestId('address-test-readonly').querySelector('input')).toHaveAttribute('readonly')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'InputAddress'} type={'inputAddress'}/>

<StorybookDescriptions componentName={'InputAddress'} type={'geolocation'}/>
<Canvas of={Component.InputAddressGeolocation}/>

<StorybookDescriptions componentName={'InputAddress'} type={'hiddenContext'}/>
<Canvas of={Component.InputAddressHiddenContext}/>
    `,
    events: `
<StorybookDescriptions componentName={'InputAddress'} type={'event.locate'}/>
<StorybookDescriptions componentName={'InputPlace'} type={'event.select'}/>
<StorybookDescriptions componentName={'InputPlace'} type={'event.suggestions'}/>
<StorybookDescriptions componentName={'InputPlace'} type={'event.error'}/>
<StorybookDescriptions componentName={'Event'} type={'input'}/>
    `,
    expose: `
<StorybookDescriptions componentName={'Expose'} type={'value'}/>
<StorybookDescriptions componentName={'Expose'} type={'getValue'}/>
<StorybookDescriptions componentName={'Expose'} type={'setValue'}/>
<StorybookDescriptions componentName={'Expose'} type={'clear'}/>
<StorybookDescriptions componentName={'Expose'} type={'checkValidity'}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'label'} />
<StorybookDescriptions componentName={'Slot'} type={'leading'} />
<StorybookDescriptions componentName={'Slot'} type={'trailing'} />
<StorybookDescriptions componentName={'Slot'} type={'caption'} />
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent label="Address" country="Vietnam" city="Da Nang" show-geolocation />
</div>
    `,
    description: 'Street address autocomplete field extending InputPlace with street-address defaults, hidden location prefixes, and an optional reverse-geocoding geolocation button.'
  }
}
