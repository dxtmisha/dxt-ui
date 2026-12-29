<script setup lang="ts">
import { D1Block } from '@dxtmisha/d1/D1Block'
import { D1Grid } from '@dxtmisha/d1/D1Grid'
import { D1GridItem } from '@dxtmisha/d1/D1GridItem'
import { D1Section } from '@dxtmisha/d1/D1Section'
import { DxtTestShowcaseItem } from '@dxtmisha/test'

import { CmsThemeSwitch } from '../components/CmsThemeSwitch'

defineOptions({
  name: 'CmsDemoThemeSwitch'
})
</script>

<template>
  <D1Section label="CmsThemeSwitch">
    <D1Block>
      <D1Grid>
        <D1GridItem base="12" sm="12" md="4" lg="4">
          <DxtTestShowcaseItem
            label="Default theme switcher"
            description="Auto / Light / Dark segmented control for profile menus"
            :component="CmsThemeSwitch"
            name="CmsThemeSwitch"
          />
        </D1GridItem>
        <D1GridItem base="12" sm="12" md="4" lg="4">
          <DxtTestShowcaseItem
            label="Disabled theme switcher"
            description="Non-interactive theme switcher state"
            :component="CmsThemeSwitch"
            :binds="{ disabled: true }"
            name="CmsThemeSwitch"
          />
        </D1GridItem>
      </D1Grid>
    </D1Block>
  </D1Section>
</template>

<style lang="scss"></style>
