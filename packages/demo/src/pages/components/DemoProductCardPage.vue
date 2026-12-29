<script setup lang="ts">
import { computed, ref } from 'vue'

import { useDemoEvent } from '../../composables/useDemoEvent'
import { toDemoGallery, toDemoPicture } from '../../composables/useDemoPictures'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const image = toDemoPicture(2)
const portrait = toDemoPicture(3)
const slides = toDemoGallery(3).map(item => ({ value: item.key, image: item.image }))
const buy = [{ label: 'Buy', value: 'buy' }]
const two = [{ label: 'Buy', value: 'buy' }, { label: 'Compare', value: 'compare', outline: true }]
const like = [{ icon: 'favorite', value: 'favorite', secondary: true, ariaLabel: 'Favorite' }]

const full = {
  image,
  badges: ['New'],
  brand: 'Acme',
  label: 'Wireless headphones',
  description: 'Noise cancelling, 30 hours of playback',
  rating: 4.5,
  ratingCount: 128,
  price: 75,
  priceOld: 100,
  currency: 'USD',
  stock: 'In stock',
  actionsList: buy,
  mediaActionsList: like
}

const { eventName, onEvent } = useDemoEvent()
const events = ref<string[]>([])
const log = (event: string): void => {
  onEvent(event)
  events.value = [event, ...events.value].slice(0, 8)
}

const horizontal = ref(false)
const stretched = ref(false)
const unavailable = ref(false)
const hideParts = ref(false)
const cart = ref(0)
const isSkeleton = ref(false)

const products = Array.from({ length: 8 }, (_, index) => ({
  key: `product-${index + 1}`,
  image: toDemoPicture(index + 1),
  label: 'Daily Delicious Beauty Protein Mix',
  price: 2500,
  priceOld: 2800,
  points: 11.7,
  unavailable: index === 3
}))
const slides8 = products.map(product => ({ key: product.key, value: product.key }))
const getProduct = (value: unknown) => products.find(product => product.key === value)
const favorites = ref<string[]>(['product-3'])
const toggleFavorite = (key: string) => {
  favorites.value = favorites.value.includes(key)
    ? favorites.value.filter(item => item !== key)
    : [...favorites.value, key]
}
const withLink = ref(true)
const withImage = ref(true)
const price = ref(75)

const state = computed(() => `horizontal=${horizontal.value}, stretched=${stretched.value}, unavailable=${unavailable.value}, skeleton=${isSkeleton.value}, link=${withLink.value}, image=${withImage.value}`)
</script>

