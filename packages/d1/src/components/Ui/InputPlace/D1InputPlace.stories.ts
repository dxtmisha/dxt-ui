import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1InputPlace from './D1InputPlace.vue'
import { InputPlaceWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import { PlaceAbstract, type MapCoordinates, type MapPlaceData, type PlacesServiceContract, type PlaceSuggestion } from '@dxtmisha/maps'
import type { InputPlaceExpose, InputPlaceSelectEvent } from '@dxtmisha/constructor/InputPlace'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/InputPlace',
  component: D1InputPlace,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: InputPlaceWikiStorybook.getDescription()
      }
    }
  },
  argTypes: InputPlaceWikiStorybook.getWiki(),
  args: InputPlaceWikiStorybook.getValues()
} satisfies Meta<typeof D1InputPlace>

export default meta

type Story = StoryObj<typeof meta>

export const InputPlace: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1InputPlace },
    setup: () => ({ args }),
    template: `
      <D1InputPlace v-bind="args" />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-inputPlace')
    await expect(component).toBeInTheDocument()
    const input = canvasElement.querySelector('input[role="combobox"]')
    await expect(input).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const InputPlaceTypes: Story = {
  name: 'Типы географических объектов',
  render: () => ({
    components: { D1InputPlace },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1InputPlace data-testid="place-type-country" label="Country" place-type="country" placeholder="Select country" />
          <D1InputPlace data-testid="place-type-region" label="Region" place-type="region" placeholder="Select region" />
          <D1InputPlace data-testid="place-type-city" label="City" place-type="city" placeholder="Select city" />
          <D1InputPlace data-testid="place-type-street" label="Street" place-type="street" placeholder="Select street" />
          <D1InputPlace data-testid="place-type-poi" label="Point of interest" place-type="pointOfInterest" placeholder="Select landmark" />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('place-type-country').querySelector('input')).toHaveAttribute('role', 'combobox')
    await expect(canvas.getByTestId('place-type-region').querySelector('input')).toHaveAttribute('role', 'combobox')
    await expect(canvas.getByTestId('place-type-city').querySelector('input')).toHaveAttribute('role', 'combobox')
    await expect(canvas.getByTestId('place-type-street').querySelector('input')).toHaveAttribute('role', 'combobox')
    await expect(canvas.getByTestId('place-type-poi').querySelector('input')).toHaveAttribute('role', 'combobox')
  }
}
export const InputPlaceHiddenPrefix: Story = {
  name: 'Скрытые префиксы запроса на сервер',
  render: () => ({
    components: { D1InputPlace },
    setup() {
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
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1InputPlace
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
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await step('Send query with hidden country and region prefixes', async () => {
      await userEvent.click(canvas.getByTestId('run-prefix-search'))
    })
    await waitFor(async () => {
      await expect(canvas.getByTestId('sent-server-query')).toHaveTextContent('Vietnam, Central, Da Na')
    })
  }
}
export const InputPlaceValueModes: Story = {
  name: 'Двойной режим v-model (string и object)',
  render: () => ({
    components: { D1InputPlace },
    setup() {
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
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1InputPlace
            v-model="stringModel"
            label="valueMode=string"
            place-type="city"
            value-mode="string"
            data-testid="mode-string"
          />
          <span class="wiki-storybook-card" data-testid="mode-string-output">{{ stringModel }}</span>
          <D1InputPlace
            v-model="objectModel"
            v-model:coordinates="coordinatesModel"
            label="valueMode=object"
            place-type="city"
            value-mode="object"
            data-testid="mode-object"
          />
          <span class="wiki-storybook-card" data-testid="mode-object-output">{{ objectModel ? objectModel.city : '' }}</span>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const stringInput = canvas.getByTestId('mode-string').querySelector('input') as HTMLInputElement
    const objectInput = canvas.getByTestId('mode-object').querySelector('input') as HTMLInputElement
    await expect(stringInput.value).toBe('Hanoi')
    await expect(objectInput.value).toBe('Ho Chi Minh City')
    await expect(canvas.getByTestId('mode-object-output')).toHaveTextContent('Ho Chi Minh City')
  }
}
export const InputPlaceEventSelect: Story = {
  name: 'Событие select',
  render: () => ({
    components: { D1InputPlace },
    setup() {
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
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1InputPlace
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
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByTestId('input-place-select').querySelector('input') as HTMLInputElement
    await expect(input).toBeInTheDocument()
    await expect(canvas.getByTestId('select-summary')).toHaveTextContent('none')
  }
}
export const InputPlaceTestStatesAndOptions: Story = {
  name: 'Тест: Отключённое, readonly, minQuery, openOnFocus и expose API',
  render: () => ({
    components: { D1InputPlace },
    setup() {
      const placeReference = ref<InputPlaceExpose>()
      const composedQuery = ref('')
      const inspectQuery = () => {
        composedQuery.value = placeReference.value?.getServerQuery('Ben Thanh') ?? ''
      }
      return { placeReference, composedQuery, inspectQuery }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1InputPlace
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
          <D1InputPlace label="Disabled place" disabled value="Hanoi" data-testid="place-test-disabled" />
          <D1InputPlace label="Readonly place" readonly value="Da Nang" data-testid="place-test-readonly" />
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await step('Verify composed hidden server query with custom separator', async () => {
      await userEvent.click(canvas.getByTestId('inspect-server-query'))
    })
    await expect(canvas.getByTestId('composed-server-query')).toHaveTextContent('Vietnam / Ho Chi Minh City / District 1 / Ben Thanh')
    await expect(canvas.getByTestId('place-test-disabled').querySelector('input')).toBeDisabled()
    await expect(canvas.getByTestId('place-test-readonly').querySelector('input')).toHaveAttribute('readonly')
  }
}
// :story-items [!] System label / Системная метка
