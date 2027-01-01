<script setup lang="ts">
import { toDemoPicture } from '../../composables/useDemoPictures'

const portrait = toDemoPicture(3)
</script>

<template>
  <D1Page label="Quote">
    <D1Section description="Quotation with its author.">
      <D1Group label="With photo, without photo, text only">
        <div class="demo-quote-page__wide" data-testid="demo-quote-full"><D1Quote text="We waited for this bridge for ten years, and now the other bank is a short walk away." author="Anna Lee" role="Resident of the district" :image="portrait" cite="#interview"/></div>
        <div class="demo-quote-page__wide"><D1Quote text="Short quote." author="Mayor"/></div>
        <div class="demo-quote-page__wide"><D1Quote text="A quote without an author."/></div>
      </D1Group>
      <D1Group label="Long text and skeleton">
        <div class="demo-quote-page__box"><D1Quote text="Supercalifragilisticexpialidocious_without_any_spaces_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" author="Supercalifragilisticexpialidocious_without_any_spaces_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" role="Editor"/></div>
        <div class="demo-quote-page__box"><D1Skeleton active><D1Quote text="Loading" author="Anna" :image="portrait" is-skeleton/></D1Skeleton></div>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-quote-page {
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
