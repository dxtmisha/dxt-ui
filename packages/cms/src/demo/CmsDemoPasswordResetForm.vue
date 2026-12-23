<script setup lang="ts">
import { D1Block } from '@dxtmisha/d1/D1Block'
import { D1Grid } from '@dxtmisha/d1/D1Grid'
import { D1GridItem } from '@dxtmisha/d1/D1GridItem'
import { D1Section } from '@dxtmisha/d1/D1Section'
import { DxtTestShowcaseItem } from '@dxtmisha/test'

import { CmsPasswordResetForm } from '../components/CmsPasswordResetForm'

defineOptions({
  name: 'CmsDemoPasswordResetForm'
})
</script>

<template>
  <D1Section label="CmsPasswordResetForm">
    <D1Block>
      <D1Grid>
        <D1GridItem base="12" sm="12" md="6" lg="5">
          <DxtTestShowcaseItem
            label="Default password reset form"
            description="Multi-step password reset flow supporting email tokens and SMS OTP verification codes"
            :component="CmsPasswordResetForm"
            name="CmsPasswordResetForm"
          />
        </D1GridItem>
      </D1Grid>
    </D1Block>
  </D1Section>
</template>

<style lang="scss"></style>
