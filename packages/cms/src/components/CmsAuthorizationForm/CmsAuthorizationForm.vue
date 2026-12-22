<script setup lang="ts">
import { computed } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'

import CmsComponentOutlet from '../CmsComponentOutlet.vue'
import { useCmsAuthForm } from '../../composables/useCmsAuthForm'
import {
  CmsAuthorizationFormDefaults,
  type CmsAuthorizationFormEmits,
  type CmsAuthorizationFormProps,
  type CmsAuthorizationFormSlots
} from './types'

defineOptions({
  name: 'CmsAuthorizationForm'
})

const props = withDefaults(defineProps<CmsAuthorizationFormProps>(), CmsAuthorizationFormDefaults)
defineEmits<CmsAuthorizationFormEmits>()
defineSlots<CmsAuthorizationFormSlots>()

/** Reactive translations for default form labels and error message / Реактивные переводы подписей формы и сообщения об ошибке */
const translate = useTranslateRef([
  'cms-auth-title',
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
  submitAuthForm
} = useCmsAuthForm()

/** Active error message with external prop priority / Активное сообщение об ошибке с приоритетом внешнего свойства */
const activeErrorMessage = computed(
  () => props.errorMessage || (authFormError.value ? translate.value['cms-auth-error'] : undefined)
)

/** Updates the identifier model value from input events / Обновляет значение идентификатора при изменении поля */
const updateIdentifier = (value: unknown): void => {
  authFormIdentifier.value = String(value ?? '')
}

/** Updates the password model value from input events / Обновляет значение пароля при изменении поля */
const updatePassword = (value: unknown): void => {
  authFormPassword.value = String(value ?? '')
}
</script>

<template>
  <CmsComponentOutlet
    name="block"
    class="cms-authorization-form"
  >
    <CmsComponentOutlet
      ref="formElement"
      name="form"
      class="cms-authorization-form__form"
      @submit="submitAuthForm"
    >
      <template #header>
        <div class="cms-authorization-form__header">
          <slot name="header">
            <h2 class="cms-authorization-form__title d1-font--headline-sm">
              {{ translate['cms-auth-title'] }}
            </h2>
          </slot>
        </div>
      </template>

      <div class="cms-authorization-form__fields">
        <CmsComponentOutlet
          v-if="activeErrorMessage"
          name="alert-error"
          class="cms-authorization-form__error"
          role="alert"
          aria-live="polite"
          :props="{
            label: activeErrorMessage
          }"
        />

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
          @update:model-value="updateIdentifier"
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
          @update:model-value="updatePassword"
        />
      </div>

      <template #footer>
        <div class="cms-authorization-form__actions">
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
          <slot name="footer"/>
        </div>
      </template>
    </CmsComponentOutlet>
  </CmsComponentOutlet>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.cms-authorization-form {
  width: 100%;
  max-width: 26rem;

  &__form {
    @include ui.flexY;
    gap: ui.v('?sys.spacing.lg');
  }

  &__header {
    @include ui.flexY;
    gap: ui.v('?sys.spacing.xs');
  }

  &__title {
    margin: 0;
  }

  &__fields {
    @include ui.flexY;
    gap: ui.v('?sys.spacing.md');
  }

  &__actions {
    @include ui.flexY;
    gap: ui.v('?sys.spacing.sm');
  }

  &__submit {
    width: 100%;
  }
}
</style>
