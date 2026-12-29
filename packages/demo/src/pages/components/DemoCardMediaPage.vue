<script setup lang="ts">
import { computed, ref } from 'vue'

import { useDemoEvent } from '../../composables/useDemoEvent'
import { toDemoGallery, toDemoPicture } from '../../composables/useDemoPictures'
import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const landscape = toDemoPicture(1)
const portrait = toDemoPicture(3)
const slides = toDemoGallery(3).map(item => ({ value: item.key, image: item.image }))
const buttons = [
  { icon: 'favorite', value: 'favorite', secondary: true, ariaLabel: 'Favorite' },
  { icon: 'share', value: 'share', secondary: true, ariaLabel: 'Share' }
]

const { eventName, onEvent } = useDemoEvent()
const badges = ref<string[]>(['New'])
const withButtons = ref(true)
const carousel = ref(false)
const isSkeleton = ref(false)
const badgesDirection = ref<'vertical' | 'horizontal'>('vertical')

const carouselAttrs = computed(() => carousel.value ? { list: slides, selected: slides[0]?.value, ariaLabel: 'Photos, controls' } : undefined)
</script>

<template>
  <D1Page label="CardMedia">
    <D1Section description="Media area of a card: image or carousel, badges, buttons over the media and an overlay.">
      <D1Group label="Images: landscape, portrait, broken link, empty">
        <DemoFlex>
          <DemoBox style="width: 260px"><D1CardMedia :image="landscape"/></DemoBox>
          <DemoBox style="width: 260px"><D1CardMedia :image="portrait"/></DemoBox>
          <DemoBox style="width: 260px"><D1Skeleton active><D1CardMedia :image="landscape" :badges="['New']" is-skeleton/></D1Skeleton></DemoBox>
          <DemoBox style="width: 260px"><D1CardMedia image="/missing-picture.png"/></DemoBox>
          <DemoBox style="width: 260px" data-testid="demo-media-empty"><D1CardMedia/></DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Badges: one, many, long, object with properties">
        <DemoFlex>
          <DemoBox style="width: 260px"><D1CardMedia :image="landscape" :badges="['New']"/></DemoBox>
          <DemoBox style="width: 260px"><D1CardMedia :image="landscape" :badges="['New', '-25%', 0, 'Hit']"/></DemoBox>
          <DemoBox style="width: 180px"><D1CardMedia :image="landscape" :badges="['A very long badge text that does not fit']" :actions-list="buttons"/></DemoBox>
          <DemoBox style="width: 260px"><D1CardMedia :image="landscape" :badges="[{ label: 'Sale', secondary: true }, { label: 'Eco', outline: true }]"/></DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="badges-direction: vertical (default) and horizontal, also with many badges and buttons">
        <DemoFlex>
          <DemoBox style="width: 260px"><D1CardMedia :image="landscape" :badges="['New', '-25%', 'Hit']" badges-direction="vertical"/></DemoBox>
          <DemoBox style="width: 260px" data-testid="demo-media-row"><D1CardMedia :image="landscape" :badges="['New', '-25%', 'Hit']" badges-direction="horizontal"/></DemoBox>
          <DemoBox style="width: 260px"><D1CardMedia :image="landscape" :badges="['New', '-25%', 'Hit', 'Eco', 'Top', 'Sale']" :actions-list="buttons" badges-direction="horizontal"/></DemoBox>
          <DemoBox style="width: 260px">
            <D1CardMedia :image="landscape" :badges="['a', 'b']" badges-direction="horizontal">
              <template #badges="{ badges: list, badgesDirection: direction }">
                <D1Badge v-for="item in list" :key="String(item)" :label="`slot ${item}`" overlap="static"/>
                <D1Badge :label="direction" overlap="static" secondary/>
              </template>
            </D1CardMedia>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Buttons over the media with events">
        <DemoBox style="width: 260px">
          <D1CardMedia
            :image="landscape"
            :actions-list="buttons"
            data-testid="demo-media-actions"
            @actions="(_: Event, options?: { value?: string }) => onEvent(`actions ${options?.value}`)"
          />
        </DemoBox>
        <DemoValue label="Last event" :value="eventName"/>
      </D1Group>

      <D1Group label="Carousel instead of one image">
        <DemoBox style="width: 320px; max-width: 100%">
          <D1CardMedia :carousel-attrs="{ list: slides, selected: slides[0]?.value, ariaLabel: 'Photos with badges' }" :badges="['Carousel']" :actions-list="buttons"/>
        </DemoBox>
      </D1Group>

      <D1Group label="autoplay-on-hover: default interval and 700 ms">
        <DemoFlex>
          <DemoBox style="width: 260px"><D1CardMedia :carousel-attrs="{ list: slides, ariaLabel: 'Photos, default interval' }" autoplay-on-hover/></DemoBox>
          <DemoBox style="width: 260px"><D1CardMedia :carousel-attrs="{ list: slides, ariaLabel: 'Photos, 700 ms' }" :autoplay-on-hover="700"/></DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Slots: default, badges, actions, overlay">
        <DemoFlex>
          <DemoBox style="width: 260px">
            <D1CardMedia>
              <div>[default slot: own media]</div>
              <template #overlay>[overlay]</template>
            </D1CardMedia>
          </DemoBox>
          <DemoBox style="width: 260px">
            <D1CardMedia :image="landscape" :badges="['slot data', 'x']" :actions-list="buttons">
              <template #badges="{ badges: list }">[badges: {{ list.join(', ') }}]</template>
              <template #actions>[actions]</template>
              <template #overlay>Video 0:42</template>
            </D1CardMedia>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="actions-inert: buttons over the media cannot be clicked or focused">
        <DemoFlex align="start">
          <DemoBox style="width: 260px" data-testid="demo-media-inert">
            <D1CardMedia :image="landscape" :badges="['Sold out']" :actions-list="buttons" actions-inert>
              <template #bottomActions><D1Button label="Cart"/></template>
            </D1CardMedia>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="overlay with bottomActions: the button stands above the overlay">
        <DemoFlex align="start">
          <DemoBox style="width: 260px">
            <D1CardMedia :image="landscape">
              <template #overlay>Free delivery for orders over $50</template>
              <template #bottomActions><D1Button label="Cart"/></template>
            </D1CardMedia>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Controls">
        <DemoFlex>
          <D1Button label="add badge" size="sm" outline @click="badges = [...badges, `Badge ${badges.length + 1}`]"/>
          <D1Button label="clear badges" size="sm" outline @click="badges = []"/>
          <D1Button label="buttons" size="sm" outline @click="withButtons = !withButtons"/>
          <D1Button label="carousel" size="sm" outline @click="carousel = !carousel"/>
          <D1Button label="badges direction" size="sm" outline @click="badgesDirection = badgesDirection === 'vertical' ? 'horizontal' : 'vertical'"/>
          <D1Button label="skeleton" size="sm" outline @click="isSkeleton = !isSkeleton"/>
        </DemoFlex>
        <DemoBox style="width: 320px; max-width: 100%">
          <D1Skeleton :active="isSkeleton">
            <D1CardMedia
              :image="carousel ? undefined : landscape"
              :carousel-attrs="carouselAttrs"
              :badges="badges"
              :badges-direction="badgesDirection"
              :actions-list="withButtons ? buttons : undefined"
              :is-skeleton="isSkeleton"
              data-testid="demo-media-reactive"
            />
          </D1Skeleton>
        </DemoBox>
        <DemoValue label="State" :value="`badges=${badges.length}, buttons=${withButtons}, carousel=${carousel}, skeleton=${isSkeleton}, badgesDirection=${badgesDirection}`"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