<template>
  <D1Page label="ProductCard">
    <D1Section description="Product card assembled from CardMedia, Rating, Price and Actions. Every section has a slot.">
      <D1Group label="Full, minimal and single-section cards">
        <DemoFlex align="stretch">
          <div class="demo-product-card-page__card" data-testid="demo-card-full"><D1ProductCard v-bind="full"/></div>
          <div class="demo-product-card-page__card" data-testid="demo-card-title"><D1ProductCard label="Only a title"/></div>
          <div class="demo-product-card-page__card" data-testid="demo-card-empty"><D1ProductCard/></div>
          <div class="demo-product-card-page__card"><D1ProductCard label="Only price" :price="10" currency="USD"/></div>
          <div class="demo-product-card-page__card"><D1ProductCard label="Zero values" :price="0" :rating="0" :rating-count="0" currency="USD"/></div>
          <div class="demo-product-card-page__card"><D1ProductCard :image="image"/></div>
        </DemoFlex>
      </D1Group>

      <D1Group label="Grid: buttons stay on one line in cards of different height">
        <div class="demo-product-card-page__grid" data-testid="demo-card-grid">
          <D1ProductCard v-bind="full"/>
          <D1ProductCard :image="portrait" label="Portrait picture and a very long product name that takes several lines in a narrow column" :price="1234567" currency="VND" :actions-list="two"/>
          <D1ProductCard :image="image" label="Short" :price="5" currency="USD" :actions-list="buy"/>
          <D1ProductCard label="Supercalifragilisticexpialidocious_without_any_spaces_AAAAAAAAAAAAAAAAAAAA" brand="Very_long_brand_name_without_spaces" :actions-list="buy"/>
        </div>
      </D1Group>

      <D1Group label="schema: microdata of Product, Offer and AggregateRating">
        <DemoFlex align="start">
          <div class="demo-product-card-page__card" data-testid="demo-card-schema"><D1ProductCard v-bind="full" schema/></div>
        </DemoFlex>
      </D1Group>

      <D1Group label="media-bottom-actions slot: own button in the bottom corner of the picture">
        <DemoFlex align="start">
          <div class="demo-product-card-page__card" data-testid="demo-card-bottom-actions">
            <D1ProductCard v-bind="full" :actions-list="undefined">
              <template #mediaBottomActions>
                <D1Button icon="shopping_cart" aria-label="Add to cart" @click="cart++"/>
              </template>
            </D1ProductCard>
          </div>
        </DemoFlex>
        <DemoValue label="Added to cart" :value="cart"/>
      </D1Group>

      <D1Group label="Product cards inside CarouselMultiple">
        <D1CarouselMultiple :list="slides8" item-width="260px" arrows-position="outside" peek drag data-testid="demo-card-carousel">
          <template #item="{ item }">
            <D1ProductCard
              v-if="getProduct(item.value)"
              :image="getProduct(item.value)!.image"
              :label="getProduct(item.value)!.label"
              :badges="['Hit']"
              :price="getProduct(item.value)!.price"
              :price-old="getProduct(item.value)!.priceOld"
              :unavailable="getProduct(item.value)!.unavailable"
              currency="RUB"
              :price-attrs="{ discountHide: true, language: 'ru-RU' }"
            >
              <template #mediaActions>
                <D1Button
                  icon="favorite"
                  :secondary="!favorites.includes(String(item.value))"
                  aria-label="Favorite"
                  :aria-pressed="favorites.includes(String(item.value))"
                  @click="toggleFavorite(String(item.value))"
                />
              </template>
              <template v-if="!getProduct(item.value)!.unavailable" #mediaBottomActions>
                <D1Button icon="shopping_cart" aria-label="Add to cart" @click="cart++"/>
              </template>
              <template #priceSuffix>◆ {{ getProduct(item.value)!.points }}</template>
            </D1ProductCard>
          </template>
        </D1CarouselMultiple>
        <DemoValue label="Added to cart" :value="cart"/>
        <DemoValue label="Favorites" :value="favorites.join(', ')"/>
      </D1Group>

      <D1Group label="horizontal, stretched, unavailable">
        <DemoFlex align="start">
          <div class="demo-product-card-page__wide" data-testid="demo-card-horizontal"><D1ProductCard v-bind="full" horizontal/></div>
          <div class="demo-product-card-page__card" data-testid="demo-card-stretched"><D1ProductCard v-bind="full" href="#stretched" stretched/></div>
          <div class="demo-product-card-page__card" data-testid="demo-card-unavailable"><D1ProductCard v-bind="full" stock="Out of stock" unavailable/></div>
          <div class="demo-product-card-page__card" data-testid="demo-card-unavailable-silent"><D1ProductCard v-bind="full" :stock="undefined" unavailable/></div>
          <div class="demo-product-card-page__card"><D1Skeleton active><D1ProductCard v-bind="full" is-skeleton/></D1Skeleton></div>
          <div class="demo-product-card-page__wide"><D1Skeleton active><D1ProductCard v-bind="full" horizontal is-skeleton/></D1Skeleton></div>
        </DemoFlex>
      </D1Group>

      <D1Group label="badges-direction goes to CardMedia">
        <div class="demo-product-card-page__card" data-testid="demo-card-row">
          <D1ProductCard v-bind="full" :badges="['New', '-25%', 'Hit']" badges-direction="horizontal"/>
        </div>
      </D1Group>

      <D1Group label="autoplay-on-hover: hover anywhere on the card, also with a stretched link">
        <div class="demo-product-card-page__card" data-testid="demo-card-autoplay">
          <D1ProductCard v-bind="full" label="Wireless headphones, autoplay" :image="undefined" :carousel-attrs="{ list: slides }" autoplay-on-hover stretched href="#autoplay"/>
        </div>
      </D1Group>

      <D1Group label="Title link through router (clickTo), tags and events. A plain href opens natively, without an event">
        <DemoFlex align="start">
          <div class="demo-product-card-page__card">
            <D1ProductCard
              v-bind="full"
              :to="{ path: '/component-product-card', hash: '#product' }"
              data-testid="demo-card-events"
              @clickTo="() => log('clickTo')"
              @actions="(_: Event, options?: { value?: string }) => log(`actions ${options?.value}`)"
              @mediaActions="(_: Event, options?: { value?: string }) => log(`mediaActions ${options?.value}`)"
            />
          </div>
          <ul class="demo-product-card-page__card demo-product-card-page__list"><D1ProductCard label="tag=li, title-tag=h4" tag="li" title-tag="h4"/></ul>
        </DemoFlex>
        <DemoValue label="Last event" :value="eventName"/>
        <DemoValue label="Events" :value="events.join(' | ')"/>
      </D1Group>

      <D1Group label="Carousel in the media area">
        <div class="demo-product-card-page__card">
          <D1ProductCard v-bind="full" :image="undefined" :carousel-attrs="{ list: slides, selected: slides[0]?.value }"/>
        </div>
      </D1Group>

      <D1Group label="Section slots">
        <DemoFlex align="start">
          <div class="demo-product-card-page__card" data-testid="demo-card-slots">
            <D1ProductCard v-bind="full">
              <template #header="{ brand }">[header {{ brand }}]</template>
              <template #brand>[brand]</template>
              <template #title="{ label }">[title {{ label }}]</template>
              <template #rating="{ rating }">[rating {{ rating }}]</template>
              <template #description>[description]</template>
              <template #price="{ price: current, priceOld }">[price {{ current }} / {{ priceOld }}]</template>
              <template #stock="{ stock }">[stock {{ stock }}]</template>
              <template #default="{ unavailable: gone }">[default, unavailable={{ gone }}]</template>
              <template #actions>[actions]</template>
              <template #footer>[footer]</template>
            </D1ProductCard>
          </div>
          <div class="demo-product-card-page__card">
            <D1ProductCard label="Media slots">
              <template #media>[media]</template>
              <template #badges>[badges]</template>
              <template #mediaActions>[mediaActions]</template>
              <template #overlay>[overlay]</template>
            </D1ProductCard>
          </div>
        </DemoFlex>
      </D1Group>

      <D1Group label="Slots of parts of the price and rating">
        <div class="demo-product-card-page__card" data-testid="demo-card-parts">
          <D1ProductCard v-bind="full">
            <template #ratingItem="{ state }">{{ state === 'full' ? '●' : state === 'half' ? '◐' : '○' }}</template>
            <template #ratingValue="{ value }">[{{ value }}]</template>
            <template #ratingCount="{ count }">({{ count }} reviews)</template>
            <template #pricePrefix>from</template>
            <template #priceValue="{ value }">[{{ value }}]</template>
            <template #priceOld="{ valueOld }">[was {{ valueOld }}]</template>
            <template #priceDiscount="{ discount }">save {{ discount }}%</template>
            <template #priceSuffix>/ month</template>
          </D1ProductCard>
        </div>
      </D1Group>

      <D1Group label="Attributes of embedded components">
        <div class="demo-product-card-page__card">
          <D1ProductCard
            v-bind="full"
            :card-media-attrs="{ class: 'demo-own-media' }"
            :rating-attrs="{ max: 10, valueHide: true }"
            :price-attrs="{ discountHide: true, vertical: true }"
          />
        </div>
      </D1Group>

      <D1Group label="Controls">
        <DemoFlex>
          <D1Button label="horizontal" size="sm" outline @click="horizontal = !horizontal"/>
          <D1Button label="stretched" size="sm" outline @click="stretched = !stretched"/>
          <D1Button label="unavailable" size="sm" outline @click="unavailable = !unavailable"/>
          <D1Button label="hide parts" size="sm" outline @click="hideParts = !hideParts"/>
          <D1Button label="skeleton" size="sm" outline @click="isSkeleton = !isSkeleton"/>
          <D1Button label="link" size="sm" outline @click="withLink = !withLink"/>
          <D1Button label="image" size="sm" outline @click="withImage = !withImage"/>
          <D1Button label="price +25" size="sm" outline @click="price += 25"/>
        </DemoFlex>
        <div :class="horizontal ? 'demo-product-card-page__wide' : 'demo-product-card-page__card'">
          <D1Skeleton :active="isSkeleton">
            <D1ProductCard
              v-bind="full"
              :image="withImage ? image : undefined"
              :price="price"
              :href="withLink ? '#reactive' : undefined"
              :horizontal="horizontal"
              :stretched="stretched"
              :unavailable="unavailable"
              :brand-hide="hideParts"
              :rating-hide="hideParts"
              :stock-hide="hideParts"
              :is-skeleton="isSkeleton"
              data-testid="demo-card-reactive"
              @actions="() => log('actions reactive')"
            />
          </D1Skeleton>
        </div>
        <DemoValue label="State" :value="state"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-product-card-page {
  &__list {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__card {
    display: flex;
    flex-direction: column;
    width: 280px;
    max-width: 100%;
  }

  &__wide {
    width: 560px;
    max-width: 100%;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 16px;
    width: 100%;
  }
}
</style>
