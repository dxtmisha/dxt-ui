<script setup lang="ts">
import { useCmsPasswordResetForm } from '../../../cms/src/composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormConfirm } from '../../../cms/src/composables/useCmsPasswordResetFormConfirm'
import { useCmsPasswordResetFormRequest } from '../../../cms/src/composables/useCmsPasswordResetFormRequest'
import { useCmsPasswordResetFormVerify } from '../../../cms/src/composables/useCmsPasswordResetFormVerify'
import type { CmsPasswordResetFormStep } from '../../../cms/src/types/cmsPasswordResetFormTypes'
import type { CmsPasswordResetChannel } from '../../../cms/src/types/cmsPasswordResetTypes'

defineOptions({
  name: 'DemoCmsPasswordResetStepScope'
})

const props = defineProps<{
  /** Step provided to the nested subcomponents / Шаг для вложенных подкомпонентов */
  step: `${CmsPasswordResetFormStep}`
  /** Delivery channel provided to the nested subcomponents / Канал доставки для вложенных подкомпонентов */
  channel?: `${CmsPasswordResetChannel}`
}>()

/** Own form state for the slot subtree / Собственное состояние формы для содержимого слота */
const {
  passwordResetFormChannel,
  forcePasswordResetFormStep
} = useCmsPasswordResetForm()

// Provides the step state the same way CmsPasswordResetForm does / Предоставляет состояние шагов так же, как CmsPasswordResetForm
useCmsPasswordResetFormRequest()
useCmsPasswordResetFormVerify()
useCmsPasswordResetFormConfirm()

if (props.channel) {
  passwordResetFormChannel.value = props.channel as CmsPasswordResetChannel
}

forcePasswordResetFormStep(props.step as CmsPasswordResetFormStep)
</script>

<template>
  <slot />
</template>
