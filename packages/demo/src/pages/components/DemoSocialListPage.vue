<script setup lang="ts">
import { computed, ref } from 'vue'
import { registerSocialIcons } from '@dxtmisha/media/socials'
import type { SocialItemProps } from '@dxtmisha/d1/D1SocialItem'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

registerSocialIcons()

const allSocials: SocialItemProps[] = [
  { type: 'github', value: 'dxtmisha' },
  { type: 'telegram', value: 'dxtmisha' },
  { type: 'youtube', value: '@dxtmisha' },
  { type: 'facebook', value: 'dxtmisha' },
  { type: 'instagram', value: 'dxtmisha' },
  { type: 'x', value: 'dxtmisha' },
  { type: 'linkedin', value: 'dxtmisha' },
  { type: 'zalo', value: 'dxtmisha' }
]

const count = ref<number>(3)
const isRtl = ref<boolean>(false)
const isSkeletonActive = ref<boolean>(true)

const socials = computed<SocialItemProps[]>(() => allSocials.slice(0, count.value))
const labelledSocials = computed<SocialItemProps[]>(() => socials.value.map(item => ({ ...item, label: item.type })))
</script>

<template>
  <D1Page label="SocialList" tag="div" tag-header="h1">
    <D1Section description="Group of social network links built from a list, with shared item attributes and a default slot.">
      <D1Group label="Basic list, dynamic items and RTL">
        <DemoFlex>
          <D1Button size="sm" outline label="Add item" @click="count = Math.min(count + 1, allSocials.length)"/>
          <D1Button size="sm" outline label="Remove item" @click="count = Math.max(count - 1, 0)"/>
          <D1Button size="sm" :outline="!isRtl" label="Toggle RTL" @click="isRtl = !isRtl"/>
        </DemoFlex>
        <DemoValue label="state" :value="{ count, isRtl }"/>
        <DemoBox>
          <D1SocialList
            data-testid="demo-social-list-basic"
            aria-label="Social networks"
            :dir="isRtl ? 'rtl' : 'ltr'"
            :list="socials"
          />
        </DemoBox>
      </D1Group>

      <D1Group label="Labels and shared itemAttrs (target)">
        <DemoBox>
          <D1SocialList aria-label="Social networks with labels" :list="labelledSocials" :item-attrs="{ target: '_self' }"/>
        </DemoBox>
      </D1Group>

      <D1Group label="Default slot">
        <DemoBox>
          <D1SocialList aria-label="Social networks and extra link" :list="socials">
            <D1SocialItem href="#rss" icon="rss_feed" aria-label="RSS"/>
          </D1SocialList>
        </DemoBox>
      </D1Group>

      <D1Group label="Skeleton">
        <DemoFlex>
          <D1Button size="sm" :outline="!isSkeletonActive" label="Toggle Skeleton" @click="isSkeletonActive = !isSkeletonActive"/>
        </DemoFlex>
        <D1Skeleton :active="isSkeletonActive">
          <D1SocialList :list="labelledSocials" :is-skeleton="isSkeletonActive"/>
        </D1Skeleton>
      </D1Group>

      <D1Group label="Wrapping in a narrow container, token override and empty list">
        <DemoBox>
          <D1SocialList data-testid="demo-social-list-wrap" :list="allSocials" style="max-inline-size: 120px"/>
        </DemoBox>
        <DemoBox>
          <D1SocialList :list="allSocials" style="--d1-socialList-gap: 24px"/>
        </DemoBox>
        <DemoBox>
          <D1SocialList data-testid="demo-social-list-empty" :list="[]"/>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
