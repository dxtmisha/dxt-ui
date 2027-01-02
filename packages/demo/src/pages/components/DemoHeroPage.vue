<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import type { HeroProps } from '@dxtmisha/d1/D1Hero'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

import { toDemoPicture } from '../../composables/useDemoPictures'

const mediaPositions = ['end', 'start', 'top', 'bottom', 'background'] as const
const aligns = ['start', 'center', 'end'] as const

const mediaPosition = ref<NonNullable<HeroProps['mediaPosition']>>('end')
const align = ref<NonNullable<HeroProps['align']>>('start')
const isImage = ref<boolean>(true)
const isSecondary = ref<boolean>(true)
const isSkeleton = ref<boolean>(false)
const isRtl = ref<boolean>(false)
const isNarrow = ref<boolean>(false)
const isMounted = ref<boolean>(true)
const eventLog = ref<string[]>([])
const exposedTag = ref<string>('—')

const playground = useTemplateRef<{ elementHtml?: HTMLElement }>('playground')

const actionsList = [{ label: 'Get started', value: 'start' }]
const actionsSecondary = [{ label: 'Documentation', value: 'documentation' }]

const onEvent = (name: string) => {
  eventLog.value = [...eventLog.value, name]
}

const readExposed = () => {
  exposedTag.value = playground.value?.elementHtml?.tagName ?? '—'
}
</script>

