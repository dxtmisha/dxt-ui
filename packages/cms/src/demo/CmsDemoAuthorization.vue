<script setup lang="ts">
import { D1Block } from '@dxtmisha/d1/D1Block'
import { D1Grid } from '@dxtmisha/d1/D1Grid'
import { D1GridItem } from '@dxtmisha/d1/D1GridItem'
import { D1Section } from '@dxtmisha/d1/D1Section'
import { DxtTestShowcaseItem } from '@dxtmisha/test'

import { CmsAuthorization, CmsAuthorizationMode } from '../components/CmsAuthorization'

defineOptions({
  name: 'CmsDemoAuthorization'
})
</script>

<template>
  <D1Section label="CmsAuthorization">
    <D1Block>
      <D1Grid>
        <D1GridItem base="12" sm="12" md="4" lg="4">
          <DxtTestShowcaseItem
            label="Default authorization flow"
            description="Combined sign-in and password reset flow starting on sign-in"
            :component="CmsAuthorization"
            name="CmsAuthorization"
          />
        </D1GridItem>
        <D1GridItem base="12" sm="12" md="4" lg="4">
          <DxtTestShowcaseItem
            label="Mode: passwordReset"
            description="Combined flow opened directly on the password recovery view"
            :component="CmsAuthorization"
            :binds="{ mode: CmsAuthorizationMode.passwordReset }"
            name="CmsAuthorization"
          />
        </D1GridItem>
      </D1Grid>
    </D1Block>
  </D1Section>
</template>

<style lang="scss"></style>
