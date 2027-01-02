<script setup lang="ts">
import { computed, ref, type ShallowUnwrapRef } from 'vue'
import type { FieldValidationItem } from '@dxtmisha/constructor'
import type { FormElementsValues, FormExpose } from '@dxtmisha/constructor/Form'
import type {
  InputPlaceErrorEvent,
  InputPlaceExpose,
  InputPlaceSelectEvent
} from '@dxtmisha/constructor/InputPlace'
import type {
  MapCoordinates,
  MapPlaceData,
  PlaceAutocompleteOptions,
  PlaceSuggestion,
  PlaceType
} from '@dxtmisha/maps'

import {
  createDemoPlacesService,
  createRaceDemoPlacesService,
  DEMO_PLACES,
  type DemoPendingRaceRequest,
  type DemoPlacesMode
} from '../../media/maps/mapDemoFixtures'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const allPlaceTypes: readonly PlaceType[] = [
  'country',
  'region',
  'city',
  'district',
  'street',
  'address',
  'pointOfInterest'
]

// 0. Live OpenStreetMap / Nominatim (no API key required)
const liveOsmPlaceType = ref<PlaceType>('city')
const liveOsmCountry = ref<string>('Vietnam')
const liveOsmCountryCode = ref<string>('VN')
const liveOsmValue = ref<string>('')
const liveOsmPlace = ref<MapPlaceData | undefined>()
const liveOsmCoordinates = ref<MapCoordinates | undefined>()

// 1. Baseline & telemetry
const baselineValue = ref<string>('')
const baselinePlace = ref<MapPlaceData | undefined>()
const baselineCoordinates = ref<MapCoordinates | undefined>()
const baselineServerQuery = ref<string>('—')
const baselineServerOptions = ref<string>('—')
const baselineEventLog = ref<string[]>([])

const pushLog = (name: string, payload: unknown): void => {
  const entry = `${name}: ${JSON.stringify(payload)}`
  baselineEventLog.value = [entry, ...baselineEventLog.value.slice(0, 7)]
}

const baselineService = createDemoPlacesService({
  onQuery: (serverQuery: string, options?: PlaceAutocompleteOptions) => {
    baselineServerQuery.value = serverQuery
    baselineServerOptions.value = JSON.stringify(options ?? {})
  }
})

const handleBaselineSelect = (event: InputPlaceSelectEvent): void => {
  pushLog('select', {
    value: event.value,
    placeType: event.placeType,
    country: event.place?.getCountry() ?? event.data.country,
    city: event.place?.getCity() ?? event.data.city,
    coordinates: event.coordinates
  })
}

const handleBaselineSuggestions = (items: PlaceSuggestion[], serverQuery: string): void => {
  pushLog('suggestions', { count: items.length, serverQuery })
}

const handleBaselineError = (event: InputPlaceErrorEvent): void => {
  pushLog('error', { serverQuery: event.serverQuery, error: String(event.error) })
}

// 2. All 7 place types
const sharedPlacesService = createDemoPlacesService()
const valuesByType = ref<Record<PlaceType, string>>({
  country: '',
  region: '',
  city: '',
  district: '',
  street: '',
  address: '',
  pointOfInterest: ''
})

// 3. Hidden prefix configurator & duplicate-street scoping comparison
const prefixCountry = ref<string>('Vietnam')
const prefixCountryCode = ref<string>('VN')
const prefixRegion = ref<string>('Da Nang Municipality')
const prefixCity = ref<string>('Da Nang')
const prefixDistrict = ref<string>('')
const prefixStreet = ref<string>('')
const prefixCustom = ref<string>('')
const prefixSeparator = ref<string>(', ')
const prefixInputValue = ref<string>('')
const prefixLastQuery = ref<string>('—')

const prefixService = createDemoPlacesService({
  onQuery: (serverQuery: string) => {
    prefixLastQuery.value = serverQuery
  }
})

