<script setup lang="ts">
import { ref } from 'vue'
import type { PanelProps } from '@dxtmisha/d1/D1Panel'

import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const paddings: readonly NonNullable<PanelProps['padding']>[] = ['sm', 'md', 'lg', 'ySm', 'yMd', 'yLg', 'none']

const isDivider = ref<boolean>(true)
const clickCount = ref<number>(0)
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="Panel">
    <D1Section description="A padded container for any content">
      <D1Group label="Basic Usage (Default)">
        <D1Panel data-testid="panel-default">Plain text content</D1Panel>
      </D1Group>

      <D1Group label="Padding (md by default)">
        <D1Panel v-for="padding in paddings" :key="padding" :padding="padding" divider :data-testid="`panel-padding-${padding}`">
          padding="{{ padding }}"
        </D1Panel>
      </D1Group>

      <D1Group label="Padding by Indent">
        <D1Panel padding-by-indent divider data-testid="panel-indent">paddingByIndent overrides padding</D1Panel>
      </D1Group>

      <D1Group label="Divider">
        <D1Panel divider data-testid="panel-divider">Row with a divider</D1Panel>
        <D1Panel data-testid="panel-without-divider">Row without a divider</D1Panel>
      </D1Group>

      <D1Group label="Composition: Side Pane Header">
        <D1Panel divider data-testid="panel-tabs">
          <D1Button label="Files" icon="folder" size="sm" tonal/>
          <D1Button icon="add" size="sm" text aria-label="Add tab"/>
        </D1Panel>
        <D1Panel divider data-testid="panel-actions">
          <D1Button icon="vertical_align_center" size="sm" text aria-label="Collapse all"/>
          <D1Button icon="list" size="sm" text aria-label="List view"/>
          <D1Button icon="more_horiz" size="sm" text aria-label="More"/>
        </D1Panel>
        <D1Panel data-testid="panel-search">
          <D1InputSearch label="Filter" outlined/>
        </D1Panel>
      </D1Group>

      <D1Group label="Interactive">
        <D1Button :label="isDivider ? 'Hide divider' : 'Show divider'" size="sm" outline @click="isDivider = !isDivider"/>
        <D1Panel :divider="isDivider" data-testid="panel-interactive">
          <D1Button label="Click me" size="sm" @click="clickCount++"/>
        </D1Panel>
        <DemoValue label="State" :value="{ divider: isDivider, clickCount }"/>
      </D1Group>

      <D1Group label="Root Tag and Attributes">
        <D1Panel tag="header" divider aria-label="Toolbar" data-testid="panel-header">header</D1Panel>
        <D1Panel tag="footer" data-testid="panel-footer">footer</D1Panel>
      </D1Group>

      <D1Group label="Boundary Content">
        <D1Panel divider data-testid="panel-empty"/>
        <D1Panel divider data-testid="panel-long">
          SuperLongUnbrokenPanelContentWithoutSpaces1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890
        </D1Panel>
        <D1Panel divider data-testid="panel-multilingual">Học tiếng Việt — Привет мир — 🚀</D1Panel>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
