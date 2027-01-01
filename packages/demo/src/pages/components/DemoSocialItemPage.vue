<script setup lang="ts">
import { ref } from 'vue'
import { registerSocialIcons } from '@dxtmisha/media/socials'
import type { SocialItemProps } from '@dxtmisha/d1/D1SocialItem'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

registerSocialIcons()

const types: NonNullable<SocialItemProps['type']>[] = [
  'github',
  'gitlab',
  'telegram',
  'facebook',
  'instagram',
  'youtube',
  'x',
  'linkedin',
  'discord',
  'vk',
  'zalo'
]

const isSkeletonActive = ref<boolean>(true)
const clickCount = ref<number>(0)
</script>

<template>
  <D1Page label="SocialItem" tag="div" tag-header="h1">
    <D1Section description="Link to a social network profile: the address, name and icon come from MediaSocial by type.">
      <D1Group label="Networks (icon only, name in aria-label)">
        <DemoFlex align="center">
          <D1SocialItem v-for="type in types" :key="type" :type="type" value="dxtmisha"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="With label">
        <DemoFlex align="center">
          <D1SocialItem type="github" value="dxtmisha" label="GitHub"/>
          <D1SocialItem type="telegram" value="dxtmisha" label="@dxtmisha"/>
          <D1SocialItem type="zalo" value="dxtmisha" label="Zalo"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Custom href, icon, target and events">
        <DemoValue label="Click count" :value="clickCount"/>
        <DemoFlex align="center">
          <D1SocialItem data-testid="demo-social-item-href" href="#custom" target="_self" icon="link" label="Custom link" @click="clickCount++"/>
          <D1SocialItem type="github" value="dxtmisha" icon="code" aria-label="Source code"/>
          <D1SocialItem data-testid="demo-social-item-slot" type="github" value="dxtmisha">
            <span>★ 1.2k</span>
          </D1SocialItem>
        </DemoFlex>
      </D1Group>

      <D1Group label="Without address (span)">
        <DemoFlex align="center">
          <D1SocialItem data-testid="demo-social-item-span" type="github"/>
          <D1SocialItem type="telegram" label="No link"/>
          <D1SocialItem data-testid="demo-social-item-empty"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Skeleton">
        <DemoFlex>
          <D1Button size="sm" :outline="!isSkeletonActive" label="Toggle Skeleton" @click="isSkeletonActive = !isSkeletonActive"/>
        </DemoFlex>
        <D1Skeleton :active="isSkeletonActive">
          <DemoFlex align="center">
            <D1SocialItem type="github" value="dxtmisha" :is-skeleton="isSkeletonActive"/>
            <D1SocialItem type="telegram" value="dxtmisha" label="@dxtmisha" :is-skeleton="isSkeletonActive"/>
          </DemoFlex>
        </D1Skeleton>
      </D1Group>

      <D1Group label="Long label in a narrow container">
        <DemoBox>
          <div style="max-inline-size: 200px">
            <D1SocialItem type="linkedin" value="dxtmisha" label="SupercalifragilisticexpialidociousProfileName — Tiếng Việt"/>
          </div>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
