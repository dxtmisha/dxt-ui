<script setup lang="ts">
import DemoFlex from '../../components/DemoFlex.vue'
import { toDemoPicture } from '../../composables/useDemoPictures'

const image = toDemoPicture(4)
</script>

<template>
  <D1Page label="Figure">
    <D1Section description="Media with a caption and a source.">
      <D1Group label="Caption and source, caption only, media only">
        <DemoFlex align="start">
          <div class="demo-figure-page__box" data-testid="demo-figure-full"><D1Figure :image="image" caption="The new bridge seen from the left bank" source="Reuters" source-href="#source"/></div>
          <div class="demo-figure-page__box"><D1Figure :image="image" caption="Caption without a source"/></div>
          <div class="demo-figure-page__box"><D1Figure :image="image"/></div>
        </DemoFlex>
      </D1Group>
      <D1Group label="Long text, slot content and skeleton">
        <DemoFlex align="start">
          <div class="demo-figure-page__box"><D1Figure :image="image" caption="Supercalifragilisticexpialidocious_without_any_spaces_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" source="Supercalifragilisticexpialidocious_without_any_spaces_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"/></div>
          <div class="demo-figure-page__box"><D1Figure caption="A table passed through the default slot"><D1Alert label="Chart or video goes here"/></D1Figure></div>
          <div class="demo-figure-page__box"><D1Skeleton active><D1Figure :image="image" caption="Loading" is-skeleton/></D1Skeleton></div>
        </DemoFlex>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-figure-page {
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
