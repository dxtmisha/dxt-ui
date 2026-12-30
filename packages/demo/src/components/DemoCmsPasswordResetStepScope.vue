<script setup lang="ts">
import { useCmsPasswordResetForm } from '../../../cms/src/composables/useCmsPasswordResetForm/useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from '../../../cms/src/composables/useCmsPasswordResetForm/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormStep } from '../../../cms/src/composables/useCmsPasswordResetForm/useCmsPasswordResetFormStep'
import type { CmsPasswordResetFormStep } from '../../../cms/src/types/user/cmsPasswordResetFormTypes'
import type { CmsPasswordResetChannel } from '../../../cms/src/types/user/cmsPasswordResetTypes'

defineOptions({
  name: 'DemoCmsPasswordResetStepScope'
})

const props = defineProps<{
  /** Step provided to the nested subcomponents / Шаг для вложенных подкомпонентов */
  step: `${CmsPasswordResetFormStep}`
  /** Delivery channel provided to the nested subcomponents / Канал доставки для вложенных подкомпонентов */
  channel?: `${CmsPasswordResetChannel}`
}>()

/** Own form state for the slot subtree, provided the same way CmsPasswordResetForm does / Собственное состояние формы для содержимого слота, как в CmsPasswordResetForm */
useCmsPasswordResetForm()

const { setPasswordResetFormStep } = useCmsPasswordResetFormStep()

const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()

if (props.channel) {
  passwordResetFormChannel.value = props.channel as CmsPasswordResetChannel
}

setPasswordResetFormStep(props.step as CmsPasswordResetFormStep)
</script>

<template>
  <slot />
</template>
