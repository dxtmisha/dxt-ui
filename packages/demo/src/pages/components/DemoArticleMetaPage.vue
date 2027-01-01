<script setup lang="ts">
import { toDemoPicture } from '../../composables/useDemoPictures'

const portrait = toDemoPicture(3)
</script>

<template>
  <D1Page label="ArticleMeta">
    <D1Section description="Author, date, reading time and views of an article.">
      <D1Group label="All parts, linked author and single parts">
        <div data-testid="demo-article-meta-full"><D1ArticleMeta author="Anna Lee" author-href="#anna" :image="portrait" date="2026-12-31" :reading-time="5" :views="12840"/></div>
        <D1ArticleMeta author="Anna Lee"/>
        <D1ArticleMeta date="2026-12-31"/>
        <D1ArticleMeta :views="0"/>
        <D1ArticleMeta language="ru-RU" date="2026-12-31" :views="1234567"/>
      </D1Group>
      <D1Group label="Narrow container and skeleton">
        <div class="demo-article-meta-page__box"><D1ArticleMeta author="Supercalifragilisticexpialidocious_without_any_spaces_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" :image="portrait" date="2026-12-31" :reading-time="25" :views="999999999"/></div>
        <D1Skeleton active><D1ArticleMeta author="Anna Lee" date="2026-12-31" :reading-time="5" is-skeleton/></D1Skeleton>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-article-meta-page {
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
