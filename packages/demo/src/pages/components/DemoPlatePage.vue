<script setup lang="ts">
import { computed, ref } from 'vue'

import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'
import { toDemoPicture } from '../../composables/useDemoPictures'

const toBackground = (background: string) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: '16px',
  boxSizing: 'border-box',
  width: '100%',
  minHeight: '240px',
  padding: '16px',
  background
} as const)

const toPicture = (number: number) => `url(${toDemoPicture(number)}) center / cover`

const backgrounds = {
  photo: toPicture(1),
  portrait: toPicture(3),
  white: '#ffffff',
  black: '#000000',
  stripes: 'repeating-linear-gradient(45deg, #ffffff 0 12px, #000000 12px 24px)',
  color: 'linear-gradient(120deg, #ffd500, #ff2d55, #007aff)'
}
const names = Object.keys(backgrounds) as (keyof typeof backgrounds)[]
const tags = ['div', 'header', 'footer', 'section']

const name = ref<keyof typeof backgrounds>('photo')
const tag = ref<string>('div')
const clickCount = ref<number>(0)
const isInverse = ref<boolean>(false)
const background = computed(() => toBackground(backgrounds[name.value]))

const barStyle = {
  alignSelf: 'stretch',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '8px'
} as const
</script>

<template>
  <D1Page label="Plate">
    <D1Section description="A backing for content placed over images">
      <D1Group label="Basic Usage (Default)">
        <D1Plate data-testid="plate-default">Plain text content</D1Plate>
      </D1Group>

      <D1Group label="Contrast on Different Backgrounds">
        <div v-for="item in names" :key="item" :style="toBackground(backgrounds[item])" :data-testid="`plate-background-${item}`">
          <D1Plate>Caption over {{ item }}</D1Plate>
          <D1Plate inverse>Inverse caption over {{ item }}</D1Plate>
          <D1Plate :style="barStyle">
            <strong>Page title</strong>
            <span>© 2007 dxtmisha · v0.0.0</span>
          </D1Plate>
          <D1Plate :style="barStyle" inverse>
            <strong>Page title</strong>
            <span>© 2007 dxtmisha · v0.0.0</span>
          </D1Plate>
        </div>
      </D1Group>

      <D1Group label="Composition: Components Inside">
        <div :style="toBackground(backgrounds.photo)" data-testid="plate-components">
          <D1Plate :style="barStyle" tag="header" data-testid="plate-header-component">
            <D1Header label="Header inside a plate"/>
            <D1Button label="Action" size="sm" @click="clickCount++"/>
          </D1Plate>
          <D1Plate :style="barStyle" data-testid="plate-controls">
            <D1Button label="Filled" size="sm" @click="clickCount++"/>
            <D1Button label="Tonal" size="sm" tonal @click="clickCount++"/>
            <D1Button label="Outline" size="sm" outline @click="clickCount++"/>
            <D1Button icon="more_horiz" size="sm" text aria-label="More" @click="clickCount++"/>
            <D1Link href="#plate">Link</D1Link>
            <D1Icon icon="image"/>
          </D1Plate>
          <D1Plate :style="barStyle" data-testid="plate-controls-inverse" inverse>
            <D1Button label="Filled" size="sm" @click="clickCount++"/>
            <D1Button label="Tonal" size="sm" tonal @click="clickCount++"/>
            <D1Button label="Outline" size="sm" outline @click="clickCount++"/>
            <D1Button icon="more_horiz" size="sm" text aria-label="More" @click="clickCount++"/>
            <D1Link href="#plate">Link</D1Link>
            <D1Icon icon="image"/>
          </D1Plate>
        </div>
        <DemoValue label="State" :value="{ clickCount }"/>
      </D1Group>

      <D1Group label="Interactive: Mode, Background and Root Tag">
        <DemoFlex>
          <D1Button
            v-for="item in names"
            :key="item"
            :label="item"
            size="sm"
            :outline="name !== item"
            @click="name = item"
          />
        </DemoFlex>
        <DemoFlex>
          <D1Button
            v-for="item in tags"
            :key="item"
            :label="item"
            size="sm"
            :outline="tag !== item"
            @click="tag = item"
          />
        </DemoFlex>
        <DemoFlex>
          <D1Button :label="isInverse ? 'Switch to default' : 'Switch to inverse'" size="sm" @click="isInverse = !isInverse"/>
        </DemoFlex>
        <div :style="background" data-testid="plate-interactive">
          <D1Plate :tag="tag" :inverse="isInverse">tag="{{ tag }}" over {{ name }}</D1Plate>
        </div>
      </D1Group>

      <D1Group label="Root Tag and Attributes">
        <D1Plate tag="header" aria-label="Toolbar" data-testid="plate-header">header</D1Plate>
        <D1Plate tag="footer" data-testid="plate-footer">footer</D1Plate>
        <D1Plate tag="   " data-testid="plate-blank-tag">blank tag falls back to div</D1Plate>
      </D1Group>

      <D1Group label="Narrow Container (240px)">
        <div :style="{ ...toBackground(backgrounds.portrait), width: '240px' }" data-testid="plate-narrow">
          <D1Plate :style="barStyle">
            <strong>A rather long page title that wraps</strong>
            <span>© 2007 dxtmisha · v0.0.0</span>
          </D1Plate>
        </div>
      </D1Group>

      <D1Group label="Boundary Content">
        <div :style="toBackground(backgrounds.stripes)" data-testid="plate-boundary">
          <D1Plate data-testid="plate-empty"/>
          <D1Plate data-testid="plate-single">1</D1Plate>
          <D1Plate data-testid="plate-long">
            SuperLongUnbrokenPlateContentWithoutSpaces1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ
          </D1Plate>
          <D1Plate data-testid="plate-multilingual">Học tiếng Việt — Привет мир — 🚀</D1Plate>
          <D1Plate dir="rtl" :style="barStyle" data-testid="plate-rtl">
            <strong>עמוד ראשי</strong>
            <span>مرحبا</span>
          </D1Plate>
        </div>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
