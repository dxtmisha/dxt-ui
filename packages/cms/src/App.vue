<script setup lang="ts">
import { D1Container } from '@dxtmisha/d1/D1Container'
import { D1Page } from '@dxtmisha/d1/D1Page'

import CmsDemoAuthorizationForm from './demo/CmsDemoAuthorizationForm.vue'
import CmsDemoPasswordResetForm from './demo/CmsDemoPasswordResetForm.vue'
</script>

<template>
  <D1Container>
    <D1Page label="@dxtmisha/cms">
      <CmsDemoAuthorizationForm />
      <CmsDemoPasswordResetForm />
    </D1Page>
  </D1Container>
</template>

<style lang="scss"></style>