const duplicateVietnamValue = ref<string>('')
const duplicateVietnamQuery = ref<string>('—')
const duplicateVietnamService = createDemoPlacesService({
  onQuery: (serverQuery: string) => {
    duplicateVietnamQuery.value = serverQuery
  }
})

const duplicateRussiaValue = ref<string>('')
const duplicateRussiaQuery = ref<string>('—')
const duplicateRussiaService = createDemoPlacesService({
  onQuery: (serverQuery: string) => {
    duplicateRussiaQuery.value = serverQuery
  }
})

// 4. Dual v-model modes (string vs object)
const stringModeModel = ref<string>('Da Nang')
const initialObjectRecord = DEMO_PLACES.find(item => item.id === 'city-hcm')!
const initialObjectData: MapPlaceData = {
  id: initialObjectRecord.id,
  name: initialObjectRecord.name,
  formattedAddress: initialObjectRecord.formattedAddress,
  country: initialObjectRecord.country,
  countryCode: initialObjectRecord.countryCode,
  region: initialObjectRecord.region,
  city: initialObjectRecord.city,
  district: '',
  street: '',
  houseNumber: '',
  postalCode: initialObjectRecord.postalCode ?? '700000',
  coordinates: initialObjectRecord.coordinates,
  types: initialObjectRecord.types
}
const objectModeModel = ref<MapPlaceData | undefined>(initialObjectData)
const objectModeCoordinates = ref<MapCoordinates | undefined>(initialObjectData.coordinates)

// 5. Async scenarios & out-of-order race simulator
const asyncMode = ref<DemoPlacesMode>('normal')
const asyncValue = ref<string>('')
const asyncStatus = ref<string>('Ready (normal mode)')
const asyncService = createDemoPlacesService({
  getMode: () => asyncMode.value,
  delayMs: 700,
  onQuery: (serverQuery: string) => {
    asyncStatus.value = `Querying (${asyncMode.value}): ${serverQuery}`
  }
})

const racePending = ref<readonly DemoPendingRaceRequest[]>([])
const raceValue = ref<string>('')
const raceLog = ref<string>('Type "Da", then "Ha", then release request #2 before #1')
const raceController = createRaceDemoPlacesService((queue) => {
  racePending.value = queue
})
const raceRef = ref<InputPlaceExpose>()

// 6. Dynamic states
const dynamicValue = ref<string>('Hanoi')
const isDynamicDisabled = ref<boolean>(false)
const isDynamicReadonly = ref<boolean>(false)
const isDynamicLoading = ref<boolean>(false)
const isDynamicSkeleton = ref<boolean>(false)

// 7. Native form & D1Form
const nativeFormCity = ref<string>('')
const nativeFormStatus = ref<string>('Not submitted')

const d1FormRef = ref<FormExpose>()
const d1FormValues = ref<FormElementsValues>({
  destinationCity: ''
})
const d1FormStatus = ref<string>('Not submitted')

const handleD1FormSubmit = (): void => {
  if (!d1FormRef.value?.checkValidity()) {
    d1FormStatus.value = 'D1Form invalid (blocked)'
    return
  }

  d1FormStatus.value = `D1Form valid: ${JSON.stringify(d1FormRef.value.getValues())}`
}

const handleD1FormReset = (): void => {
  d1FormRef.value?.reset()
  d1FormStatus.value = 'D1Form reset'
}

// 8. Expose API
const exposedPlaceRef = ref<ShallowUnwrapRef<InputPlaceExpose>>()
const exposeOutput = ref<string>('No expose action executed yet')

const handleInspectExpose = (): void => {
  exposeOutput.value = JSON.stringify({
    value: exposedPlaceRef.value?.getValue(),
    placeData: exposedPlaceRef.value?.getPlaceData()?.name ?? null,
    placeModelCountry: exposedPlaceRef.value?.getPlace()?.getCountry() ?? null,
    serverQuery: exposedPlaceRef.value?.getServerQuery('Da'),
    suggestionsCount: exposedPlaceRef.value?.suggestions?.length ?? 0,
    valid: exposedPlaceRef.value?.checkValidity()
  })
}

