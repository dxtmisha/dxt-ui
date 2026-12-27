<script setup lang="ts">
import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import CmsPasswordResetFormError from './CmsPasswordResetFormError.vue'
import CmsPasswordResetFormInputPassword from './CmsPasswordResetFormInputPassword.vue'
import CmsPasswordResetFormInputPasswordConfirm from './CmsPasswordResetFormInputPasswordConfirm.vue'
import CmsPasswordResetFormSubmitButton from './CmsPasswordResetFormSubmitButton.vue'

defineOptions({
  name: 'CmsPasswordResetFormStepConfirm'
})
</script>

<template>
  <CmsComponentOutlet
    name="block"
    class="cms-password-reset-form__step-confirm"
  >
    <CmsPasswordResetFormInputPassword />
    <CmsPasswordResetFormInputPasswordConfirm />

    <CmsPasswordResetFormError />

    <CmsPasswordResetFormSubmitButton />
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
