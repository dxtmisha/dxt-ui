<script setup lang="ts">
import { ref } from 'vue'

import DemoValue from '../../components/DemoValue.vue'

const list = [
  { id: 'demo-toc-start', label: 'How it began' },
  { id: 'demo-toc-build', label: 'Construction' },
  { id: 'demo-toc-cost', label: 'What it cost', level: 2 },
  { id: 'demo-toc-next', label: 'What is next' }
]
const selected = ref<string>()
</script>

<template>
  <D1Page label="TableOfContents">
    <D1Section description="Links to the headings of an article; the current one follows the scroll.">
      <D1Group label="Following the scroll of the article">
        <div class="demo-table-of-contents-page__layout">
          <div data-testid="demo-toc"><D1TableOfContents :list="list" label="Contents" @update:selected="selected = $event"/></div>
          <div class="demo-table-of-contents-page__article" data-testid="demo-toc-article" tabindex="0">
            <section v-for="item in list" :key="item.id">
              <h2 :id="item.id">{{ item.label }}</h2>
              <p v-for="index in 6" :key="index">Paragraph {{ index }} of the part about the new bridge across the river.</p>
            </section>
          </div>
        </div>
        <DemoValue label="Current" :value="selected"/>
      </D1Group>
      <D1Group label="Without a title, long items and skeleton">
        <div class="demo-table-of-contents-page__box"><D1TableOfContents :list="[{ id: 'none', label: 'Supercalifragilisticexpialidocious_without_any_spaces_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' }, { id: 'other', label: 'Second', level: 3 }]" selected="none"/></div>
        <div class="demo-table-of-contents-page__box"><D1Skeleton active><D1TableOfContents :list="list" label="Contents" observe-hide is-skeleton/></D1Skeleton></div>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-table-of-contents-page {
  &__box {
    width: 360px;
    max-width: 100%;
  }

  &__wide {
    width: 720px;
    max-width: 100%;
  }

  &__layout {
    display: grid;
    grid-template-columns: minmax(0, 240px) minmax(0, 1fr);
    gap: 24px;
  }

  &__article {
    height: 360px;
    overflow: auto;
  }
}
</style>