const handleProgrammaticSearch = async (): Promise<void> => {
  const results = await exposedPlaceRef.value?.search('Da')
  exposeOutput.value = `search('Da') returned ${results?.length ?? 0} suggestion(s)`
}

// 9. Events & lifecycle
const lastInputEvent = ref<string>('—')
const handleFieldInput = (
  domEvent: Event | InputEvent | undefined,
  item: FieldValidationItem<string | MapPlaceData | undefined>
): void => {
  lastInputEvent.value = `${domEvent?.type ?? 'clear'}: ${JSON.stringify(item.value)}`
}

const isLifecycleMounted = ref<boolean>(true)
const selectedObjectSummary = computed<string>(() => (
  objectModeModel.value
    ? `${objectModeModel.value.city} (${objectModeModel.value.countryCode}) @ ${objectModeModel.value.coordinates?.latitude}, ${objectModeModel.value.coordinates?.longitude}`
    : 'undefined'
))
</script>

<template>
  <D1Page label="InputPlace">
    <D1Section description="Unified geographic place autocomplete input (country, region, city, district, street, address, POI) with hidden server query prefixes, dual string/object v-model, async race protection, and Field validation">
      <D1Group label="0. Live OpenStreetMap / Nominatim (No API Key Required)">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoFlex>
              <D1Select
                v-model="liveOsmPlaceType"
                label="placeType"
                :option="allPlaceTypes.map(type => ({ label: type, value: type }))"
              />
              <D1Input v-model="liveOsmCountry" label="Hidden country"/>
              <D1Input v-model="liveOsmCountryCode" label="countryCode (ISO)"/>
            </DemoFlex>
            <D1InputPlace
              v-model="liveOsmValue"
              v-model:place="liveOsmPlace"
              v-model:coordinates="liveOsmCoordinates"
              provider="openStreetMap"
              :place-type="liveOsmPlaceType"
              :country="liveOsmCountry || undefined"
              :country-code="liveOsmCountryCode || undefined"
              label="Search Live Place (OpenStreetMap Nominatim)"
              placeholder="Type e.g. Da Nang, Hanoi, Moscow..."
              helper-message="Live Nominatim requests — no API key required"
              :delay="400"
            />
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Block>
              <DemoValue label="provider" value="openStreetMap (Nominatim)"/>
              <DemoValue label="v-model" :value="liveOsmValue || '—'"/>
              <DemoValue label="v-model:place" :value="liveOsmPlace ? `${liveOsmPlace.name || liveOsmPlace.city} (${liveOsmPlace.countryCode || '—'})` : '—'"/>
              <DemoValue label="formattedAddress" :value="liveOsmPlace?.formattedAddress || '—'"/>
              <DemoValue label="v-model:coordinates" :value="liveOsmCoordinates ? `${liveOsmCoordinates.latitude.toFixed(5)}, ${liveOsmCoordinates.longitude.toFixed(5)}` : '—'"/>
            </D1Block>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="1. Interactive Baseline, v-model:place, v-model:coordinates & Event Telemetry">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1InputPlace
              v-model="baselineValue"
              v-model:place="baselinePlace"
              v-model:coordinates="baselineCoordinates"
              label="Search City (Vietnam scoped)"
              placeholder="Type Da, Ha, Ho..."
              place-type="city"
              country="Vietnam"
              country-code="VN"
              :places-service="baselineService"
              :delay="100"
              helper-message="Hidden country=Vietnam & countryCode=VN are sent only to server"
              @select="handleBaselineSelect"
              @suggestions="handleBaselineSuggestions"
              @error="handleBaselineError"
              @input="handleFieldInput"
            />
            <DemoFlex>
              <D1Button label="Set 'Da Nang'" size="sm" @click="baselineValue = 'Da Nang'"/>
              <D1Button label="Clear" size="sm" outline @click="baselineValue = ''; baselinePlace = undefined; baselineCoordinates = undefined"/>
            </DemoFlex>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Block>
              <DemoValue label="v-model (string)" :value="baselineValue || '—'"/>
              <DemoValue label="v-model:place" :value="baselinePlace ? baselinePlace.formattedAddress : '—'"/>
              <DemoValue label="v-model:coordinates" :value="baselineCoordinates ? `${baselineCoordinates.latitude}, ${baselineCoordinates.longitude}` : '—'"/>
              <DemoValue label="Outgoing serverQuery" :value="baselineServerQuery"/>
              <DemoValue label="Outgoing options" :value="baselineServerOptions"/>
              <DemoValue label="Last input event" :value="lastInputEvent"/>
              <DemoValue v-if="baselineEventLog.length" label="Event log" :value="baselineEventLog.join(' | ')"/>
            </D1Block>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="2. All 7 placeType Variants in One Constructor">
        <D1Grid>
          <D1GridItem v-for="kind in allPlaceTypes" :key="kind" base="12" sm="6" md="4">
            <D1InputPlace
              v-model="valuesByType[kind]"
              :label="`placeType=&quot;${kind}&quot;`"
              :place-type="kind"
              :places-service="sharedPlacesService"
              :min-query="1"
              :delay="80"
              strict
              placeholder="Type a letter (a, d, m, s, v...)"
            />
            <DemoValue :label="kind" :value="valuesByType[kind] || '—'"/>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="3. Hidden Server Query Prefixes & Duplicate Street Disambiguation">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1Block>
              <D1Grid>
                <D1GridItem base="6"><D1Input v-model="prefixCountry" label="Hidden country"/></D1GridItem>
                <D1GridItem base="6"><D1Input v-model="prefixCountryCode" label="countryCode"/></D1GridItem>
                <D1GridItem base="6"><D1Input v-model="prefixRegion" label="Hidden region"/></D1GridItem>
                <D1GridItem base="6"><D1Input v-model="prefixCity" label="Hidden city"/></D1GridItem>
                <D1GridItem base="6"><D1Input v-model="prefixDistrict" label="Hidden district"/></D1GridItem>
                <D1GridItem base="6"><D1Input v-model="prefixStreet" label="Hidden street"/></D1GridItem>
                <D1GridItem base="6"><D1Input v-model="prefixCustom" label="queryPrefix"/></D1GridItem>
                <D1GridItem base="6"><D1Input v-model="prefixSeparator" label="querySeparator"/></D1GridItem>
              </D1Grid>
              <D1InputPlace
                v-model="prefixInputValue"
                label="Visible user input (prefixes stay hidden)"
                placeholder="Type Bach, Central, Dragon..."
                place-type="address"
                :country="prefixCountry || undefined"
                :country-code="prefixCountryCode || undefined"
                :region="prefixRegion || undefined"
                :city="prefixCity || undefined"
                :district="prefixDistrict || undefined"
                :street="prefixStreet || undefined"
                :query-prefix="prefixCustom || undefined"
                :query-separator="prefixSeparator"
                :places-service="prefixService"
                :delay="80"
              />
              <DemoValue label="Composed server query sent" :value="prefixLastQuery"/>
            </D1Block>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Block>
              <D1TextLabel>Type "Central" in both fields to compare hidden scoping</D1TextLabel>
              <D1InputPlace
                v-model="duplicateVietnamValue"
                label="Scoped to Vietnam / Da Nang"
                placeholder="Type Central..."
                place-type="address"
                country="Vietnam"
                country-code="VN"
                city="Da Nang"
                :places-service="duplicateVietnamService"
                :delay="50"
              />
              <DemoValue label="VN serverQuery" :value="duplicateVietnamQuery"/>
              <D1InputPlace
                v-model="duplicateRussiaValue"
                label="Scoped to Russia / Moscow"
                placeholder="Type Central..."
                place-type="address"
                country="Russia"
                country-code="RU"
                city="Moscow"
                :places-service="duplicateRussiaService"
                :delay="50"
              />
              <DemoValue label="RU serverQuery" :value="duplicateRussiaQuery"/>
            </D1Block>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="4. Dual v-model Modes (valueMode='string' vs valueMode='object')">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1InputPlace
              v-model="stringModeModel"
              label="valueMode='string'"
              place-type="city"
              value-mode="string"
              :places-service="sharedPlacesService"
              :delay="80"
            />
            <DemoFlex>
              <D1Button label="Set 'Hanoi'" size="sm" @click="stringModeModel = 'Hanoi'"/>
              <D1Button label="Clear" size="sm" outline @click="stringModeModel = ''"/>
            </DemoFlex>
            <DemoValue label="String v-model" :value="stringModeModel || '—'"/>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1InputPlace
              v-model="objectModeModel"
              v-model:coordinates="objectModeCoordinates"
              label="valueMode='object'"
              place-type="city"
              value-mode="object"
              :places-service="sharedPlacesService"
              :delay="80"
            />
            <DemoFlex>
              <D1Button label="Restore HCM object" size="sm" @click="objectModeModel = initialObjectData"/>
              <D1Button label="Clear" size="sm" outline @click="objectModeModel = undefined"/>
            </DemoFlex>
            <DemoValue label="Object v-model" :value="selectedObjectSummary"/>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="5. Async Scenarios (delayed, empty, error/recovery) & Out-of-Order Race Queue">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1Block>
              <DemoFlex>
                <D1Button label="normal" size="sm" :primary="asyncMode === 'normal'" :outline="asyncMode !== 'normal'" @click="asyncMode = 'normal'"/>
                <D1Button label="delayed (700ms)" size="sm" :primary="asyncMode === 'delayed'" :outline="asyncMode !== 'delayed'" @click="asyncMode = 'delayed'"/>
                <D1Button label="empty" size="sm" :primary="asyncMode === 'empty'" :outline="asyncMode !== 'empty'" @click="asyncMode = 'empty'"/>
                <D1Button label="error (503)" size="sm" :primary="asyncMode === 'error'" :outline="asyncMode !== 'error'" @click="asyncMode = 'error'"/>
              </DemoFlex>
              <D1InputPlace
                v-model="asyncValue"
                label="Async Mode InputPlace"
                placeholder="Type Da or Moscow..."
                place-type="city"
                :places-service="asyncService"
                :delay="80"
                @suggestions="(items, query) => { asyncStatus = `Loaded ${items.length} item(s) for '${query}'` }"
                @error="(event) => { asyncStatus = `Error for '${event.serverQuery}': ${String(event.error)}` }"
              />
              <DemoValue label="Async status" :value="asyncStatus"/>
            </D1Block>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Block>
              <D1InputPlace
                ref="raceRef"
                v-model="raceValue"
                label="Latest-Request-Wins Race Simulator"
                placeholder="Type Da then Ha..."
                place-type="city"
                :places-service="raceController.service"
                :delay="0"
                :min-query="2"
                @suggestions="(items, query) => { raceLog = `Applied ${items.length} result(s) for '${query}'` }"
              />
              <DemoFlex>
                <D1Button label="Queue #1 ('Da')" size="sm" outline @click="raceRef?.search('Da')"/>
                <D1Button label="Queue #2 ('Mo')" size="sm" outline @click="raceRef?.search('Mo')"/>
                <D1Button label="Clear Queue" size="sm" outline @click="raceController.clear()"/>
              </DemoFlex>
              <DemoFlex v-for="requestItem in racePending" :key="requestItem.id">
                <D1Button :label="`Resolve #${requestItem.id} (${requestItem.serverQuery})`" size="sm" @click="requestItem.resolve()"/>
                <D1Button :label="`Reject #${requestItem.id}`" size="sm" outline @click="requestItem.reject()"/>
              </DemoFlex>
              <DemoValue label="Race state" :value="raceLog"/>
            </D1Block>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="6. Behavior Options (minQuery, delay, limit, strict, fetchDetails, openOnFocus, type=search)">
        <D1Grid>
          <D1GridItem base="12" sm="6" md="4">
            <D1InputPlace
              label="minQuery=1, delay=0, limit=2"
              place-type="city"
              :min-query="1"
              :delay="0"
              :limit="2"
              :places-service="sharedPlacesService"
            />
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1InputPlace
              label="fetchDetails=false + openOnFocus"
              place-type="city"
              :fetch-details="false"
              open-on-focus
              :delay="50"
              :places-service="sharedPlacesService"
            />
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1InputPlace
              label="type='search' + icon='location_on'"
              type="search"
              icon="location_on"
              place-type="pointOfInterest"
              :delay="50"
              :places-service="sharedPlacesService"
            />
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="7. Appearances, Palettes, States & Validation">
        <DemoFlex>
          <DemoBox><D1InputPlace label="Classic (default)" value="Da Nang"/></DemoBox>
          <DemoBox><D1InputPlace label="Filled" filled value="Hanoi"/></DemoBox>
          <DemoBox><D1InputPlace label="Outlined" outlined value="Moscow"/></DemoBox>
          <DemoBox><D1InputPlace label="Tonal" tonal value="Shanghai"/></DemoBox>
          <DemoBox><D1InputPlace label="Boxed" boxed value="Tokyo"/></DemoBox>
          <DemoBox><D1InputPlace label="Basic" basic value="Saigon"/></DemoBox>
          <DemoBox><D1InputPlace label="Palette Blue" outlined palette="blue" value="Blue"/></DemoBox>
          <DemoBox><D1InputPlace label="Palette Emerald" tonal palette="emerald" value="Emerald"/></DemoBox>
          <DemoBox><D1InputPlace label="Palette Red" outlined palette="red" value="Red"/></DemoBox>
          <DemoBox><D1InputPlace label="Disabled" disabled value="Blocked city"/></DemoBox>
          <DemoBox><D1InputPlace label="Readonly" readonly value="Readonly city"/></DemoBox>
          <DemoBox><D1InputPlace label="Loading" loading value="Searching..."/></DemoBox>
          <DemoBox>
            <D1Skeleton :active="true">
              <D1InputPlace label="Skeleton" is-skeleton/>
            </D1Skeleton>
          </DemoBox>
          <DemoBox>
            <D1InputPlace
              label="Validation Error"
              validation-message="Please select a valid city"
              force-show-message
            />
          </DemoBox>
          <DemoBox>
            <D1InputPlace
              label="Warning + Counter"
              warning
              warning-message="Outside standard delivery zone"
              counter-show
              :maxlength="40"
              value="Remote Island"
            />
          </DemoBox>
        </DemoFlex>
        <D1Skeleton :active="isDynamicSkeleton">
          <D1InputPlace
            v-model="dynamicValue"
            label="Dynamic State InputPlace"
            :disabled="isDynamicDisabled"
            :readonly="isDynamicReadonly"
            :loading="isDynamicLoading"
            :is-skeleton="isDynamicSkeleton"
            :places-service="sharedPlacesService"
          />
        </D1Skeleton>
        <DemoFlex>
          <D1Button label="Toggle Disabled" size="sm" outline @click="isDynamicDisabled = !isDynamicDisabled"/>
          <D1Button label="Toggle Readonly" size="sm" outline @click="isDynamicReadonly = !isDynamicReadonly"/>
          <D1Button label="Toggle Loading" size="sm" outline @click="isDynamicLoading = !isDynamicLoading"/>
          <D1Button label="Toggle Skeleton" size="sm" outline @click="isDynamicSkeleton = !isDynamicSkeleton"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="8. Form Integration (Native <form> & D1Form)">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <form
              @submit.prevent="nativeFormStatus = nativeFormCity ? `Submitted: ${nativeFormCity}` : 'Blocked (required)'"
              @reset.prevent="nativeFormCity = ''; nativeFormStatus = 'Reset'"
            >
              <D1InputPlace
                v-model="nativeFormCity"
                name="native-city"
                label="Required City (native form)"
                required
                :places-service="sharedPlacesService"
                :delay="50"
              />
              <DemoFlex>
                <D1Button type="submit" label="Submit" size="sm"/>
                <D1Button type="reset" label="Reset" size="sm" outline/>
              </DemoFlex>
            </form>
            <DemoValue label="Native form status" :value="nativeFormStatus"/>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Form ref="d1FormRef" v-model="d1FormValues" @submit.prevent="handleD1FormSubmit">
              <D1InputPlace
                name="destinationCity"
                label="D1Form City (required)"
                required
                :places-service="sharedPlacesService"
                :delay="50"
              />
              <DemoFlex>
                <D1Button type="submit" label="Submit D1Form" size="sm"/>
                <D1Button type="button" label="Reset D1Form" size="sm" outline @click="handleD1FormReset"/>
              </DemoFlex>
            </D1Form>
            <DemoValue label="D1Form status" :value="d1FormStatus"/>
            <DemoValue label="D1Form values" :value="d1FormValues"/>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="9. Slots, Expose API, Dark Mode, RTL, Narrow Container & Lifecycle">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1InputPlace value="Slotted place" :places-service="sharedPlacesService">
              <template #label><strong>Custom #label</strong></template>
              <template #leading><span>[PIN]</span></template>
              <template #prefix><span>VN:</span></template>
              <template #suffix><span>GPS</span></template>
              <template #trailing><span>[END]</span></template>
              <template #caption><span>Custom #caption hint</span></template>
            </D1InputPlace>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1InputPlace
              ref="exposedPlaceRef"
              label="Programmatic Expose Control"
              country="Vietnam"
              :places-service="sharedPlacesService"
              :delay="0"
            />
            <DemoFlex>
              <D1Button label="search('Da')" size="sm" @click="handleProgrammaticSearch"/>
              <D1Button label="setValue('Hanoi')" size="sm" outline @click="exposedPlaceRef?.setValue('Hanoi'); handleInspectExpose()"/>
              <D1Button label="clear()" size="sm" outline @click="exposedPlaceRef?.clear(); handleInspectExpose()"/>
              <D1Button label="Inspect Expose" size="sm" outline @click="handleInspectExpose"/>
            </DemoFlex>
            <DemoValue label="Expose output" :value="exposeOutput"/>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Surface class="d1-dark d1-color--onSurface" elevation="sm">
              <D1Block>
                <D1TextLabel>Dark Mode (.d1-dark)</D1TextLabel>
                <D1InputPlace label="Dark Place" value="Da Nang" :places-service="sharedPlacesService" :delay="50"/>
              </D1Block>
            </D1Surface>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Block dir="rtl">
              <D1TextLabel>RTL (dir="rtl") + Unicode / XSS Boundary</D1TextLabel>
              <D1InputPlace label="الموقع" value="Đà Nẵng · Москва · 上海" :places-service="sharedPlacesService" :delay="50"/>
            </D1Block>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox style="width: 240px; max-width: 100%">
              <D1InputPlace label="Narrow (240px)" value="<script>alert(1)</script> LongCityNameWithoutSpaces" :places-service="sharedPlacesService"/>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Button :label="isLifecycleMounted ? 'Unmount (v-if)' : 'Mount (v-if)'" size="sm" outline @click="isLifecycleMounted = !isLifecycleMounted"/>
            <D1InputPlace v-if="isLifecycleMounted" label="Lifecycle InputPlace" :places-service="sharedPlacesService"/>
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
