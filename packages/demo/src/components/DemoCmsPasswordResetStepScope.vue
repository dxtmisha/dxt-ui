<script setup lang="ts">
import { useCmsPasswordResetForm } from '../../../cms/src/composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from '../../../cms/src/composables/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormElements } from '../../../cms/src/composables/useCmsPasswordResetFormElements'
import { useCmsPasswordResetFormErrors } from '../../../cms/src/composables/useCmsPasswordResetFormErrors'
import { useCmsPasswordResetFormStep } from '../../../cms/src/composables/useCmsPasswordResetFormStep'
import { useCmsPasswordResetFormStepConfirm } from '../../../cms/src/composables/useCmsPasswordResetFormStepConfirm'
import { useCmsPasswordResetFormStepRequest } from '../../../cms/src/composables/useCmsPasswordResetFormStepRequest'
import { useCmsPasswordResetFormStepVerify } from '../../../cms/src/composables/useCmsPasswordResetFormStepVerify'
import { useCmsPasswordResetFormValues } from '../../../cms/src/composables/useCmsPasswordResetFormValues'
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
useCmsPasswordResetForm()

const { setPasswordResetFormStep } = useCmsPasswordResetFormStep()

const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()

// Provides the step state the same way CmsPasswordResetForm does / Предоставляет состояние шагов так же, как CmsPasswordResetForm
useCmsPasswordResetFormValues()
useCmsPasswordResetFormElements()
useCmsPasswordResetFormErrors()
useCmsPasswordResetFormStepRequest()
useCmsPasswordResetFormStepVerify()
useCmsPasswordResetFormStepConfirm()

if (props.channel) {
  passwordResetFormChannel.value = props.channel as CmsPasswordResetChannel
}

setPasswordResetFormStep(props.step as CmsPasswordResetFormStep)
</script>

<template>
  <slot />
</template>
