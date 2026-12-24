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
        <D1GridItem base="12" sm="12" md="4" lg="4">
          <DxtTestShowcaseItem
            label="Default password reset form"
            description="Multi-step password reset flow supporting email tokens and SMS OTP verification codes"
            :component="CmsPasswordResetForm"
            name="CmsPasswordResetForm"
          />
        </D1GridItem>
        <D1GridItem base="12" sm="12" md="4" lg="4">
          <DxtTestShowcaseItem
            label="Step: verify"
            description="Email token or SMS code input"
            :component="CmsPasswordResetForm"
            :binds="{ step: 'verify' }"
            name="CmsPasswordResetForm"
          />
        </D1GridItem>
        <D1GridItem base="12" sm="12" md="4" lg="4">
          <DxtTestShowcaseItem
            label="Step: confirm"
            description="New password and confirmation inputs"
            :component="CmsPasswordResetForm"
            :binds="{ step: 'confirm' }"
            name="CmsPasswordResetForm"
          />
        </D1GridItem>
        <D1GridItem base="12" sm="12" md="4" lg="4">
          <DxtTestShowcaseItem
            label="Step: success"
            description="Success notice with restart action"
            :component="CmsPasswordResetForm"
            :binds="{ step: 'success' }"
            name="CmsPasswordResetForm"
          />
        </D1GridItem>
      </D1Grid>
    </D1Block>
  </D1Section>
</template>

<style lang="scss"></style>
