<script setup lang="ts">
import { ref } from 'vue'
import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const interactiveTag = ref<'div' | 'section' | 'article'>('div')
const interactiveHeaderTag = ref<'h1' | 'h2' | 'h3'>('h2')
const interactiveArea = ref<'page' | 'section' | 'block' | 'compact'>('block')
const iconTurn = ref(false)
const iconHide = ref(false)
const actionClicks = ref(0)
const isMounted = ref(true)
</script>

<template>
  <DemoLinkBlack/>
  <D1Page class="demo-page-area-page" label="PageArea" tag="div" tag-header="h1">
    <D1Section aria-label="PageArea examples" description="Selects Page, Section, Block, or Group from the nearest parent layout area and forwards content and attributes to that component.">

      <D1Group label="Hierarchical delegation">
        <D1Container>
          <D1PageArea
            class="demo-page-area-page__delegated"
            data-testid="demo-page-area-root"
            headline="Root Level"
            label="Delegated Page"
            description="PageArea selects Page within a container."
            tag-header="h3"
          >
            <p>Default slot content in outer PageArea.</p>

            <D1PageArea
              data-testid="demo-page-area-level-section"
              headline="Level 1 inside Page"
              label="Delegated Section"
              caption="Auto -> section"
              description="Inside Page (area='page'), PageArea automatically delegates to D1Section."
            >
              <D1PageArea
                data-testid="demo-page-area-level-block"
                headline="Level 2 inside Section"
                label="Delegated Block"
                caption="Auto -> block"
                description="Inside Section (area='section'), PageArea automatically delegates to D1Block."
              >
                <D1PageArea
                  data-testid="demo-page-area-level-group"
                  headline="Level 3 inside Block"
                  label="Delegated Group"
                  caption="Auto -> group"
                  description="Inside Block (area='block'), PageArea automatically delegates to D1Group."
                >
                  <p>Leaf paragraph inside delegated Group.</p>
                </D1PageArea>
              </D1PageArea>
            </D1PageArea>
          </D1PageArea>
        </D1Container>
      </D1Group>

      <D1Group label="Props, tags and actions">
        <DemoFlex align="center">
          <D1Button
            size="sm"
            :primary="interactiveTag === 'article'"
            label="tag: article"
            @click="interactiveTag = 'article'"
          />
          <D1Button
            size="sm"
            :primary="interactiveTag === 'section'"
            label="tag: section"
            @click="interactiveTag = 'section'"
          />
          <D1Button
            size="sm"
            :primary="interactiveHeaderTag === 'h3'"
            label="tagHeader: h3"
            @click="interactiveHeaderTag = 'h3'"
          />
          <D1Button
            size="sm"
            :primary="interactiveArea === 'compact'"
            label="area: compact"
            @click="interactiveArea = 'compact'"
          />
          <D1Button
            size="sm"
            :primary="iconTurn"
            label="Toggle Icon Turn"
            @click="iconTurn = !iconTurn"
          />
          <D1Button
            size="sm"
            :primary="iconHide"
            label="Toggle Icon Visibility"
            @click="iconHide = !iconHide"
          />
          <DemoValue data-testid="demo-page-area-clicks" label="actionClicks" :value="actionClicks"/>
        </DemoFlex>

        <D1Block area="page">
          <D1PageArea
            data-testid="demo-page-area-interactive"
            :tag="interactiveTag"
            :tag-header="interactiveHeaderTag"
            :area="interactiveArea"
            headline="CONTROLS"
            label="Interactive PageArea"
            label-id="demo-pa-label-id"
            caption="Updated"
            description="Demonstrates tag, tagHeader, iconTurn, aria IDs, and trailing action."
            description-id="demo-pa-desc-id"
            icon="settings"
            :icon-turn="iconTurn"
            :icon-hide="iconHide"
            :header-attrs="{ 'data-testid': 'demo-page-area-header' }"
            :icon-attrs="{ 'data-testid': 'demo-page-area-icon' }"
          >
            <template #trailing>
              <D1Button
                size="sm"
                label="Action Trigger"
                @click="actionClicks++"
              />
            </template>
            <p>Current interactive area: {{ interactiveArea }}</p>
          </D1PageArea>
        </D1Block>
        <D1PageArea
          data-testid="demo-page-area-icon-object"
          label="Object icon with decorative caption"
          caption="Decorative"
          caption-decorative
          :icon="{ icon: 'settings', iconActive: 'check' }"
          icon-dir
          icon-palette
          selected
        />
        <D1PageArea data-testid="demo-page-area-no-icon" label="No icon" :icon="null"/>
      </D1Group>

      <D1Group label="Slots">
        <D1Block area="page">
          <D1PageArea data-testid="demo-page-area-slots">
            <template #headline>Custom Headline Slot</template>
            <template #label>Custom Label Slot</template>
            <template #caption>Custom Caption Slot</template>
            <template #trailing>
              <D1Badge label="TRAILING" />
            </template>
            <template #description>Custom Description Slot</template>
            <p>Custom Default Body Slot</p>
          </D1PageArea>
        </D1Block>
      </D1Group>

      <D1Group label="Boundary values">
        <DemoFlex direction="column">
          <D1PageArea
            data-testid="demo-page-area-zero"
            :headline="0"
            :label="0"
            :caption="0"
            :description="0"
          />
          <D1PageArea
            data-testid="demo-page-area-empty"
            label=""
            description="   "
          />
          <D1PageArea
            data-testid="demo-page-area-xss"
            label="<img src=x onerror=window.__xss=1>"
            description="<script>window.__xss=2</script>"
          >
            Safe plain body
          </D1PageArea>
          <DemoBox class="demo-page-area-page__narrow" container size="sm">
            <D1PageArea
              data-testid="demo-page-area-narrow"
              headline="OVERFLOWCHECK"
              label="VeryLongUnbrokenHeadingStringForMobileWrappingVerification12345"
              description="VeryLongUnbrokenDescriptionStringForNarrowContainerCheck1234567890"
            >
              Narrow container content
            </D1PageArea>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Mount and unmount">
        <DemoFlex align="center">
          <D1Button
            size="sm"
            :label="isMounted ? 'Unmount PageArea' : 'Mount PageArea'"
            @click="isMounted = !isMounted"
          />
          <DemoValue label="Mounted" :value="isMounted"/>
        </DemoFlex>
        <D1PageArea
          v-if="isMounted"
          data-testid="demo-page-area-lifecycle"
          headline="LIFECYCLE"
          label="Mountable PageArea"
          description="Verifies clean mount and unmount."
        >
          <p>Active lifecycle block.</p>
        </D1PageArea>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-page-area-page {
  &__narrow {
    @include ui.fluid;
    max-inline-size: 220px;
  }
}
</style>