<template>
  <D1Page label="Hero" tag="div" tag-header="h1">
    <D1Section description="First screen of a page: headline, title, description, action buttons and media. The media can stand on any side or behind the content.">
      <D1Group label="Minimal example">
        <DemoBox>
          <D1Hero
            data-testid="demo-hero-minimal"
            label="Interfaces in days, not months"
            description="A component library with one architecture for every design system."
          />
        </DemoBox>
      </D1Group>

      <D1Group label="Playground">
        <DemoFlex>
          <D1Button
            v-for="item in mediaPositions"
            :key="item"
            size="sm"
            :outline="mediaPosition !== item"
            :label="`media ${item}`"
            @click="mediaPosition = item"
          />
        </DemoFlex>
        <DemoFlex>
          <D1Button
            v-for="item in aligns"
            :key="item"
            size="sm"
            :outline="align !== item"
            :label="`align ${item}`"
            @click="align = item"
          />
        </DemoFlex>
        <DemoFlex>
          <D1Button size="sm" :outline="!isImage" label="Image" @click="isImage = !isImage"/>
          <D1Button size="sm" :outline="!isSecondary" label="Secondary button" @click="isSecondary = !isSecondary"/>
          <D1Button size="sm" :outline="!isSkeleton" label="Skeleton" @click="isSkeleton = !isSkeleton"/>
          <D1Button size="sm" :outline="!isRtl" label="RTL" @click="isRtl = !isRtl"/>
          <D1Button size="sm" :outline="!isNarrow" label="Narrow 360px" @click="isNarrow = !isNarrow"/>
          <D1Button size="sm" :outline="!isMounted" label="Mounted" @click="isMounted = !isMounted"/>
          <D1Button size="sm" outline label="Read exposed element" @click="readExposed"/>
        </DemoFlex>
        <DemoValue label="state" :value="{ mediaPosition, align, isImage, isSecondary, isSkeleton, isRtl, isNarrow }"/>
        <DemoValue label="exposed element" :value="exposedTag"/>
        <DemoValue label="events" :value="eventLog"/>
        <DemoBox>
          <D1Skeleton :active="isSkeleton">
            <D1Hero
              v-if="isMounted"
              ref="playground"
              data-testid="demo-hero-playground"
              headline="New release"
              label="Interfaces in days, not months"
              tag-header="h2"
              description="A component library with one architecture for every design system."
              :actions-list="actionsList"
              :actions-secondary="isSecondary ? actionsSecondary : undefined"
              :image="isImage ? toDemoPicture(1) : undefined"
              :image-attrs="{ alt: 'Forest by the sea' }"
              :media-position="mediaPosition"
              :align="align"
              :is-skeleton="isSkeleton"
              :dir="isRtl ? 'rtl' : 'ltr'"
              :style="isNarrow ? 'max-inline-size: 360px' : undefined"
              @actions="onEvent('actions')"
              @actions-lite="onEvent('actionsLite')"
              @actions-to="onEvent('actionsTo')"
              @load="onEvent('load')"
            />
          </D1Skeleton>
        </DemoBox>
      </D1Group>

      <D1Group label="Every media position">
        <DemoBox v-for="item in mediaPositions" :key="item">
          <D1Hero
            :data-testid="`demo-hero-media-${item}`"
            :headline="`mediaPosition ${item}`"
            label="Build once, theme anywhere"
            tag-header="h3"
            description="The same constructor serves every design system of the project."
            :actions-list="actionsList"
            :actions-secondary="actionsSecondary"
            :image="toDemoPicture(2)"
            :image-attrs="{ alt: 'Coast' }"
            :media-position="item"
          />
        </DemoBox>
      </D1Group>

      <D1Group label="Alignment without media">
        <DemoBox v-for="item in aligns" :key="item">
          <D1Hero
            :data-testid="`demo-hero-align-${item}`"
            :headline="`align ${item}`"
            label="Start with the documentation"
            tag-header="h3"
            description="One primary button, or a pair of primary and secondary buttons."
            :actions-list="actionsList"
            :actions-secondary="item === 'center' ? undefined : actionsSecondary"
            :align="item"
          />
        </DemoBox>
      </D1Group>

      <D1Group label="Centered over a background picture">
        <DemoBox>
          <D1Hero
            data-testid="demo-hero-background-center"
            headline="Background"
            label="Sunny days in Vietnam"
            tag-header="h3"
            description="The scrim keeps the text readable over a photo in the light and in the dark theme."
            :actions-list="actionsList"
            :image="toDemoPicture(5)"
            :image-attrs="{ alt: 'Landscape' }"
            media-position="background"
            align="center"
          />
        </DemoBox>
      </D1Group>

      <D1Group label="Slots: headline, label, description, default, actions, media">
        <DemoBox>
          <D1Hero data-testid="demo-hero-slots" tag-header="h3">
            <template #headline>
              <D1Chip label="Beta"/>
            </template>
            <template #label>
              Title from the <em>label</em> slot
            </template>
            <template #description>
              Description with a <D1Link href="#slots" label="link"/> inside.
            </template>
            <template #actions>
              <D1Button label="Custom action" @click="onEvent('slot action')"/>
              <D1Link href="#more" label="Read more"/>
            </template>
            <template #media>
              <DemoBox>Any media: video, carousel, illustration</DemoBox>
            </template>
            <DemoFlex>
              <D1Chip label="SSR"/>
              <D1Chip label="RTL"/>
              <D1Chip label="Dark theme"/>
            </DemoFlex>
          </D1Hero>
        </DemoBox>
      </D1Group>

      <D1Group label="Custom root tag and token overrides">
        <DemoBox>
          <D1Hero
            data-testid="demo-hero-tokens"
            tag="div"
            tag-header="h3"
            label="Token overrides"
            description="--d1-hero-columnWidth, --d1-hero-bodyGap, --d1-hero-paddingY, --d1-hero-mediaAspectRatio"
            :image="toDemoPicture(4)"
            :image-attrs="{ alt: 'Sea' }"
            style="--d1-hero-columnWidth: 200px; --d1-hero-bodyGap: 4px; --d1-hero-paddingY: 4px; --d1-hero-mediaAspectRatio: 1 / 1"
          />
        </DemoBox>
      </D1Group>

      <D1Group label="Boundaries: empty, zero, long and multilingual content">
        <DemoBox>
          <D1Hero data-testid="demo-hero-empty"/>
        </DemoBox>
        <DemoBox>
          <D1Hero data-testid="demo-hero-zero" :headline="0" :label="0" tag-header="h3"/>
        </DemoBox>
        <DemoBox>
          <D1Hero
            data-testid="demo-hero-long"
            headline="Tiếng Việt — Привет мир — 🚀"
            label="SupercalifragilisticexpialidociousHeroBoundaryToken1234567890"
            tag-header="h3"
            description="Một đoạn văn dài để kiểm tra việc xuống dòng trong khối hẹp. Длинный абзац для проверки переноса строк в узком блоке, где кнопки тоже должны переноситься."
            :actions-list="[{ label: 'A very long primary button label that has to fit', value: 'long' }]"
            :actions-secondary="[{ label: 'Another long secondary button label', value: 'other' }]"
            :image="toDemoPicture(3)"
            :image-attrs="{ alt: 'Portrait picture' }"
            style="max-inline-size: 320px"
          />
        </DemoBox>
        <DemoBox>
          <D1Hero
            data-testid="demo-hero-broken-image"
            label="Broken picture address"
            tag-header="h3"
            image="/missing-picture.jpg"
            :image-attrs="{ alt: 'Missing picture' }"
          />
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
