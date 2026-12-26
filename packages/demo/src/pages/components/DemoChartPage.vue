<script setup lang="ts">
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoChartBarSection from '../../components/Chart/DemoChartBarSection.vue'
import DemoChartBoundariesSection from '../../components/Chart/DemoChartBoundariesSection.vue'
import DemoChartComposedSection from '../../components/Chart/DemoChartComposedSection.vue'
import DemoChartGridAxisSection from '../../components/Chart/DemoChartGridAxisSection.vue'
import DemoChartLineSection from '../../components/Chart/DemoChartLineSection.vue'
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="Chart">
    <D1Section description="Modular chart architecture supporting data-driven props, declarative provide/inject slot composition, standalone sub-components, keyboard focus, tooltips, and legends">
      <DemoChartLineSection/>
      <DemoChartBarSection/>
      <DemoChartGridAxisSection/>
      <DemoChartComposedSection/>
      <DemoChartBoundariesSection/>
    </D1Section>
  </D1Page>
</template>
