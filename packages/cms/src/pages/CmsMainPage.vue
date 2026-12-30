<script setup lang="ts">
import { computed } from 'vue'
import { ComponentStorageOutlet, useTranslateRef } from '@dxtmisha/functional'
import { GlobalServer } from '@dxtmisha/functional-basic'

import { useCmsUser } from '../composables/useCmsUser'
import { CMS_GLOBAL_DEFAULTS } from '../functions/initCms/initCmsGlobal'

import CmsThemeSwitch from '../components/CmsThemeSwitch/CmsThemeSwitch.vue'

import { CmsGlobalKey } from '../types/cmsInitTypes'

defineOptions({
  name: 'CmsMainPage'
})

const { userItem } = useCmsUser()

const translate = useTranslateRef([
  'cms-auth-already_authenticated'
] as const)

/** Page title resolved from `GlobalServer` / Заголовок страницы из `GlobalServer` */
const title = GlobalServer.get(CmsGlobalKey.title, CMS_GLOBAL_DEFAULTS[CmsGlobalKey.title])

/** Authenticated user display name or email / Отображаемое имя или email авторизованного пользователя */
const userLabel = computed(() => userItem.value.getFullName() || userItem.value.getEmail() || '')
</script>

<template>
  <main class="cms-main-page">
    <header class="cms-main-page__header">
      <ComponentStorageOutlet
        v-if="title"
        name="header"
        class="cms-main-page__title"
        :props="{
          label: title
        }"
      />

      <CmsThemeSwitch class="cms-main-page__theme" />
    </header>

    <section class="cms-main-page__content">
      <ComponentStorageOutlet
        name="surface-card"
        class="cms-main-page__card"
      >
        <ComponentStorageOutlet
          name="alert-success"
          class="cms-main-page__status"
          :props="{
            label: translate['cms-auth-already_authenticated'],
            description: userLabel
          }"
        />
      </ComponentStorageOutlet>
    </section>
  </main>
</template>

<style lang="scss">
.cms-main-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
  min-height: 100dvh;
  padding-block: 24px;
  padding-inline: 16px;
  box-sizing: border-box;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  &__content {
    display: flex;
    justify-content: center;
    align-items: flex-start;
  }

  &__card {
    width: 100%;
    max-width: 640px;
  }
}
</style>
