<script setup lang="ts">
import { useCmsPasswordResetForm } from '../../../cms/src/composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from '../../../cms/src/composables/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormConfirm } from '../../../cms/src/composables/useCmsPasswordResetFormConfirm'
import { useCmsPasswordResetFormRequest } from '../../../cms/src/composables/useCmsPasswordResetFormRequest'
import { useCmsPasswordResetFormRequestEmail } from '../../../cms/src/composables/useCmsPasswordResetFormRequestEmail'
import { useCmsPasswordResetFormRequestPhone } from '../../../cms/src/composables/useCmsPasswordResetFormRequestPhone'
import { useCmsPasswordResetFormStep } from '../../../cms/src/composables/useCmsPasswordResetFormStep'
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
useCmsPasswordResetForm()

const { setPasswordResetFormStep } = useCmsPasswordResetFormStep()

const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()

// Provides the step state the same way CmsPasswordResetForm does / Предоставляет состояние шагов так же, как CmsPasswordResetForm
useCmsPasswordResetFormRequestEmail()
useCmsPasswordResetFormRequestPhone()
useCmsPasswordResetFormRequest()
useCmsPasswordResetFormVerify()
useCmsPasswordResetFormConfirm()

if (props.channel) {
  passwordResetFormChannel.value = props.channel as CmsPasswordResetChannel
}

setPasswordResetFormStep(props.step as CmsPasswordResetFormStep)
</script>

<template>
  <slot />
</template>
