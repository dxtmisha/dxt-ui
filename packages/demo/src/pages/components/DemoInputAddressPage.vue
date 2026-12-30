<script setup lang="ts">
import { computed, ref } from 'vue'
import type { MapGeolocationEvent } from '@dxtmisha/constructor'
import type { FormElementsValues, FormExpose } from '@dxtmisha/constructor/Form'
import type { InputAddressExpose } from '@dxtmisha/constructor/InputAddress'
import type { InputPlaceErrorEvent, InputPlaceSelectEvent } from '@dxtmisha/constructor/InputPlace'
import type { MapCoordinates, MapPlaceData } from '@dxtmisha/maps'

import {
  createDemoGeolocation,
  createDemoPlacesService,
  DEMO_PLACES,
  type DemoGeolocationMode
} from '../../media/maps/mapDemoFixtures'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

// 0. Live OpenStreetMap / Nominatim + Browser Geolocation (no API key required)
const liveOsmCountry = ref<string>('Vietnam')
const liveOsmCity = ref<string>('Da Nang')
const liveOsmAddress = ref<string>('')
const liveOsmPlace = ref<MapPlaceData | undefined>()
const liveOsmCoordinates = ref<MapCoordinates | undefined>()

// 1. Geolocation auto-fill baseline
const geolocationMode = ref<DemoGeolocationMode>('success')
const baselineAddress = ref<string>('')
const baselinePlace = ref<MapPlaceData | undefined>()
const baselineCoordinates = ref<MapCoordinates | undefined>()
const geolocationEvents = ref<string[]>([])

const pushGeoLog = (name: string, payload: unknown): void => {
  geolocationEvents.value = [`${name}: ${JSON.stringify(payload)}`, ...geolocationEvents.value.slice(0, 6)]
}

const baselinePlacesService = createDemoPlacesService()
const baselineGeolocation = createDemoGeolocation(() => geolocationMode.value)

const handleLocate = (event: MapGeolocationEvent): void => {
  pushGeoLog('locate', {
    coordinates: event.coordinates,
    formattedAddress: event.data?.formattedAddress ?? null
  })
}

const handleSelect = (event: InputPlaceSelectEvent): void => {
  pushGeoLog('select', { value: event.value, city: event.data.city })
}

const handleError = (event: InputPlaceErrorEvent): void => {
  pushGeoLog('error', { message: String(event.error) })
}

// 2. Cascading dependent form: Country -> City -> Street Address
const cascadeCountry = ref<string>('Vietnam')
const cascadeCountryData = ref<MapPlaceData | undefined>()
const cascadeCity = ref<string>('Da Nang')
const cascadeCityData = ref<MapPlaceData | undefined>()
const cascadeAddress = ref<string>('')
const cascadeAddressCoordinates = ref<MapCoordinates | undefined>()
const cascadeServerQuery = ref<string>('—')

const cascadeCountryCode = computed<string>(() => {
  if (cascadeCountryData.value?.countryCode) {
    return cascadeCountryData.value.countryCode
  }
  if (cascadeCountry.value.toLowerCase().includes('russia')) {
    return 'RU'
  }
  if (cascadeCountry.value.toLowerCase().includes('china')) {
    return 'CN'
  }
  return 'VN'
})

const cascadeAddressService = createDemoPlacesService({
  onQuery: (serverQuery: string) => {
    cascadeServerQuery.value = serverQuery
  }
})

// 3. Dual v-model object mode
const sampleAddressRecord = DEMO_PLACES.find(item => item.id === 'address-tverskaya-10')!
const initialAddressObject: MapPlaceData = {
  id: sampleAddressRecord.id,
  name: sampleAddressRecord.name,
  formattedAddress: sampleAddressRecord.formattedAddress,
  country: sampleAddressRecord.country,
  countryCode: sampleAddressRecord.countryCode,
  region: sampleAddressRecord.region,
  city: sampleAddressRecord.city,
  district: sampleAddressRecord.district ?? 'Tverskoy',
  street: sampleAddressRecord.street ?? 'Tverskaya Street',
  houseNumber: sampleAddressRecord.houseNumber ?? '10',
  postalCode: sampleAddressRecord.postalCode ?? '101000',
  coordinates: sampleAddressRecord.coordinates,
  types: sampleAddressRecord.types
}
const objectAddress = ref<MapPlaceData | undefined>(initialAddressObject)

// 4. Form validation & expose API
const addressFormRef = ref<FormExpose>()
const addressFormValues = ref<FormElementsValues>({
  shippingAddress: ''
})
const addressFormStatus = ref<string>('Not submitted')

const handleAddressFormSubmit = (): void => {
  if (!addressFormRef.value?.checkValidity()) {
    addressFormStatus.value = 'Form invalid (blocked)'
    return
  }
  addressFormStatus.value = `Valid: ${JSON.stringify(addressFormRef.value.getValues())}`
}

const addressExposeRef = ref<InputAddressExpose>()
const exposeOutput = ref<string>('No expose action executed yet')

