<script setup lang="ts">
import DemoFlex from '../../components/DemoFlex.vue'
</script>

<template>
  <D1Page label="Formatted">
    <D1Section description="Locale-aware formatting components for displaying numbers, currencies, and physical units">
      <D1Group label="Formatted Number - Basic">
        <DemoFlex>
          <D1FormattedNumber :value="123456.789" />
          <D1FormattedNumber :value="123456.789" :formatting="false" />
        </DemoFlex>
      </D1Group>

      <D1Group label="Formatted Number - Currency">
        <DemoFlex>
          <D1FormattedNumber :value="1000" currency="USD" />
          <D1FormattedNumber :value="1000" currency="EUR" language="de-DE" />
          <D1FormattedNumber :value="5000" currency="JPY" language="ja-JP" />
        </DemoFlex>
      </D1Group>

      <D1Group label="Formatted Number - Unit">
        <DemoFlex>
          <D1FormattedNumber :value="50" unit="celsius" />
          <D1FormattedNumber :value="120" unit="kilometer" />
        </DemoFlex>
      </D1Group>

      <D1Group label="Formatted Unit">
        <DemoFlex>
          <D1FormattedUnit :value="100" unit="kilometer" />
          <D1FormattedUnit :value="25" unit="celsius" />
          <D1FormattedUnit :value="1.5" unit="liter" language="en-US" />
        </DemoFlex>
      </D1Group>

      <D1Group label="Formatted Geo">
        <DemoFlex>
          <D1FormattedGeo value="VN" />
          <D1FormattedGeo value="vi" type="language" />
          <D1FormattedGeo value="vi-VN" language="ru-RU" />
        </DemoFlex>
      </D1Group>

      <D1Group label="Formatted Name">
        <DemoFlex>
          <D1FormattedName first="John" last="Doe" />
        </DemoFlex>
      </D1Group>

      <D1Group label="Formatted Phone">
        <DemoFlex>
          <D1FormattedPhone value="84912345678" />
        </DemoFlex>
      </D1Group>

      <D1Group label="Formatted File Size">
        <DemoFlex>
          <D1FormattedFileSize :value="1536" />
        </DemoFlex>
      </D1Group>

      <D1Group label="Formatted Plural">
        <DemoFlex>
          <D1FormattedPlural :value="5" words="file|files" />
        </DemoFlex>
      </D1Group>

      <D1Group label="Formatted Percent">
        <DemoFlex>
          <D1FormattedPercent :value="25" />
        </DemoFlex>
      </D1Group>

      <D1Group label="Formatted List">
        <DemoFlex>
          <D1FormattedList :value="['A', 'B', 'C']" />
        </DemoFlex>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss"></style>
