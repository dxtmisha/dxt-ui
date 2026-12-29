<script setup lang="ts">
import DemoChartBarSection from '../../components/Chart/DemoChartBarSection.vue'
import DemoChartBoundariesSection from '../../components/Chart/DemoChartBoundariesSection.vue'
import DemoChartComposedSection from '../../components/Chart/DemoChartComposedSection.vue'
import DemoChartGridAxisSection from '../../components/Chart/DemoChartGridAxisSection.vue'
import DemoChartLineSection from '../../components/Chart/DemoChartLineSection.vue'
import DemoChartPlaygroundSection from '../../components/Chart/DemoChartPlaygroundSection.vue'
import DemoChartScatterSection from '../../components/Chart/DemoChartScatterSection.vue'
import DemoChartSpecializedSection from '../../components/Chart/DemoChartSpecializedSection.vue'
</script>

<template>
  <D1Page label="Chart">
    <D1Section description="Complete modular chart demonstration covering all series types (Line, Bar, Scatter/Bubble, Range, Heatmap, Lollipop/Dumbbell, Candlestick, Boxplot, Waterfall, Reference), interactive property mixer, all slots, *Attrs forwarding, keyboard focus, tooltips, legends, themes, RTL, and boundary states">
      <DemoChartPlaygroundSection/>
      <DemoChartLineSection/>
      <DemoChartBarSection/>
      <DemoChartScatterSection/>
      <DemoChartSpecializedSection/>
      <DemoChartGridAxisSection/>
      <DemoChartComposedSection/>
      <DemoChartBoundariesSection/>
    </D1Section>
  </D1Page>
</template>
