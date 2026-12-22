<script setup lang="ts">
import { D1Block } from '@dxtmisha/d1/D1Block'
import { D1Grid } from '@dxtmisha/d1/D1Grid'
import { D1GridItem } from '@dxtmisha/d1/D1GridItem'
import { D1Section } from '@dxtmisha/d1/D1Section'
import { DxtTestShowcaseItem } from '@dxtmisha/test'

import { CmsAuthorizationForm } from '../components/CmsAuthorizationForm'

defineOptions({
  name: 'CmsDemoAuthorizationForm'
})
</script>

<template>
  <D1Section label="CmsAuthorizationForm">
    <D1Block>
      <D1Grid>
        <D1GridItem base="12" sm="12" md="4" lg="4">
          <DxtTestShowcaseItem
            label="Default sign-in form"
            description="Standard authorization section with identifier, password, and submit button"
            :component="CmsAuthorizationForm"
            name="CmsAuthorizationForm"
          />
        </D1GridItem>
      </D1Grid>
    </D1Block>
  </D1Section>
</template>

<style lang="scss"></style>
