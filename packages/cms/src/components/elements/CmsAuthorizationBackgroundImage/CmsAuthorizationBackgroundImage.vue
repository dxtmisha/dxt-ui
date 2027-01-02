<script setup lang="ts">
// export:none

import { ComponentStorageOutlet } from '@dxtmisha/functional'

import { useCmsAuthorizationBackground } from '../../../composables/useCmsAuthorizationBackground'

defineOptions({
  name: 'CmsAuthorizationBackgroundImage'
})

const {
  authorizationBackgroundImage,
  authorizationBackgroundTimeOfDay
} = useCmsAuthorizationBackground()
</script>

<template>
  <ComponentStorageOutlet
    v-if="authorizationBackgroundImage"
    name="image-cover"
    class="cms-authorization-background-image"
    :class="`cms-authorization-background-image--${authorizationBackgroundTimeOfDay}`"
    aria-hidden="true"
    :props="{
      value: authorizationBackgroundImage
    }"
  />
</template>

<style lang="scss">
.cms-authorization-background-image {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;

  &--morning {
    filter: var(--cms-background-filter-morning);
  }

  &--day {
    filter: var(--cms-background-filter-day);
  }

  &--evening {
    filter: var(--cms-background-filter-evening);
  }

  &--night {
    filter: var(--cms-background-filter-night);
  }
}
</style>