const handleRunLocate = async (): Promise<void> => {
  const result = await addressExposeRef.value?.locate()
  exposeOutput.value = result
    ? `Located: ${result.data?.formattedAddress ?? JSON.stringify(result.coordinates)}`
    : 'Locate returned undefined'
}

const isLifecycleMounted = ref<boolean>(true)
</script>

<template>
  <D1Page label="InputAddress">
    <D1Section description="Street address autocomplete input extending InputPlace with hidden country/city scoping, browser geolocation reverse-geocoding button, dual v-model, and Field validation">
      <D1Group label="0. Live OpenStreetMap / Nominatim + Browser Geolocation (No API Key Required)">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoFlex>
              <D1Input v-model="liveOsmCountry" label="Hidden country"/>
              <D1Input v-model="liveOsmCity" label="Hidden city"/>
            </DemoFlex>
            <D1InputAddress
              v-model="liveOsmAddress"
              v-model:place="liveOsmPlace"
              v-model:coordinates="liveOsmCoordinates"
              provider="openStreetMap"
              :country="liveOsmCountry || undefined"
              :city="liveOsmCity || undefined"
              label="Live Street Address (OpenStreetMap Nominatim)"
              placeholder="Type e.g. Bach Dang, Le Loi..."
              helper-message="Live Nominatim autocomplete & browser geolocation reverse geocoding — no API key required"
              show-geolocation
              :delay="400"
            />
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Block>
              <DemoValue label="provider" value="openStreetMap (Nominatim)"/>
              <DemoValue label="v-model (address)" :value="liveOsmAddress || '—'"/>
              <DemoValue label="v-model:place" :value="liveOsmPlace ? `${liveOsmPlace.street || liveOsmPlace.name}, ${liveOsmPlace.city} (${liveOsmPlace.countryCode || '—'})` : '—'"/>
              <DemoValue label="v-model:coordinates" :value="liveOsmCoordinates ? `${liveOsmCoordinates.latitude.toFixed(5)}, ${liveOsmCoordinates.longitude.toFixed(5)}` : '—'"/>
            </D1Block>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="1. Geolocation Auto-Fill Modes (success, coordinatesOnly, delayed, denied)">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoFlex>
              <D1Button label="success" size="sm" :primary="geolocationMode === 'success'" :outline="geolocationMode !== 'success'" @click="geolocationMode = 'success'"/>
              <D1Button label="coordinatesOnly" size="sm" :primary="geolocationMode === 'coordinatesOnly'" :outline="geolocationMode !== 'coordinatesOnly'" @click="geolocationMode = 'coordinatesOnly'"/>
              <D1Button label="delayed (650ms)" size="sm" :primary="geolocationMode === 'delayed'" :outline="geolocationMode !== 'delayed'" @click="geolocationMode = 'delayed'"/>
              <D1Button label="denied (error)" size="sm" :primary="geolocationMode === 'denied'" :outline="geolocationMode !== 'denied'" @click="geolocationMode = 'denied'"/>
            </DemoFlex>
            <D1InputAddress
              v-model="baselineAddress"
              v-model:place="baselinePlace"
              v-model:coordinates="baselineCoordinates"
              label="Delivery Street Address"
              show-geolocation
              :places-service="baselinePlacesService"
              :geolocation="baselineGeolocation"
              :delay="80"
              helper-message="Click the location icon button or type 'Bach', 'Le Loi', 'Tverskaya'"
              @locate="handleLocate"
              @select="handleSelect"
              @error="handleError"
            />
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Block>
              <DemoValue label="v-model (address)" :value="baselineAddress || '—'"/>
              <DemoValue label="v-model:place" :value="baselinePlace ? `${baselinePlace.street} ${baselinePlace.houseNumber}, ${baselinePlace.city}` : '—'"/>
              <DemoValue label="v-model:coordinates" :value="baselineCoordinates ? `${baselineCoordinates.latitude}, ${baselineCoordinates.longitude}` : '—'"/>
              <DemoValue v-if="geolocationEvents.length" label="Events" :value="geolocationEvents.join(' | ')"/>
            </D1Block>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="2. Cascading Location Form (Country → City → Address with Hidden Prefixes)">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <D1InputPlace
              v-model="cascadeCountry"
              v-model:place="cascadeCountryData"
              label="1. Country"
              place-type="country"
              :places-service="baselinePlacesService"
              :min-query="1"
              :delay="50"
              strict
            />
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1InputPlace
              v-model="cascadeCity"
              v-model:place="cascadeCityData"
              label="2. City (hidden country)"
              place-type="city"
              :country="cascadeCountry"
              :country-code="cascadeCountryCode"
              :places-service="baselinePlacesService"
              :min-query="1"
              :delay="50"
              strict
            />
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1InputAddress
              v-model="cascadeAddress"
              v-model:coordinates="cascadeAddressCoordinates"
              label="3. Street Address (hidden country + city)"
              placeholder="Type Central, Bach, Tverskaya..."
              :country="cascadeCountry"
              :country-code="cascadeCountryCode"
              :city="cascadeCity"
              show-geolocation
              :places-service="cascadeAddressService"
              :geolocation="baselineGeolocation"
              :delay="50"
            />
          </D1GridItem>
        </D1Grid>
        <DemoValue label="Outgoing address serverQuery" :value="cascadeServerQuery"/>
        <DemoValue label="Resolved coordinates" :value="cascadeAddressCoordinates ? `${cascadeAddressCoordinates.latitude}, ${cascadeAddressCoordinates.longitude}` : '—'"/>
      </D1Group>

      <D1Group label="3. Dual v-model (valueMode='object'), Custom Icon & Appearances">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1InputAddress
              v-model="objectAddress"
              label="valueMode='object' + custom iconGeolocation='near_me'"
              value-mode="object"
              show-geolocation
              icon-geolocation="near_me"
              :places-service="baselinePlacesService"
              :geolocation="baselineGeolocation"
              :delay="80"
            />
            <DemoValue label="Object address" :value="objectAddress ? `${objectAddress.formattedAddress} (${objectAddress.postalCode})` : 'undefined'"/>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoFlex>
              <DemoBox><D1InputAddress label="Outlined" outlined show-geolocation value="42 Bach Dang"/></DemoBox>
              <DemoBox><D1InputAddress label="Filled" filled show-geolocation value="12 Le Loi"/></DemoBox>
              <DemoBox><D1InputAddress label="Tonal Emerald" tonal palette="emerald" show-geolocation value="88 Century Ave"/></DemoBox>
            </DemoFlex>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="4. States, Validation & D1Form">
        <DemoFlex>
          <DemoBox><D1InputAddress label="Disabled (+ geo disabled)" disabled show-geolocation value="Blocked street"/></DemoBox>
          <DemoBox><D1InputAddress label="Readonly" readonly show-geolocation value="Fixed street"/></DemoBox>
          <DemoBox><D1InputAddress label="Loading" loading show-geolocation value="Locating..."/></DemoBox>
          <DemoBox>
            <D1Skeleton :active="true">
              <D1InputAddress label="Skeleton" is-skeleton/>
            </D1Skeleton>
          </DemoBox>
          <DemoBox>
            <D1InputAddress
              label="Validation Error"
              show-geolocation
              validation-message="House number is required"
              force-show-message
            />
          </DemoBox>
        </DemoFlex>
        <D1Form ref="addressFormRef" v-model="addressFormValues" @submit.prevent="handleAddressFormSubmit">
          <D1InputAddress
            name="shippingAddress"
            label="Required Shipping Address"
            required
            show-geolocation
            :places-service="baselinePlacesService"
            :geolocation="baselineGeolocation"
          />
          <DemoFlex>
            <D1Button type="submit" label="Submit Form" size="sm"/>
            <D1Button type="button" label="Reset Form" size="sm" outline @click="addressFormRef?.reset(); addressFormStatus = 'Reset'"/>
          </DemoFlex>
        </D1Form>
        <DemoValue label="Form status" :value="addressFormStatus"/>
      </D1Group>

      <D1Group label="5. Slots + Geolocation Coexistence, Expose API, Dark Mode, RTL & Lifecycle">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1InputAddress
              ref="addressExposeRef"
              label="Slots + Exposed locate()"
              country="Vietnam"
              city="Da Nang"
              show-geolocation
              :places-service="baselinePlacesService"
              :geolocation="baselineGeolocation"
            >
              <template #leading><span>[HOME]</span></template>
              <template #trailing><span>[EXTRA]</span></template>
            </D1InputAddress>
            <DemoFlex>
              <D1Button label="locate()" size="sm" @click="handleRunLocate"/>
              <D1Button label="getServerQuery('15 Le Duan')" size="sm" outline @click="exposeOutput = addressExposeRef?.getServerQuery('15 Le Duan') ?? ''"/>
              <D1Button label="clear()" size="sm" outline @click="addressExposeRef?.clear(); exposeOutput = 'Cleared'"/>
            </DemoFlex>
            <DemoValue label="Expose output" :value="exposeOutput"/>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Surface class="d1-dark d1-color--onSurface" elevation="sm">
              <D1Block>
                <D1TextLabel>Dark Mode (.d1-dark)</D1TextLabel>
                <D1InputAddress label="Dark Address" show-geolocation value="42 Bach Dang" :geolocation="baselineGeolocation"/>
              </D1Block>
            </D1Surface>
            <D1Block dir="rtl">
              <D1TextLabel>RTL (dir="rtl")</D1TextLabel>
              <D1InputAddress label="عنوان الشارع" show-geolocation value="شارع 42" :geolocation="baselineGeolocation"/>
            </D1Block>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox style="width: 260px; max-width: 100%">
              <D1InputAddress label="Narrow (260px)" show-geolocation value="42 Bach Dang, Hai Chau, Da Nang"/>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Button :label="isLifecycleMounted ? 'Unmount (v-if)' : 'Mount (v-if)'" size="sm" outline @click="isLifecycleMounted = !isLifecycleMounted"/>
            <D1InputAddress v-if="isLifecycleMounted" label="Lifecycle InputAddress" show-geolocation :geolocation="baselineGeolocation"/>
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
