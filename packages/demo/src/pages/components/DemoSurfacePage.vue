<script setup lang="ts">
import { ref } from 'vue'
import type { SurfaceProps } from '@dxtmisha/d1/D1Surface'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const headLabel = ref<string>('Account Settings')
const headDescription = ref<string>('Manage your profile and security preferences.')
const isBlur = ref<boolean>(false)
const isMounted = ref<boolean>(true)
const showHead = ref<boolean>(true)

const elevationOptions: ReadonlyArray<NonNullable<SurfaceProps['elevation']>> = ['sm', 'md', 'lg']

const allPaletteOptions: ReadonlyArray<NonNullable<SurfaceProps['palette']>> = [
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
  'slate',
  'gray',
  'zinc',
  'neutral',
  'stone',
  'black',
  'white'
]
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="Surface">
    <D1Section class="demo-surface-page" description="A panel container with an optional Cell-based header for title, caption, icon, and description alongside default body content">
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

      <D1Group label="Head State & Icon Properties">
        <div class="demo-surface-page__stack">
          <D1Surface
            data-testid="surface-selected"
            label="Selected with icon object"
            :icon="{ icon: 'settings', iconActive: 'star' }"
            selected
          >
            <p>selected + icon object (iconActive)</p>
          </D1Surface>
          <D1Surface
            data-testid="surface-icon-transform"
            label="Icon turn / dir"
            icon="chevron_right"
            icon-turn
            icon-dir
          >
            <p>iconTurn + iconDir</p>
          </D1Surface>
          <D1Surface
            data-testid="surface-icon-hide"
            label="Icon hide"
            icon="settings"
            icon-hide
          >
            <p>iconHide</p>
          </D1Surface>
          <D1Surface
            data-testid="surface-icon-palette"
            label="Icon palette"
            icon="settings"
            icon-palette
          >
            <p>iconPalette</p>
          </D1Surface>
          <D1Surface
            data-testid="surface-icon-attrs"
            label="Icon attrs"
            icon="settings"
            :icon-attrs="{ 'data-surface-icon': 'marked' }"
          >
            <p>iconAttrs</p>
          </D1Surface>
          <D1Surface
            data-testid="surface-caption-decorative"
            label="Caption decorative"
            caption="(decorative)"
            caption-decorative
          >
            <p>captionDecorative</p>
          </D1Surface>
          <D1Surface
            data-testid="surface-trailing-variants"
            label="Trailing variants"
            icon-trailing="chevron_right"
            icon-trailing-turn-only
            icon-trailing-dir-only
            icon-trailing-palette
          >
            <p>iconTrailingTurnOnly + DirOnly + Palette</p>
          </D1Surface>
        </div>
      </D1Group>

      <D1Group label="Appearances (primary, secondary) & Blur">
        <div class="demo-surface-page__stack">
          <D1Surface data-testid="surface-appearance-default" label="Default" description="Base surface.">
            <p>Default appearance</p>
          </D1Surface>
          <D1Surface
            data-testid="surface-appearance-primary"
            primary
            label="Primary"
            description="Emphasized surface."
          >
            <p>Primary appearance</p>
          </D1Surface>
          <D1Surface
            data-testid="surface-appearance-secondary"
            secondary
            label="Secondary"
            description="Tonal surface."
          >
            <p>Secondary appearance</p>
          </D1Surface>
          <D1Surface
            data-testid="surface-appearance-blur"
            blur
            label="Blur"
            description="Backdrop blur."
          >
            <p>Blur effect</p>
          </D1Surface>
        </div>
      </D1Group>

      <D1Group label="Elevation (sm, md, lg)">
        <div class="demo-surface-page__stack">
          <D1Surface
            v-for="elevationName in elevationOptions"
            :key="elevationName"
            :data-testid="`surface-elevation-${elevationName}`"
            :elevation="elevationName"
            :label="`Elevation ${elevationName}`"
          >
            <p>box-shadow + border-radius per elevation</p>
          </D1Surface>
        </div>
      </D1Group>

      <D1Group label="Palettes (All 24 Tokens, primary appearance)">
        <div class="demo-surface-page__stack">
          <D1Surface
            v-for="paletteName in allPaletteOptions"
            :key="paletteName"
            :data-testid="`surface-palette-${paletteName}`"
            :palette="paletteName"
            primary
            :label="paletteName"
          >
            <p>primary + palette {{ paletteName }}</p>
          </D1Surface>
        </div>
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
