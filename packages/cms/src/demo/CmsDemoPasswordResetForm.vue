<script setup lang="ts">
import { D1Block } from '@dxtmisha/d1/D1Block'
import { D1Grid } from '@dxtmisha/d1/D1Grid'
import { D1GridItem } from '@dxtmisha/d1/D1GridItem'
import { D1Section } from '@dxtmisha/d1/D1Section'
import { DxtTestShowcaseItem } from '@dxtmisha/test'

import { CmsPasswordResetForm } from '../components/CmsPasswordResetForm'

import { CmsPasswordResetFormStep } from '../types/user/cmsPasswordResetFormTypes'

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
            label="Step: verifySent"
            description="Verification step after sending instructions with notice and resend link"
            :component="CmsPasswordResetForm"
            :binds="{ step: CmsPasswordResetFormStep.verifySent }"
            name="CmsPasswordResetForm"
          />
        </D1GridItem>
        <D1GridItem base="12" sm="12" md="4" lg="4">
          <DxtTestShowcaseItem
            label="Step: verifyCode"
            description="Manual email token or SMS code verification step"
            :component="CmsPasswordResetForm"
            :binds="{ step: CmsPasswordResetFormStep.verifyCode }"
            name="CmsPasswordResetForm"
          />
        </D1GridItem>
        <D1GridItem base="12" sm="12" md="4" lg="4">
          <DxtTestShowcaseItem
            label="Step: confirm"
            description="New password and confirmation inputs"
            :component="CmsPasswordResetForm"
            :binds="{ step: CmsPasswordResetFormStep.confirm }"
            name="CmsPasswordResetForm"
          />
        </D1GridItem>
        <D1GridItem base="12" sm="12" md="4" lg="4">
          <DxtTestShowcaseItem
            label="Step: success"
            description="Success notice with back action"
            :component="CmsPasswordResetForm"
            :binds="{ step: CmsPasswordResetFormStep.success }"
            name="CmsPasswordResetForm"
          />
        </D1GridItem>
      </D1Grid>
    </D1Block>
  </D1Section>
</template>

<style lang="scss"></style>
