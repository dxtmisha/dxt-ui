<script setup lang="ts">
import { computed } from 'vue'
import { forEach } from '@dxtmisha/functional'
import { useWikiItemFocus } from '../../composables/useWikiItemFocus'
import { useWikiPropsHide } from '../../composables/useWikiPropsHide'

defineOptions({
  name: 'DxtTestWikiAnchor'
})

const props = defineProps<{
  list: ({ name: string })[]
}>()

const { setFocus } = useWikiItemFocus()
const { hide: hideProps, isHiddenComponent } = useWikiPropsHide()

const anchorList = computed(() => {
  const list = forEach(
    props.list,
    item => item.name.replace(/AiWiki$/, '')
  ).sort()

  if (hideProps.value) {
    return list.filter(item => !isHiddenComponent(item))
  }

  return list
})
</script>

<template>
  <div class="dxt-test-wiki-anchor">
    <a @click="setFocus('all')" href="#">All</a>
    <div
      v-for="item in anchorList"
      :key="item"
      class="dxt-test-wiki-anchor__item"
    >
      <a @click="setFocus(item)" :href="`#${item}`">{{ item }}</a>
    </div>
  </div>
</template>

<style lang="scss">
.dxt-test-wiki-anchor {
  column-count: 6;
  column-gap: 8px;

  &__item {
    break-inside: avoid;
  }
}
</style>
