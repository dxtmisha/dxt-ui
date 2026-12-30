<script setup lang="ts">
import { ComponentStorageOutlet } from '@dxtmisha/functional'

import CmsPasswordResetFormError from './CmsPasswordResetFormError.vue'
import CmsPasswordResetFormInputPassword from './CmsPasswordResetFormInputPassword.vue'
import CmsPasswordResetFormInputPasswordConfirm from './CmsPasswordResetFormInputPasswordConfirm.vue'
import CmsPasswordResetFormSubmitButton from './CmsPasswordResetFormSubmitButton.vue'

defineOptions({
  name: 'CmsPasswordResetFormStepConfirm'
})
</script>

<template>
  <ComponentStorageOutlet
    name="block"
    class="cms-password-reset-form__step-confirm"
  >
    <CmsPasswordResetFormInputPassword />
    <CmsPasswordResetFormInputPasswordConfirm />

    <CmsPasswordResetFormError />

    <CmsPasswordResetFormSubmitButton />
  </ComponentStorageOutlet>
</template>

<style lang="scss"></style>
