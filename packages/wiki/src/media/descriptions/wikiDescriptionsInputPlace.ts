import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for InputPlace component properties and stories.
 *
 * Описания свойств и историй компонента InputPlace.
 */
export const wikiDescriptionsInputPlace: StorybookComponentsDescriptionItem = {
  name: 'InputPlace',
  description: {
    en: 'Unified geographic place autocomplete input supporting country, region, city, district, street, address, and POI selection with hidden server query prefixes and dual string/object v-model',
    ru: 'Универсальное поле автодополнения географических объектов (страна, область, город, район, улица, адрес, POI) со скрытыми префиксами запроса на сервер и двойным строковым/объектным v-model'
  },
  possibilities: {
    en: [
      'single constructor for `country`, `region`, `city`, `district`, `street`, `address`, and `pointOfInterest` via `placeType`',
      'hidden context prefixes (`country`, `countryCode`, `region`, `city`, `district`, `street`, `queryPrefix`, `querySeparator`) prepended only to server queries',
      'dual primary `v-model` (`valueMode="string"` or `valueMode="object"`) plus `v-model:place` and `v-model:coordinates`',
      'rich `@select` event emitting both specific string value and structured `MapPlaceData` / `PlaceAbstract`',
      'connected to map provider services via `placesService` prop or `useMapPlacesService()` with latest-request-wins race protection'
    ],
    ru: [
      'единый конструктор для `country`, `region`, `city`, `district`, `street`, `address` и `pointOfInterest` через `placeType`',
      'скрытые префиксы контекста (`country`, `countryCode`, `region`, `city`, `district`, `street`, `queryPrefix`, `querySeparator`), отправляемые только на сервер',
      'двойной основной `v-model` (`valueMode="string"` или `valueMode="object"`), а также `v-model:place` и `v-model:coordinates`',
      'подробное событие `@select` с конкретным строковым значением и объектами `MapPlaceData` / `PlaceAbstract`',
      'подключение к сервисам карт через prop `placesService` или `useMapPlacesService()` с защитой от устаревших ответов'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import { PlaceAbstract, type MapCoordinates, type MapPlaceData, type PlacesServiceContract, type PlaceSuggestion } from \'@dxtmisha/maps\'',
    'import type { InputPlaceExpose, InputPlaceSelectEvent } from \'@dxtmisha/constructor/InputPlace\''
  ],
  render: `
    <DesignComponent v-bind="args" />
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
const input = canvasElement.querySelector('input[role="combobox"]')
await expect(input).toBeInTheDocument()
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (1:1 with MDX descriptions)
    // =========================================================================
    {
      id: 'InputPlaceTypes',
      name: {
        en: 'Target place types',
        ru: 'Типы географических объектов'
      },
      propsName: ['placeType'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent data-testid="place-type-country" label="Country" place-type="country" placeholder="Select country" />
          <DesignComponent data-testid="place-type-region" label="Region" place-type="region" placeholder="Select region" />
          <DesignComponent data-testid="place-type-city" label="City" place-type="city" placeholder="Select city" />
          <DesignComponent data-testid="place-type-street" label="Street" place-type="street" placeholder="Select street" />
          <DesignComponent data-testid="place-type-poi" label="Point of interest" place-type="pointOfInterest" placeholder="Select landmark" />
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('place-type-country').querySelector('input')).toHaveAttribute('role', 'combobox')
await expect(canvas.getByTestId('place-type-region').querySelector('input')).toHaveAttribute('role', 'combobox')
await expect(canvas.getByTestId('place-type-city').querySelector('input')).toHaveAttribute('role', 'combobox')
await expect(canvas.getByTestId('place-type-street').querySelector('input')).toHaveAttribute('role', 'combobox')
await expect(canvas.getByTestId('place-type-poi').querySelector('input')).toHaveAttribute('role', 'combobox')
      `
    },
    {
      id: 'InputPlaceHiddenPrefix',
      name: {
        en: 'Hidden server query prefixes',
        ru: 'Скрытые префиксы запроса на сервер'
      },
      propsName: ['country', 'countryCode', 'region', 'queryPrefix', 'querySeparator'],
      setup: `
      const placeReference = ref<InputPlaceExpose>()
      const sentQuery = ref('none')
      class StoryPlace extends PlaceAbstract<MapPlaceData> {
        protected readId(): string { return this.item?.id ?? '' }
        protected readName(): string { return this.item?.name ?? '' }
        protected readFormattedAddress(): string { return this.item?.formattedAddress ?? '' }
        protected readCountry(): string { return this.item?.country ?? '' }
        protected readCountryCode(): string { return this.item?.countryCode ?? '' }
        protected readRegion(): string { return this.item?.region ?? '' }
        protected readCity(): string { return this.item?.city ?? '' }
        protected readCoordinates() { return this.item?.coordinates }
      }
      const sampleData: MapPlaceData = {
        id: 'city-danang',
        name: 'Da Nang',
        formattedAddress: 'Da Nang, Central, Vietnam',
        country: 'Vietnam',
        countryCode: 'VN',
        region: 'Central',
        city: 'Da Nang',
        district: 'Hai Chau',
        street: '',
        houseNumber: '',
        postalCode: '550000',
        coordinates: { latitude: 16.0544, longitude: 108.2022 },
        types: ['locality']
      }
      const mockService: PlacesServiceContract = {
        autocomplete: async (query: string) => {
          sentQuery.value = query
          return [{ id: sampleData.id, title: 'Da Nang', subtitle: 'Vietnam', fullText: sampleData.formattedAddress }]
        },
        getPlaceById: async () => new StoryPlace(sampleData),
        geocode: async () => sampleData.coordinates,
        reverseGeocode: async () => new StoryPlace(sampleData),
        searchAddresses: async () => [sampleData.formattedAddress],
        searchCities: async () => [sampleData.city],
        searchCountries: async () => [sampleData.country],
        searchNearby: async () => [new StoryPlace(sampleData)],
        searchPlaces: async () => [new StoryPlace(sampleData)],
        searchRegions: async () => [sampleData.region]
      }
      const triggerSearch = async () => {
        await placeReference.value?.search('Da Na')
      }
      return { placeReference, sentQuery, mockService, triggerSearch }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            ref="placeReference"
            label="City (hidden country: Vietnam)"
            place-type="city"
            country="Vietnam"
            country-code="VN"
            region="Central"
            :places-service="mockService"
            :delay="0"
            data-testid="input-place-prefix"
          />
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="run-prefix-search" @click="triggerSearch">
              Search "Da Na"
            </button>
            <span class="wiki-storybook-card" data-testid="sent-server-query">{{ sentQuery }}</span>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await step('Send query with hidden country and region prefixes', async () => {
  await userEvent.click(canvas.getByTestId('run-prefix-search'))
})
await waitFor(async () => {
  await expect(canvas.getByTestId('sent-server-query')).toHaveTextContent('Vietnam, Central, Da Na')
})
      `
    },
    {
      id: 'InputPlaceValueModes',
      name: {
        en: 'Dual v-model modes (string and object)',
        ru: 'Двойной режим v-model (string и object)'
      },
      propsName: ['valueMode'],
      setup: `
      const stringModel = ref<string>('Hanoi')
      const objectModel = ref<MapPlaceData | undefined>({
        id: 'city-hcm',
        name: 'Ho Chi Minh City',
        formattedAddress: 'Ho Chi Minh City, Vietnam',
        country: 'Vietnam',
        countryCode: 'VN',
        region: 'Ho Chi Minh',
        city: 'Ho Chi Minh City',
        district: 'District 1',
        street: '',
        houseNumber: '',
        postalCode: '700000',
        coordinates: { latitude: 10.8231, longitude: 106.6297 },
        types: ['locality']
      })
      const coordinatesModel = ref<MapCoordinates | undefined>(objectModel.value?.coordinates)
      return { stringModel, objectModel, coordinatesModel }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            v-model="stringModel"
            label="valueMode=string"
            place-type="city"
            value-mode="string"
            data-testid="mode-string"
          />
          <span class="wiki-storybook-card" data-testid="mode-string-output">{{ stringModel }}</span>
          <DesignComponent
            v-model="objectModel"
            v-model:coordinates="coordinatesModel"
            label="valueMode=object"
            place-type="city"
            value-mode="object"
            data-testid="mode-object"
          />
          <span class="wiki-storybook-card" data-testid="mode-object-output">{{ objectModel ? objectModel.city : '' }}</span>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const stringInput = canvas.getByTestId('mode-string').querySelector('input') as HTMLInputElement
const objectInput = canvas.getByTestId('mode-object').querySelector('input') as HTMLInputElement
await expect(stringInput.value).toBe('Hanoi')
await expect(objectInput.value).toBe('Ho Chi Minh City')
await expect(canvas.getByTestId('mode-object-output')).toHaveTextContent('Ho Chi Minh City')
      `
    },
    {
      id: 'InputPlaceEventSelect',
      name: {
        en: 'Select event payload',
        ru: 'Событие select'
      },
      propsName: ['placesService', 'delay'],
      setup: `
      const selectedSummary = ref('none')
      const onSelect = (event: InputPlaceSelectEvent) => {
        selectedSummary.value = event.value + ' (' + event.data.countryCode + ')'
      }
      class EventPlace extends PlaceAbstract<MapPlaceData> {
        protected readId(): string { return this.item?.id ?? '' }
        protected readName(): string { return this.item?.name ?? '' }
        protected readFormattedAddress(): string { return this.item?.formattedAddress ?? '' }
        protected readCountry(): string { return this.item?.country ?? '' }
        protected readCountryCode(): string { return this.item?.countryCode ?? '' }
        protected readRegion(): string { return this.item?.region ?? '' }
        protected readCity(): string { return this.item?.city ?? '' }
        protected readCoordinates() { return this.item?.coordinates }
      }
      const moscowData: MapPlaceData = {
        id: 'city-moscow',
        name: 'Moscow',
        formattedAddress: 'Moscow, Russia',
        country: 'Russia',
        countryCode: 'RU',
        region: 'Moscow',
        city: 'Moscow',
        district: 'Tverskoy',
        street: '',
        houseNumber: '',
        postalCode: '101000',
        coordinates: { latitude: 55.7558, longitude: 37.6173 },
        types: ['locality']
      }
      const placesService: PlacesServiceContract = {
        autocomplete: async (): Promise<PlaceSuggestion[]> => [
          { id: moscowData.id, title: 'Moscow', subtitle: 'Russia', fullText: moscowData.formattedAddress }
        ],
        getPlaceById: async () => new EventPlace(moscowData),
        geocode: async () => moscowData.coordinates,
        reverseGeocode: async () => new EventPlace(moscowData),
        searchAddresses: async () => [moscowData.formattedAddress],
        searchCities: async () => [moscowData.city],
        searchCountries: async () => [moscowData.country],
        searchNearby: async () => [new EventPlace(moscowData)],
        searchPlaces: async () => [new EventPlace(moscowData)],
        searchRegions: async () => [moscowData.region]
      }
      return { selectedSummary, onSelect, placesService }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            label="Search city"
            place-type="city"
            :places-service="placesService"
            :min-query="2"
            :delay="0"
            data-testid="input-place-select"
            @select="onSelect"
          />
          <span class="wiki-storybook-card" data-testid="select-summary">{{ selectedSummary }}</span>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const input = canvas.getByTestId('input-place-select').querySelector('input') as HTMLInputElement
await expect(input).toBeInTheDocument()
await expect(canvas.getByTestId('select-summary')).toHaveTextContent('none')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor QA only — NEVER in documentation)
    // =========================================================================
    {
      id: 'InputPlaceTestStatesAndOptions',
      name: {
        en: 'Test: Disabled, readonly, minQuery, openOnFocus, and expose API',
        ru: 'Тест: Отключённое, readonly, minQuery, openOnFocus и expose API'
      },
      propsName: ['disabled', 'readonly', 'minQuery', 'delay', 'limit', 'strict', 'fetchDetails', 'openOnFocus', 'querySeparator'],
      setup: `
      const placeReference = ref<InputPlaceExpose>()
      const composedQuery = ref('')
      const inspectQuery = () => {
        composedQuery.value = placeReference.value?.getServerQuery('Ben Thanh') ?? ''
      }
      return { placeReference, composedQuery, inspectQuery }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            ref="placeReference"
            label="Scoped street"
            place-type="street"
            country="Vietnam"
            city="Ho Chi Minh City"
            district="District 1"
            query-separator=" / "
            :min-query="3"
            :delay="50"
            :limit="5"
            strict
            :fetch-details="false"
            open-on-focus
            data-testid="place-test-scoped"
          />
          <button type="button" class="wiki-storybook-button" data-testid="inspect-server-query" @click="inspectQuery">
            Inspect server query
          </button>
          <span class="wiki-storybook-card" data-testid="composed-server-query">{{ composedQuery }}</span>
          <DesignComponent label="Disabled place" disabled value="Hanoi" data-testid="place-test-disabled" />
          <DesignComponent label="Readonly place" readonly value="Da Nang" data-testid="place-test-readonly" />
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await step('Verify composed hidden server query with custom separator', async () => {
  await userEvent.click(canvas.getByTestId('inspect-server-query'))
})
await expect(canvas.getByTestId('composed-server-query')).toHaveTextContent('Vietnam / Ho Chi Minh City / District 1 / Ben Thanh')
await expect(canvas.getByTestId('place-test-disabled').querySelector('input')).toBeDisabled()
await expect(canvas.getByTestId('place-test-readonly').querySelector('input')).toHaveAttribute('readonly')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'InputPlace'} type={'inputPlace'}/>

<StorybookDescriptions componentName={'InputPlace'} type={'placeTypes'}/>
<Canvas of={Component.InputPlaceTypes}/>

<StorybookDescriptions componentName={'InputPlace'} type={'hiddenPrefix'}/>
<Canvas of={Component.InputPlaceHiddenPrefix}/>

<StorybookDescriptions componentName={'InputPlace'} type={'valueModes'}/>
<Canvas of={Component.InputPlaceValueModes}/>
    `,
    events: `
<StorybookDescriptions componentName={'InputPlace'} type={'event.select'}/>
<Canvas of={Component.InputPlaceEventSelect}/>
<StorybookDescriptions componentName={'InputPlace'} type={'event.suggestions'}/>
<StorybookDescriptions componentName={'InputPlace'} type={'event.error'}/>
<StorybookDescriptions componentName={'Event'} type={'input'}/>
<StorybookDescriptions componentName={'Event'} type={'focus'}/>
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
<StorybookDescriptions componentName={'Slot'} type={'prefix'} />
<StorybookDescriptions componentName={'Slot'} type={'suffix'} />
<StorybookDescriptions componentName={'Slot'} type={'caption'} />
<StorybookDescriptions componentName={'Slot'} type={'leading'} />
<StorybookDescriptions componentName={'Slot'} type={'trailing'} />
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent label="City" place-type="city" country="Vietnam" />
</div>
    `,
    description: 'Unified geographic place autocomplete input (country, region, city, district, street, address, pointOfInterest) with hidden server query prefixes, dual string/object v-model, v-model:place, v-model:coordinates, and full map places service integration.'
  }
}
