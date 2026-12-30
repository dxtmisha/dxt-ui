<script setup lang="ts">
import { ComponentStorageOutlet, useTranslateRef } from '@dxtmisha/functional'

import { useCmsAuthForm } from '../../composables/useCmsAuthForm'

import CmsAuthenticatedWarning from '../CmsAuthenticatedWarning/CmsAuthenticatedWarning.vue'

import {
  CmsAuthorizationFormDefaults,
  type CmsAuthorizationFormEmits,
  type CmsAuthorizationFormProps
} from './types'

defineOptions({
  name: 'CmsAuthorizationForm'
})

withDefaults(defineProps<CmsAuthorizationFormProps>(), CmsAuthorizationFormDefaults)
const emit = defineEmits<CmsAuthorizationFormEmits>()

/** Reactive translations for default form labels and error messages / Реактивные переводы подписей формы и сообщений об ошибках */
const translate = useTranslateRef([
  'cms-auth-title',
  'cms-auth-description',
  'cms-auth-identifier',
  'cms-auth-password',
  'cms-auth-submit',
  'cms-auth-error',
  'cms-auth-error_blocked',
  'cms-auth-forgot_password'
] as const)

const {
  authFormIdentifier,
  authFormPassword,
  authFormError,
  authFormErrorKey,
  authFormLoading,
  isAuthFormAuthenticated,
  isAuthFormPasswordResetAvailable,
  updateAuthFormIdentifier,
  updateAuthFormPassword,
  submitAuthForm
} = useCmsAuthForm()

/**
 * Emits the password recovery event when no sign-in request is running.
 *
 * Генерирует событие перехода к восстановлению пароля, если запрос входа не выполняется.
 */
const onPasswordReset = (): void => {
  if (!authFormLoading.value && isAuthFormPasswordResetAvailable) {
    emit('password-reset')
  }
}
</script>

<template>
  <CmsAuthenticatedWarning
    v-if="isAuthFormAuthenticated"
    class="cms-authorization-form__warning"
  />
  <ComponentStorageOutlet
    v-else
    ref="formElement"
    name="form"
    class="cms-authorization-form"
    @submit="submitAuthForm"
  >
    <ComponentStorageOutlet
      name="section"
      class="cms-authorization-form__section"
      :props="{
        label: translate['cms-auth-title'],
        description: translate['cms-auth-description']
      }"
    >
      <ComponentStorageOutlet
        name="block"
        class="cms-authorization-form__fields"
      >
        <ComponentStorageOutlet
          ref="identifierElement"
          name="input"
          class="cms-authorization-form__field"
          :props="{
            modelValue: authFormIdentifier,
            name: 'identifier',
            type: 'text',
            label: translate['cms-auth-identifier'],
            autocomplete: 'username',
            disabled: authFormLoading
          }"
          @update:model-value="updateAuthFormIdentifier"
        />

        <ComponentStorageOutlet
          ref="passwordElement"
          name="input"
          class="cms-authorization-form__field"
          :props="{
            modelValue: authFormPassword,
            name: 'password',
            type: 'password',
            label: translate['cms-auth-password'],
            autocomplete: 'current-password',
            disabled: authFormLoading
          }"
          @update:model-value="updateAuthFormPassword"
        />

        <ComponentStorageOutlet
          v-if="authFormError"
          name="alert-error"
          class="cms-authorization-form__error"
          role="alert"
          :props="{
            label: translate[authFormErrorKey]
          }"
        />

        <ComponentStorageOutlet
          name="button"
          class="cms-authorization-form__submit"
          :props="{
            type: 'submit',
            label: translate['cms-auth-submit'],
            loading: authFormLoading
          }"
        />

        <ComponentStorageOutlet
          v-if="isAuthFormPasswordResetAvailable"
          name="link"
          class="cms-authorization-form__password-reset"
          :props="{
            label: translate['cms-auth-forgot_password'],
            disabled: authFormLoading
          }"
          @click="onPasswordReset"
        />
      </ComponentStorageOutlet>
    </ComponentStorageOutlet>
  </ComponentStorageOutlet>
</template>

<style lang="scss"></style>
