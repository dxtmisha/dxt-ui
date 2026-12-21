<script setup lang="ts">
import { computed, defineComponent, h, ref } from 'vue'
import { setAreaValue } from '@dxtmisha/constructor'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const activeArea = ref<string | undefined>('header')
const nestedArea = ref<string | undefined>('inner')
const isAreaMounted = ref<boolean>(true)
const isProviderMounted = ref<boolean>(true)

const DemoAreaProvider = defineComponent({
  name: 'DemoAreaProvider',
  props: {
    value: {
      type: String,
      default: undefined
    }
  },
  setup(props, { slots }) {
    setAreaValue(computed(() => props.value))
    return () => h('div', slots.default?.())
  }
})

const onToggleAreaMounted = (): void => {
  isAreaMounted.value = !isAreaMounted.value
}

const onToggleProviderMounted = (): void => {
  isProviderMounted.value = !isProviderMounted.value
}
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="Area">
    <D1Section description="Component for rendering content based on the current area context">
      <D1Group label="Dynamic Area Switching & Scoped Slots">
        <DemoFlex>
          <D1Button label="header" size="sm" @click="activeArea = 'header'"/>
          <D1Button label="sidebar" size="sm" @click="activeArea = 'sidebar'"/>
          <D1Button label="content" size="sm" @click="activeArea = 'content'"/>
          <D1Button label="unknown (fallback)" size="sm" outline @click="activeArea = 'unknown'"/>
          <D1Button label="undefined (inherit #group)" size="sm" outline @click="activeArea = undefined"/>
        </DemoFlex>
        <DemoFlex>
          <DemoValue label="activeArea" :value="activeArea"/>
        </DemoFlex>
        <DemoBox>
          <DemoAreaProvider :value="activeArea">
            <D1Area area-default="fallback">
              <template #header="slotProps">
                <span>Rendered slot: #header (scoped: {{ slotProps }})</span>
              </template>
              <template #sidebar>
                <span>Rendered slot: #sidebar</span>
              </template>
              <template #content>
                <span>Rendered slot: #content</span>
              </template>
              <template #group>
                <span>Rendered slot: #group (inherited from D1Group when provider is undefined)</span>
              </template>
              <template #fallback>
                <span>Rendered slot: #fallback (from areaDefault)</span>
              </template>
              <template #default="slotProps">
                <span>Rendered slot: #default (scoped: {{ slotProps }})</span>
              </template>
            </D1Area>
          </DemoAreaProvider>
        </DemoBox>
      </D1Group>

      <D1Group label="Container Context Inheritance & Fallbacks">
        <DemoBox>
          <D1Area area-default="summary">
            <template #group>
              <span>Inherited layout context from enclosing D1Group (#group)</span>
            </template>
            <template #summary>
              <span>Standalone area resolved via area-default="summary"</span>
            </template>
            <template #default>
              <span>Default fallback content</span>
            </template>
          </D1Area>
        </DemoBox>
        <DemoBox>
          <D1Area area-default="nonexistent">
            <template #default>
              <span>Fallback to #default slot when no matching named slot exists</span>
            </template>
          </D1Area>
        </DemoBox>
        <DemoBox>
          <D1Area area-default="empty-no-slots"/>
        </DemoBox>
      </D1Group>

      <D1Group label="Nested Providers & Override">
        <DemoFlex>
          <D1Button label="Use inner" size="sm" @click="nestedArea = 'inner'"/>
          <D1Button label="Clear inner (inherit outer)" size="sm" outline @click="nestedArea = undefined"/>
          <D1Button label="Unknown (default)" size="sm" outline @click="nestedArea = 'missing'"/>
          <DemoValue label="nestedArea" :value="nestedArea"/>
        </DemoFlex>
        <DemoBox>
          <DemoAreaProvider value="outer">
            <DemoAreaProvider :value="nestedArea">
              <D1Area>
                <template #inner>
                  <span>Resolved from inner provider: #inner</span>
                </template>
                <template #outer>
                  <span>Inherited from outer provider: #outer</span>
                </template>
                <template #default>
                  <span>Default fallback</span>
                </template>
              </D1Area>
            </DemoAreaProvider>
          </DemoAreaProvider>
        </DemoBox>
      </D1Group>

      <D1Group label="Accessibility (Semantic Landmarks)">
        <DemoBox>
          <DemoAreaProvider value="navigation">
            <D1Area area-default="navigation">
              <template #navigation>
                <nav aria-label="Area landmark navigation" role="region" aria-live="polite">
                  Accessible landmark slot rendered without extra wrapper nodes
                </nav>
              </template>
            </D1Area>
          </DemoAreaProvider>
        </DemoBox>
      </D1Group>

      <D1Group label="Boundary, Prototype Guard & Edge Cases">
        <DemoFlex direction="column">
          <DemoBox>
            <DemoAreaProvider value="">
              <D1Area area-default="fallback">
                <template #fallback>
                  <span>Should not match areaDefault for empty string</span>
                </template>
                <template #default>
                  <span>Fallback when injected area is empty string ""</span>
                </template>
              </D1Area>
            </DemoAreaProvider>
          </DemoBox>
          <DemoBox>
            <DemoAreaProvider value="   ">
              <D1Area area-default="fallback">
                <template #default>
                  <span>Fallback when injected area is whitespace "   "</span>
                </template>
              </D1Area>
            </DemoAreaProvider>
          </DemoBox>
          <DemoBox>
            <DemoAreaProvider value="0">
              <D1Area area-default="0">
                <template #0>
                  <span>Matched slot #0 for area="0"</span>
                </template>
                <template #default>
                  <span>Default fallback</span>
                </template>
              </D1Area>
            </DemoAreaProvider>
          </DemoBox>
          <DemoBox>
            <DemoAreaProvider value="toString">
              <D1Area area-default="toString">
                <template #default>
                  <span>Safe #default fallback for Object.prototype key "toString"</span>
                </template>
              </D1Area>
            </DemoAreaProvider>
          </DemoBox>
          <DemoBox>
            <DemoAreaProvider value="constructor">
              <D1Area area-default="constructor">
                <template #default>
                  <span>Safe #default fallback for Object.prototype key "constructor"</span>
                </template>
              </D1Area>
            </DemoAreaProvider>
          </DemoBox>
          <DemoBox>
            <DemoAreaProvider value="__proto__">
              <D1Area area-default="__proto__">
                <template #default>
                  <span>Safe #default fallback for "__proto__"</span>
                </template>
              </D1Area>
            </DemoAreaProvider>
          </DemoBox>
          <DemoBox class="demo-area-page__narrow">
            <DemoAreaProvider value="unicode">
              <D1Area area-default="unicode">
                <template #unicode>
                  <span>
                    SupercalifragilisticexpialidociousUnbrokenAreaTextWithoutSpaces
                    Привет / Học tiếng Việt / 🚀 &lt;img src=x onerror=alert(1)&gt;
                  </span>
                </template>
              </D1Area>
            </DemoAreaProvider>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="SSR & Lifecycle (Mount / Unmount)">
        <DemoFlex>
          <D1Button
            :label="isProviderMounted ? 'Unmount Provider' : 'Mount Provider'"
            size="sm"
            @click="onToggleProviderMounted"
          />
          <D1Button
            :label="isAreaMounted ? 'Unmount Area' : 'Mount Area'"
            size="sm"
            outline
            @click="onToggleAreaMounted"
          />
          <DemoValue label="Provider Mounted" :value="isProviderMounted"/>
          <DemoValue label="Area Mounted" :value="isAreaMounted"/>
        </DemoFlex>
        <DemoBox v-if="isAreaMounted">
          <DemoAreaProvider v-if="isProviderMounted" value="live">
            <D1Area area-default="standalone">
              <template #live>
                <span>Active injected slot: #live</span>
              </template>
              <template #group>
                <span>Provider unmounted fallback: inherited #group</span>
              </template>
              <template #standalone>
                <span>Provider unmounted fallback: #standalone</span>
              </template>
            </D1Area>
          </DemoAreaProvider>
          <D1Area v-else area-default="standalone">
            <template #group>
              <span>Provider unmounted fallback: inherited #group</span>
            </template>
            <template #standalone>
              <span>Provider unmounted fallback: #standalone</span>
            </template>
          </D1Area>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-area-page {
  &__narrow {
    max-width: 240px;
    overflow-wrap: anywhere;
  }
}
</style>
