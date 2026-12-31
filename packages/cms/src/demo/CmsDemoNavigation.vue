<script setup lang="ts">
import { D1Block } from '@dxtmisha/d1/D1Block'
import { D1Grid } from '@dxtmisha/d1/D1Grid'
import { D1GridItem } from '@dxtmisha/d1/D1GridItem'
import { D1Section } from '@dxtmisha/d1/D1Section'
import { Registry } from '@dxtmisha/functional-basic'
import { DxtTestShowcaseItem } from '@dxtmisha/test'

import { CmsNavigation } from '../components/CmsNavigation'
import { useCmsNavigation } from '../composables/useCmsNavigation'

import { CmsNavigationGroup } from '../types/cmsNavigationTypes'

defineOptions({
  name: 'CmsDemoNavigation'
})

const { navigationSelected } = useCmsNavigation()
navigationSelected.value = 'showcase-dashboard'

Registry.addList([
  {
    id: 'showcase-dashboard',
    group: CmsNavigationGroup.top,
    priority: 100,
    data: { label: 'Dashboard', labelShort: 'Home', icon: 'dashboard' }
  },
  {
    id: 'showcase-content',
    group: CmsNavigationGroup.top,
    priority: 80,
    data: { label: 'Content', icon: 'article' }
  },
  {
    id: 'showcase-users',
    group: CmsNavigationGroup.top,
    priority: 60,
    data: { label: 'Users', icon: 'group' }
  },
  {
    id: 'showcase-settings',
    group: CmsNavigationGroup.bottom,
    priority: 20,
    data: { label: 'Settings', icon: 'settings' }
  }
])
</script>

<template>
  <D1Section label="CmsNavigation">
    <D1Block>
      <D1Grid>
        <D1GridItem base="12" sm="12" md="6" lg="6">
          <DxtTestShowcaseItem
            label="Default side navigation"
            description="Responsive sidebar navigation panel populated from Registry sections"
            :component="CmsNavigation"
            name="CmsNavigation"
          />
        </D1GridItem>
      </D1Grid>
    </D1Block>
  </D1Section>
</template>

<style lang="scss"></style>
