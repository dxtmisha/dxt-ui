<script setup lang="ts">
import { ComponentStorageOutlet } from '@dxtmisha/functional'
import { GlobalServer } from '@dxtmisha/functional-basic'

import { useCmsAuthorizationBackground } from '../composables/useCmsAuthorizationBackground'
import { CMS_GLOBAL_DEFAULTS } from '../functions/initCms/initCmsGlobal'

import CmsAuthorization from '../components/CmsAuthorization/CmsAuthorization.vue'

import {
  CmsAuthorizationPageDefaults,
  type CmsAuthorizationPageEmits,
  type CmsAuthorizationPageProps
} from '../types/user/cmsAuthorizationPageTypes'
import { CmsGlobalKey } from '../types/cmsInitTypes'

defineOptions({
  name: 'CmsAuthorizationPage'
})

withDefaults(defineProps<CmsAuthorizationPageProps>(), CmsAuthorizationPageDefaults)
const emit = defineEmits<CmsAuthorizationPageEmits>()

/** Top centered page title resolved from `GlobalServer` / Верхний заголовок по центру из `GlobalServer` */
const title = GlobalServer.get(CmsGlobalKey.title, CMS_GLOBAL_DEFAULTS[CmsGlobalKey.title])

/** Bottom centered footer text resolved from `GlobalServer` / Нижний текст по центру из `GlobalServer` */
const footer = GlobalServer.get(CmsGlobalKey.footer, CMS_GLOBAL_DEFAULTS[CmsGlobalKey.footer])

const {
  authorizationBackgroundImage,
  authorizationBackgroundTimeOfDay
} = useCmsAuthorizationBackground()
</script>

<template>
  <ComponentStorageOutlet
    name="page-main"
    class="cms-authorization-page"
    :class="`cms-authorization-page--${authorizationBackgroundTimeOfDay}`"
  >
    <ComponentStorageOutlet
      v-if="authorizationBackgroundImage"
      name="image-cover"
      class="cms-authorization-page__background"
      aria-hidden="true"
      :props="{
        value: authorizationBackgroundImage
      }"
    />

    <ComponentStorageOutlet
      v-if="title"
      name="header"
      class="cms-authorization-page__header"
      :props="{
        label: title
      }"
    />

    <ComponentStorageOutlet
      name="section"
      class="cms-authorization-page__content"
    >
      <ComponentStorageOutlet
        name="surface-card"
        class="cms-authorization-page__card"
      >
        <CmsAuthorization
          :mode="mode"
          @update:mode="emit('update:mode', $event)"
          @password-reset-success="emit('password-reset-success')"
        />
      </ComponentStorageOutlet>
    </ComponentStorageOutlet>

    <ComponentStorageOutlet
      v-if="footer"
      name="text-description-sm"
      class="cms-authorization-page__footer"
      :props="{
        tag: 'footer',
        description: footer
      }"
    />
  </ComponentStorageOutlet>
</template>

<style lang="scss">
.cms-authorization-page {
  position: relative;
  isolation: isolate;
  min-height: var(--cms-page-min-height);
  overflow: clip;

  &__background {
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
  }

  &--morning &__background {
    filter: var(--cms-background-filter-morning);
  }

  &--day &__background {
    filter: var(--cms-background-filter-day);
  }

  &--evening &__background {
    filter: var(--cms-background-filter-evening);
  }

  &--night &__background {
    filter: var(--cms-background-filter-night);
  }

  &__header {
    display: flex;
    justify-content: center;
    text-align: center;
  }

  &__content {
    margin-block: auto;
  }

  &__card {
    width: 100%;
    max-width: var(--cms-auth-card-max-width);
    margin-inline: auto;
  }

  &__footer {
    text-align: center;
  }
}
</style>
