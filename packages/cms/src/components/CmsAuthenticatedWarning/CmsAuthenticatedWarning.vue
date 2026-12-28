<script setup lang="ts">
import { computed } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'

import CmsComponentOutlet from '../CmsComponentOutlet.vue'

import {
  CmsAuthenticatedWarningDefaults,
  type CmsAuthenticatedWarningEmits,
  type CmsAuthenticatedWarningProps,
  type CmsAuthenticatedWarningSlots
} from './types'

defineOptions({
  name: 'CmsAuthenticatedWarning'
})

const props = withDefaults(defineProps<CmsAuthenticatedWarningProps>(), CmsAuthenticatedWarningDefaults)
defineEmits<CmsAuthenticatedWarningEmits>()
defineSlots<CmsAuthenticatedWarningSlots>()

/** Reactive translation for the default already-authenticated warning / Реактивный перевод предупреждения для авторизованного пользователя */
const translate = useTranslateRef([
  'cms-auth-already_authenticated'
] as const)

/** Resolved warning label / Итоговый текст предупреждения */
const warningLabel = computed(() => props.label || translate.value['cms-auth-already_authenticated'])
</script>

<template>
  <CmsComponentOutlet
    name="alert-warning"
    class="cms-authenticated-warning"
    role="status"
    aria-live="polite"
    :props="{
      label: warningLabel
    }"
  />
</template>

<style lang="scss"></style>
