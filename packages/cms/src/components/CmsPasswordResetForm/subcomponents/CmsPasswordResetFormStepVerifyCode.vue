<script setup lang="ts">
import { ComponentStorageOutlet } from '@dxtmisha/functional'

import { useCmsPasswordResetFormChannel } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormChannel'

import CmsPasswordResetFormError from './CmsPasswordResetFormError.vue'
import CmsPasswordResetFormInputCode from './CmsPasswordResetFormInputCode.vue'
import CmsPasswordResetFormInputPhone from './CmsPasswordResetFormInputPhone.vue'
import CmsPasswordResetFormInputToken from './CmsPasswordResetFormInputToken.vue'
import CmsPasswordResetFormSubmitButton from './CmsPasswordResetFormSubmitButton.vue'

import { CmsPasswordResetChannel } from '../../../types/user/cmsPasswordResetTypes'

defineOptions({
  name: 'CmsPasswordResetFormStepVerifyCode'
})

const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()
</script>

<template>
  <ComponentStorageOutlet
    name="block"
    class="cms-password-reset-form__step-verify-code"
  >
    <CmsPasswordResetFormInputToken v-if="passwordResetFormChannel === CmsPasswordResetChannel.email" />

    <template v-else>
      <CmsPasswordResetFormInputPhone />
      <CmsPasswordResetFormInputCode />
    </template>

    <CmsPasswordResetFormError />

    <CmsPasswordResetFormSubmitButton />
  </ComponentStorageOutlet>
</template>

<style lang="scss"></style>
