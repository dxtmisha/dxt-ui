<script setup lang="ts">
import { ComponentStorageOutlet } from '@dxtmisha/functional'
import { GlobalServer } from '@dxtmisha/functional-basic'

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

/** Full-bleed background image URL resolved from `GlobalServer` / URL фонового изображения из `GlobalServer` */
const backgroundImage = GlobalServer.get(
  CmsGlobalKey.authorizationBackground,
  CMS_GLOBAL_DEFAULTS[CmsGlobalKey.authorizationBackground]
)
</script>

<template>
  <main class="cms-authorization-page">
    <ComponentStorageOutlet
      v-if="backgroundImage"
      name="image-cover"
      class="cms-authorization-page__background"
      aria-hidden="true"
      :props="{
        value: backgroundImage
      }"
    />

    <header
      v-if="title"
      class="cms-authorization-page__header"
    >
      <ComponentStorageOutlet
        name="header"
        class="cms-authorization-page__title"
        :props="{
          label: title
        }"
      />
    </header>

    <section class="cms-authorization-page__content">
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
    </section>

    <footer
      v-if="footer"
      class="cms-authorization-page__footer"
    >
      {{ footer }}
    </footer>
  </main>
</template>

<style lang="scss">
.cms-authorization-page {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  min-height: 100dvh;
  padding-block: 24px;
  padding-inline: 16px;
  box-sizing: border-box;
  overflow: hidden;

  &__background {
    position: absolute;
    inset: 0;
    z-index: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  &__header,
  &__content,
  &__footer {
    position: relative;
    z-index: 1;
    width: 100%;
  }

  &__header {
    display: flex;
    justify-content: center;
    text-align: center;
  }

  &__content {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  &__card {
    width: 100%;
    max-width: 440px;
  }

  &__footer {
    text-align: center;
    font-size: 0.875rem;
    opacity: 0.85;
  }
}
</style>
