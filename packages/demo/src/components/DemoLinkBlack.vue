<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const onClick = (): void => {
  void router.push({ name: 'home' })
}
</script>

<template>
  <div class="demo-link-black">
    <D1Button
      label="Back"
      icon="arrow_back"
      icon-dir
      outline
      size="sm"
      @click="onClick"
    />
  </div>
</template>
