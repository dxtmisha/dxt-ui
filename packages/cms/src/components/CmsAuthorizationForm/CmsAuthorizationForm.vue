<script setup lang="ts">
import { computed } from 'vue'
import {
  ComponentStorage,
  useTranslateRef
} from '@dxtmisha/functional'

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

/** Resolved UI components from `ComponentStorage` / Разрешённые UI-компоненты из `ComponentStorage` */
const blockComponent = ComponentStorage.get('block')
const formComponent = ComponentStorage.get('form')
const alertComponent = ComponentStorage.get('alert')
const inputComponent = ComponentStorage.get('input')
const buttonComponent = ComponentStorage.get('button')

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
</script>

<template>
  <component
    :is="blockComponent.component"
    v-if="blockComponent"
    v-bind="blockComponent.props"
    class="cms-authorization-form"
  >
    <component
      :is="formComponent.component"
      v-if="formComponent"
      ref="formElement"
      v-bind="formComponent.props"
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
        <component
          :is="alertComponent.component"
          v-if="activeErrorMessage && alertComponent"
          v-bind="alertComponent.props"
          class="cms-authorization-form__error"
          :label="activeErrorMessage"
          palette="error"
          role="alert"
          aria-live="polite"
        />

        <component
          :is="inputComponent.component"
          v-if="inputComponent"
          ref="identifierElement"
          v-bind="inputComponent.props"
          class="cms-authorization-form__field"
          :model-value="authFormIdentifier"
          name="identifier"
          type="text"
          :label="translate['cms-auth-identifier']"
          autocomplete="username"
          required
          :disabled="authFormLoading"
          @update:model-value="(value: string) => { authFormIdentifier = value ?? '' }"
        />

        <component
          :is="inputComponent.component"
          v-if="inputComponent"
          ref="passwordElement"
          v-bind="inputComponent.props"
          class="cms-authorization-form__field"
          :model-value="authFormPassword"
          name="password"
          type="password"
          :label="translate['cms-auth-password']"
          autocomplete="current-password"
          required
          :disabled="authFormLoading"
          @update:model-value="(value: string) => { authFormPassword = value ?? '' }"
        />
      </div>

      <template #footer>
        <div class="cms-authorization-form__actions">
          <component
            :is="buttonComponent.component"
            v-if="buttonComponent"
            v-bind="buttonComponent.props"
            class="cms-authorization-form__submit"
            type="submit"
            :label="translate['cms-auth-submit']"
            :loading="authFormLoading"
            :disabled="authFormLoading"
          />
          <slot name="footer"/>
        </div>
      </template>
    </component>
  </component>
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
