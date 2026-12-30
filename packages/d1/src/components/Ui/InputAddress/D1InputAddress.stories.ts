import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1InputAddress from './D1InputAddress.vue'
import { InputAddressWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import { PlaceAbstract, type MapPlaceData } from '@dxtmisha/maps'
import type { MapGeolocationContract, MapGeolocationEvent } from '@dxtmisha/constructor'
import type { InputAddressExpose } from '@dxtmisha/constructor/InputAddress'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/InputAddress',
  component: D1InputAddress,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: InputAddressWikiStorybook.getDescription()
      }
    }
  },
  argTypes: InputAddressWikiStorybook.getWiki(),
  args: InputAddressWikiStorybook.getValues()
} satisfies Meta<typeof D1InputAddress>

export default meta

type Story = StoryObj<typeof meta>

export const InputAddress: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1InputAddress },
    setup: () => ({ args }),
    template: `
      <D1InputAddress v-bind="args" />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-inputAddress')
    await expect(component).toBeInTheDocument()
    const input = canvasElement.querySelector('input')
    await expect(input).toHaveAttribute('autocomplete', 'street-address')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const InputAddressGeolocation: Story = {
  name: 'Автозаполнение по геолокации',
  render: () => ({
    components: { D1InputAddress },
    setup() {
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
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1InputAddress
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
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const geolocationButton = canvas.getByTestId('input-address-geo').querySelector('.d1-inputAddress__geolocation') as HTMLButtonElement
    await expect(geolocationButton).toBeInTheDocument()
    await step('Click geolocation trigger to reverse-geocode current address', async () => {
      await userEvent.click(geolocationButton)
    })
    await waitFor(async () => {
      await expect(canvas.getByTestId('located-address')).toHaveTextContent('42 Bach Dang, Hai Chau, Da Nang, Vietnam')
      await expect(canvas.getByTestId('located-coords')).toHaveTextContent('16.0678, 108.2208')
    })
  }
}
export const InputAddressHiddenContext: Story = {
  name: 'Скрытый контекст города и страны',
  render: () => ({
    components: { D1InputAddress },
    setup() {
      const addressReference = ref<InputAddressExpose>()
      const outgoingQuery = ref('')
      const readServerQuery = () => {
        outgoingQuery.value = addressReference.value?.getServerQuery('12 Le Loi') ?? ''
      }
      return { addressReference, outgoingQuery, readServerQuery }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1InputAddress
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
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await step('Compose full server query with hidden country and city', async () => {
      await userEvent.click(canvas.getByTestId('read-address-query'))
    })
    await expect(canvas.getByTestId('address-query-output')).toHaveTextContent('Vietnam, Ho Chi Minh City, 12 Le Loi')
  }
}
export const InputAddressTestStatesAndExpose: Story = {
  name: 'Тест: Отключённое, readonly и объектный valueMode',
  render: () => ({
    components: { D1InputAddress },
    setup() {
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
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1InputAddress
            v-model="objectAddress"
            label="Object address"
            value-mode="object"
            data-testid="address-test-object"
          />
          <D1InputAddress label="Disabled address" disabled show-geolocation value="Blocked street" data-testid="address-test-disabled" />
          <D1InputAddress label="Readonly address" readonly show-geolocation value="Fixed street" data-testid="address-test-readonly" />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const objectInput = canvas.getByTestId('address-test-object').querySelector('input') as HTMLInputElement
    await expect(objectInput.value).toBe('10 Tverskaya St, Moscow, Russia')
    await expect(canvas.getByTestId('address-test-disabled').querySelector('input')).toBeDisabled()
    await expect(canvas.getByTestId('address-test-readonly').querySelector('input')).toHaveAttribute('readonly')
  }
}
// :story-items [!] System label / Системная метка
