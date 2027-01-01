<script setup lang="ts">
import DemoValue from '../../components/DemoValue.vue'
import { useDemoEvent } from '../../composables/useDemoEvent'

const { eventName, onEvent } = useDemoEvent()
</script>

<template>
  <D1Page label="Share">
    <D1Section description="Sharing an article: social networks, system dialog and copying of the link.">
      <D1Group label="Default, vertical and chosen networks">
        <div data-testid="demo-share-default">
          <D1Share title="City opens a new bridge" url="https://example.com/news/bridge" @share="onEvent('share')" @copy="onEvent('copy')"/>
        </div>
        <D1Share :networks="['vk', 'telegram', 'email']" url="https://example.com/news/bridge"/>
        <D1Share vertical :networks="['facebook', 'x']"/>
        <DemoValue label="Last event" :value="eventName"/>
      </D1Group>
      <D1Group label="Narrow container and parts turned off">
        <div class="demo-share-page__box"><D1Share :networks="['facebook', 'x', 'linkedin', 'telegram', 'vk', 'whatsapp', 'email']"/></div>
        <D1Share copy-hide native-hide :networks="['whatsapp']"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-share-page {
  &__box {
    width: 360px;
    max-width: 100%;
  }

  &__wide {
    width: 720px;
    max-width: 100%;
  }
}
</style>
