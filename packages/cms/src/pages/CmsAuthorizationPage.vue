<script setup lang="ts">
import { ComponentStorageOutlet } from '@dxtmisha/functional'
import { GlobalServer } from '@dxtmisha/functional-basic'

import { CMS_GLOBAL_DEFAULTS } from '../functions/initCms/initCmsGlobal'

import CmsAuthorization from '../components/CmsAuthorization/CmsAuthorization.vue'
import CmsAuthorizationBackgroundImage from '../components/elements/CmsAuthorizationBackgroundImage/CmsAuthorizationBackgroundImage.vue'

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

/** Bottom left page title resolved from `GlobalServer` / Заголовок внизу слева из `GlobalServer` */
const title = GlobalServer.get(CmsGlobalKey.title, CMS_GLOBAL_DEFAULTS[CmsGlobalKey.title])

/** Bottom right footer text resolved from `GlobalServer` / Нижний текст справа из `GlobalServer` */
const footer = GlobalServer.get(CmsGlobalKey.footer, CMS_GLOBAL_DEFAULTS[CmsGlobalKey.footer])
</script>

<template>
  <ComponentStorageOutlet
    name="page-main"
    class="cms-authorization-page"
  >
    <CmsAuthorizationBackgroundImage />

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
      v-if="title || footer"
      name="footer"
      class="cms-authorization-page__footer"
    >
      <ComponentStorageOutlet
        name="plate-inverse"
        class="cms-authorization-page__bar"
      >
        <div
          v-if="title"
          class="cms-authorization-page__title"
        >
          {{ title }}
        </div>

        <div
          v-if="footer"
          class="cms-authorization-page__copyright"
        >
          {{ footer }}
        </div>
      </ComponentStorageOutlet>
    </ComponentStorageOutlet>
  </ComponentStorageOutlet>
</template>

<style lang="scss">
.cms-authorization-page {
  position: relative;
  isolation: isolate;
  min-height: var(--cms-page-min-height);
  overflow: clip;

  &__content {
    margin-block: auto;
  }

  &__card {
    width: 100%;
    max-width: var(--cms-auth-card-max-width);
    margin-inline: auto;
  }

  &__bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--cms-header-gap);
  }

  &__copyright {
    margin-inline-start: auto;
  }
}
</style>
