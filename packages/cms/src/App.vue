<script setup lang="ts">
import { D1Container } from '@dxtmisha/d1/D1Container'
import { D1Page } from '@dxtmisha/d1/D1Page'

import CmsDemoAuthorization from './demo/CmsDemoAuthorization.vue'
import CmsDemoAuthorizationForm from './demo/CmsDemoAuthorizationForm.vue'
import CmsDemoNavigation from './demo/CmsDemoNavigation.vue'
import CmsDemoPasswordResetForm from './demo/CmsDemoPasswordResetForm.vue'
import CmsDemoThemeSwitch from './demo/CmsDemoThemeSwitch.vue'
</script>

<template>
  <D1Container>
    <D1Page label="@dxtmisha/cms">
      <CmsDemoAuthorization />
      <CmsDemoAuthorizationForm />
      <CmsDemoNavigation />
      <CmsDemoPasswordResetForm />
      <CmsDemoThemeSwitch />
    </D1Page>
  </D1Container>
</template>

<style lang="scss"></style>
