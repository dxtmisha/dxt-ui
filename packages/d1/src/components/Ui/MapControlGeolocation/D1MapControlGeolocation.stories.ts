import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1MapControlGeolocation from './D1MapControlGeolocation.vue'
import { MapControlGeolocationWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import { PlaceAbstract, type MapPlaceData } from '@dxtmisha/maps'
import type { MapErrorEvent, MapGeolocationContract, MapGeolocationEvent } from '@dxtmisha/constructor'
import type { MapControlGeolocationExpose } from '@dxtmisha/constructor/MapControlGeolocation'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/MapControlGeolocation',
  component: D1MapControlGeolocation,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: MapControlGeolocationWikiStorybook.getDescription()
      }
    }
  },
  argTypes: MapControlGeolocationWikiStorybook.getWiki(),
  args: MapControlGeolocationWikiStorybook.getValues()
} satisfies Meta<typeof D1MapControlGeolocation>

export default meta

type Story = StoryObj<typeof meta>

export const MapControlGeolocation: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MapControlGeolocation },
    setup: () => ({ args }),
    template: `
      <D1MapControlGeolocation v-bind="args" />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-mapControlGeolocation')
    await expect(component).toBeInTheDocument()
    const button = canvasElement.querySelector('button')
    await expect(button).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const MapControlGeolocationLocate: Story = {
  name: 'Определение текущего местоположения',
  render: () => ({
    components: { D1MapControlGeolocation },
    setup() {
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
    },
    template: `
        
        <div class="wiki-storybook-flex">
          <D1MapControlGeolocation
            :geolocation="mockGeolocation"
            resolve-place
            :zoom="15"
            data-testid="geo-control"
            @locate="onLocate"
          />
          <span class="wiki-storybook-card" data-testid="geo-result">{{ locatedText }}</span>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByTestId('geo-control').querySelector('button') as HTMLButtonElement
    await step('Locate current coordinates and reverse geocode place', async () => {
      await userEvent.click(button)
    })
    await waitFor(async () => {
      await expect(canvas.getByTestId('geo-result')).toHaveTextContent('Hanoi 21.0285,105.8542')
    })
  }
}
export const MapControlGeolocationTestErrorAndDisabled: Story = {
  name: 'Тест: Обработка ошибок, отключённое состояние и expose API',
  render: () => ({
    components: { D1MapControlGeolocation },
    setup() {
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
    },
    template: `
        
        <div class="wiki-storybook-flex">
          <D1MapControlGeolocation
            ref="geoReference"
            :geolocation="failingGeolocation"
            data-testid="geo-error"
            @error="onError"
          />
          <D1MapControlGeolocation disabled data-testid="geo-disabled" />
          <button type="button" class="wiki-storybook-button" data-testid="geo-expose-trigger" @click="runExpose">
            Call locate()
          </button>
          <span class="wiki-storybook-card" data-testid="geo-error-output">{{ errorText }}</span>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('geo-disabled')).toHaveClass('d1-mapControlGeolocation--disabled')
    await expect(canvas.getByTestId('geo-disabled').querySelector('button')).toBeDisabled()
    await step('Trigger geolocation failure via exposed locate()', async () => {
      await userEvent.click(canvas.getByTestId('geo-expose-trigger'))
    })
    await waitFor(async () => {
      await expect(canvas.getByTestId('geo-error-output')).toHaveTextContent('Permission denied')
    })
  }
}
// :story-items [!] System label / Системная метка
