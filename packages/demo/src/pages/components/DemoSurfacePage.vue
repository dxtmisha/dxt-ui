<script setup lang="ts">
import { ref } from 'vue'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const headLabel = ref<string>('Account Settings')
const headDescription = ref<string>('Manage your profile and security preferences.')
const isBlur = ref<boolean>(false)
const isMounted = ref<boolean>(true)
const showHead = ref<boolean>(true)
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="Surface">
    <D1Section class="demo-surface-page">
      <D1Group label="Basic Panel (Default Slot Only)">
        <D1Surface data-testid="surface-basic">
          <p>Panel body content without a header.</p>
        </D1Surface>
      </D1Group>

      <D1Group label="Head Via Properties (label, description, caption, icons)">
        <D1Surface
          data-testid="surface-props-head"
          label="Account Settings"
          description="Manage your profile and security preferences."
          caption="Required"
          icon="settings"
          icon-trailing="chevron_right"
        >
          <p>Body under a property-driven header.</p>
        </D1Surface>
      </D1Group>

      <D1Group label="Head Via Slots (label, description, caption, trailing, body)">
        <D1Surface data-testid="surface-slots-head">
          <template #label><strong>Slot Label</strong></template>
          <template #description><em>Slot description</em></template>
          <template #caption><span>Slot caption</span></template>
          <template #trailing><span>Trailing action</span></template>
          <template #body><div>Cell body slot</div></template>
          <p>Main panel content.</p>
        </D1Surface>
      </D1Group>

      <D1Group label="Head Slots Only (no head properties)">
        <D1Surface data-testid="surface-slots-only">
          <template #label><strong>Slots-Only Header</strong></template>
          <p>Body with a slots-only header.</p>
        </D1Surface>
      </D1Group>

      <D1Group label="Container Tag Variants">
        <div class="demo-surface-page__stack">
          <D1Surface tag="section" label="Section"><p>section container</p></D1Surface>
          <D1Surface tag="article" label="Article"><p>article container</p></D1Surface>
          <D1Surface tag="aside" label="Aside"><p>aside container</p></D1Surface>
        </div>
      </D1Group>

      <D1Group label="Interactive Head, Blur & cellAttrs">
        <DemoFlex>
          <D1Button
            :label="showHead ? 'Hide Head' : 'Show Head'"
            size="sm"
            outline
            @click="showHead = !showHead"
          />
          <D1Button label="Rename Head" size="sm" outline @click="headLabel = 'Renamed Settings'"/>
          <D1Button
            :label="isBlur ? 'Blur: On' : 'Blur: Off'"
            size="sm"
            outline
            @click="isBlur = !isBlur"
          />
        </DemoFlex>
        <DemoValue label="state" :value="{ showHead, headLabel, isBlur }"/>
        <D1Surface
          data-testid="surface-interactive"
          :label="showHead ? headLabel : undefined"
          :description="showHead ? headDescription : undefined"
          :blur="isBlur"
          :cell-attrs="showHead ? { dynamic: true } : undefined"
        >
          <p>Interactive panel body.</p>
        </D1Surface>
      </D1Group>

      <D1Group label="Accessibility (labelId / descriptionId links)">
        <D1Surface
          data-testid="surface-a11y"
          label="Linked Label"
          label-id="surface-label-id"
          description="Linked description"
          description-id="surface-description-id"
        >
          <p>Body with ARIA-linked header.</p>
        </D1Surface>
      </D1Group>

      <D1Group label="Boundary & Edge Cases">
        <div class="demo-surface-page__stack">
          <D1Surface data-testid="surface-empty"/>
          <D1Surface
            data-testid="surface-long-label"
            label="SuperLongUnbrokenSurfaceHeaderLabelWithoutAnySpaces1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ"
            description="A very long multi-sentence description that should wrap within the header without overflowing the panel container bounds."
          >
            <p>Body under an extreme-length header.</p>
          </D1Surface>
        </div>
        <DemoBox class="demo-surface-page__narrow">
          <D1Surface label="Narrow" description="Constrained container.">
            <p>Narrow body.</p>
          </D1Surface>
        </DemoBox>
      </D1Group>

      <D1Group label="SSR & Lifecycle">
        <DemoFlex align="center">
          <D1Button
            :label="isMounted ? 'Unmount Surface' : 'Mount Surface'"
            size="sm"
            outline
            @click="isMounted = !isMounted"
          />
          <DemoValue label="Mounted" :value="isMounted"/>
        </DemoFlex>
        <DemoBox v-if="isMounted">
          <D1Surface label="Lifecycle" description="Mount / unmount cleanup.">
            <p>Lifecycle body.</p>
          </D1Surface>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-surface-page {
  &__stack {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__narrow {
    max-width: 240px;
  }
}
</style>
