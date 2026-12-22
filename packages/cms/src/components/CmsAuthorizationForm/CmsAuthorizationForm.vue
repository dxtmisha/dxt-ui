<script setup lang="ts">
import { useTranslateRef } from '@dxtmisha/functional'

import CmsComponentOutlet from '../CmsComponentOutlet.vue'
import { useCmsAuthForm } from '../../composables/useCmsAuthForm'
import {
  CmsAuthorizationFormDefaults,
  type CmsAuthorizationFormEmits,
  type CmsAuthorizationFormProps
} from './types'

defineOptions({
  name: 'CmsAuthorizationForm'
})

withDefaults(defineProps<CmsAuthorizationFormProps>(), CmsAuthorizationFormDefaults)
defineEmits<CmsAuthorizationFormEmits>()

/** Reactive translations for default form labels and error message / Реактивные переводы подписей формы и сообщения об ошибке */
const translate = useTranslateRef([
  'cms-auth-title',
  'cms-auth-description',
  'cms-auth-identifier',
  'cms-auth-password',
  'cms-auth-submit',
  'cms-auth-error'
] as const)

const {
  authFormIdentifier,
  authFormPassword,
  authFormError,
  authFormLoading,
  updateAuthFormIdentifier,
  updateAuthFormPassword,
  submitAuthForm
} = useCmsAuthForm()
</script>

<template>
  <CmsComponentOutlet
    ref="formElement"
    name="form"
    class="cms-authorization-form"
    @submit="submitAuthForm"
  >
    <CmsComponentOutlet
      name="section"
      :props="{
        label: translate['cms-auth-title'],
        description: translate['cms-auth-description']
      }"
    >
      <CmsComponentOutlet
        name="block"
        class="cms-authorization-form__fields"
      >
        <CmsComponentOutlet
          ref="identifierElement"
          name="input"
          class="cms-authorization-form__field"
          :props="{
            modelValue: authFormIdentifier,
            name: 'identifier',
            type: 'text',
            label: translate['cms-auth-identifier'],
            autocomplete: 'username',
            required: true,
            disabled: authFormLoading
          }"
          @update:model-value="updateAuthFormIdentifier"
        />

        <CmsComponentOutlet
          ref="passwordElement"
          name="input"
          class="cms-authorization-form__field"
          :props="{
            modelValue: authFormPassword,
            name: 'password',
            type: 'password',
            label: translate['cms-auth-password'],
            autocomplete: 'current-password',
            required: true,
            disabled: authFormLoading
          }"
          @update:model-value="updateAuthFormPassword"
        />
      </CmsComponentOutlet>

      <CmsComponentOutlet
        v-if="authFormError"
        name="alert-error"
        class="cms-authorization-form__error"
        role="alert"
        aria-live="polite"
        :props="{
          label: translate['cms-auth-error']
        }"
      />

      <CmsComponentOutlet
        name="button"
        class="cms-authorization-form__submit"
        :props="{
          type: 'submit',
          label: translate['cms-auth-submit'],
          loading: authFormLoading,
          disabled: authFormLoading
        }"
      />
    </CmsComponentOutlet>
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
