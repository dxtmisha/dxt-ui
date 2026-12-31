<script setup lang="ts">
import { computed } from 'vue'
import { ComponentStorageOutlet, useTranslateRef } from '@dxtmisha/functional'
import { GlobalServer } from '@dxtmisha/functional-basic'

import { useCmsUser } from '../composables/useCmsUser'
import { CMS_GLOBAL_DEFAULTS } from '../functions/initCms/initCmsGlobal'

import CmsThemeSwitch from '../components/CmsThemeSwitch/CmsThemeSwitch.vue'
import CmsLayoutDefault from '../layout/CmsLayoutDefault.vue'

import { CmsGlobalKey } from '../types/cmsInitTypes'

defineOptions({
  name: 'CmsPage'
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
  <CmsLayoutDefault>
    <main class="cms-page">
      <header class="cms-page__header">
        <ComponentStorageOutlet
          v-if="title"
          name="header"
          class="cms-page__title"
          :props="{
            label: title
          }"
        />

        <CmsThemeSwitch class="cms-page__theme" />
      </header>

      <section class="cms-page__content">
        <ComponentStorageOutlet
          name="surface-card"
          class="cms-page__card"
        >
          <ComponentStorageOutlet
            name="alert-success"
            class="cms-page__status"
            :props="{
              label: translate['cms-auth-already_authenticated'],
              description: userLabel
            }"
          />
        </ComponentStorageOutlet>
      </section>
    </main>
  </CmsLayoutDefault>
</template>

<style lang="scss">
.cms-page {
  display: flex;
  flex-direction: column;
  gap: var(--cms-page-gap);
  flex: 1 1 0;
  padding-block: var(--cms-page-padding-block);
  padding-inline: var(--cms-page-padding-inline);
  box-sizing: border-box;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--cms-header-gap);
  }

  &__content {
    display: flex;
    justify-content: center;
    align-items: flex-start;
  }

  &__card {
    width: 100%;
    max-width: var(--cms-card-max-width);
  }
}
</style>
