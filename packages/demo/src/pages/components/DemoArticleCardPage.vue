<script setup lang="ts">
import { ref } from 'vue'

import DemoFlex from '../../components/DemoFlex.vue'
import { toDemoPicture } from '../../composables/useDemoPictures'

const image = toDemoPicture(2)
const full = {
  image,
  rubric: 'World',
  label: 'City opens a new bridge across the river',
  href: '#bridge',
  description: 'The crossing shortens the way to the centre by twenty minutes and is open to cyclists.',
  author: 'Anna Lee',
  date: '2026-12-31',
  readingTime: 5,
  views: 12840
}
const isSkeleton = ref(false)
</script>

<template>
  <D1Page label="ArticleCard">
    <D1Section description="News card of a feed: media, category, linked title, announcement and metadata.">
      <D1Group label="Full, minimal and long content">
        <DemoFlex align="stretch">
          <div class="demo-article-card-page__box" data-testid="demo-article-card-full"><D1ArticleCard v-bind="full"/></div>
          <div class="demo-article-card-page__box"><D1ArticleCard label="Only a title"/></div>
          <div class="demo-article-card-page__box"><D1ArticleCard rubric="Tech" label="Supercalifragilisticexpialidocious_without_any_spaces_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" description="Supercalifragilisticexpialidocious_without_any_spaces_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" href="#long"/></div>
        </DemoFlex>
      </D1Group>
      <D1Group label="horizontal, featured and stretched">
        <div class="demo-article-card-page__wide"><D1ArticleCard v-bind="full" horizontal stretched/></div>
        <div class="demo-article-card-page__wide"><D1ArticleCard v-bind="full" featured/></div>
      </D1Group>
      <D1Group label="Actions, footer slot and skeleton">
        <D1Switch v-model:value="isSkeleton" label="Skeleton"/>
        <DemoFlex align="stretch">
          <div class="demo-article-card-page__box"><D1Skeleton :active="isSkeleton"><D1ArticleCard v-bind="full" :actions-list="[{ label: 'Read', value: 'read' }]" :is-skeleton="isSkeleton"/></D1Skeleton></div>
          <div class="demo-article-card-page__box"><D1ArticleCard v-bind="full" schema><template #footer>Updated an hour ago</template></D1ArticleCard></div>
        </DemoFlex>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-article-card-page {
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
