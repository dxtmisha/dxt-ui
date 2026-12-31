<script setup lang="ts">
import { ComponentStorageOutlet } from '@dxtmisha/functional'

defineOptions({
  name: 'CmsLayoutDefault'
})
</script>

<template>
  <div class="cms-layout-default">
    <ComponentStorageOutlet
      name="navigation"
      class="cms-layout-default__navigation"
    />

    <div class="cms-layout-default__main">
      <slot />
    </div>
  </div>
</template>

<style lang="scss">
.cms-layout-default {
  display: flex;
  min-height: var(--cms-page-min-height);

  &__main {
    display: flex;
    flex-direction: column;
    flex: 1 1 0;
    min-width: 0;
  }
}
</style>
