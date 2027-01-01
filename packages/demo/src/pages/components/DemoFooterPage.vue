<script setup lang="ts">
import { ref } from 'vue'
import { registerSocialIcons } from '@dxtmisha/media/socials'
import type { SocialItemProps } from '@dxtmisha/d1/D1SocialItem'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

registerSocialIcons()

const isDivider = ref<boolean>(true)
const isRtl = ref<boolean>(false)
const clickCount = ref<number>(0)

const socials: SocialItemProps[] = [
  { type: 'github', value: 'dxtmisha' },
  { type: 'telegram', value: 'dxtmisha' },
  { type: 'youtube', value: '@dxtmisha' }
]
</script>

<template>
  <D1Page label="Footer" tag="div" tag-header="h1">
    <D1Section description="Semantic &lt;footer&gt; container with default slot, adaptive paddings, vertical gap and an optional top divider.">
      <D1Group label="Composed Footer (Links & SocialList)">
        <DemoFlex>
          <D1Button size="sm" :outline="!isDivider" label="Toggle divider" @click="isDivider = !isDivider"/>
          <D1Button size="sm" :outline="!isRtl" label="Toggle RTL" @click="isRtl = !isRtl"/>
        </DemoFlex>
        <DemoValue label="state" :value="{ isDivider, isRtl }"/>
        <DemoBox>
          <D1Footer data-testid="demo-footer-basic" :divider="isDivider" :dir="isRtl ? 'rtl' : 'ltr'">
            <DemoFlex justify="between" align="center">
              <DemoFlex>
                <D1Link href="#about" label="About"/>
                <D1Link href="#privacy" label="Privacy policy"/>
                <D1Link href="#contacts" label="Contacts"/>
              </DemoFlex>
              <D1SocialList aria-label="Social networks" :list="socials"/>
            </DemoFlex>
            <div>© DXT UI</div>
          </D1Footer>
        </DemoBox>
      </D1Group>

      <D1Group label="Custom tag, fallthrough attributes and events">
        <DemoValue label="Click count" :value="clickCount"/>
        <DemoBox>
          <D1Footer data-testid="demo-footer-tag" tag="div" divider @click="clickCount++">
            <div>tag="div" with divider, click me</div>
          </D1Footer>
        </DemoBox>
      </D1Group>

      <D1Group label="Token overrides (--d1-footer-paddingX, --d1-footer-paddingY, --d1-footer-gap, --d1-footer-borderWidth)">
        <DemoBox>
          <D1Footer
            data-testid="demo-footer-tokens"
            divider
            style="--d1-footer-paddingX: 48px; --d1-footer-paddingY: 32px; --d1-footer-gap: 4px; --d1-footer-borderWidth: 4px"
          >
            <div>Wide paddings</div>
            <div>Small gap and thick divider</div>
          </D1Footer>
        </DemoBox>
      </D1Group>

      <D1Group label="Empty, long and narrow content">
        <DemoBox>
          <D1Footer data-testid="demo-footer-empty" divider/>
        </DemoBox>
        <DemoBox>
          <D1Footer data-testid="demo-footer-narrow" divider style="max-inline-size: 280px; overflow-wrap: anywhere">
            <div>Tiếng Việt — Привет мир — 🚀</div>
            <div>SupercalifragilisticexpialidociousFooterBoundaryToken1234567890</div>
          </D1Footer>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
