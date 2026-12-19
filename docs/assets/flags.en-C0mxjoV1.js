import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/media/3. Country Flags`}),`
`,c.jsx(n.h1,{id:`country-flags-connection-and-integration`,children:`Country Flags: Connection and Integration`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`@dxtmisha/media`}),` package provides a complete, high-performance country flag and geographic metadata subsystem covering 250+ countries and territories (ISO 3166-1 alpha-2). It offers dual rendering strategies — individual vector SVG imports and an ultra-fast WebP raster sprite with CSS classes — paired with comprehensive country metadata (`,c.jsx(n.code,{children:`geo.json`}),`).`]}),`
`,c.jsx(n.h2,{id:`connection-approaches`,children:`Connection Approaches`}),`
`,c.jsx(n.p,{children:`Depending on your UI requirements and performance constraints, flags can be connected using two primary methods:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Vector SVG Imports (`,c.jsx(n.code,{children:`@dxtmisha/media/flags`}),`)`]}),` — optimal for standalone displays, large banners, hero sections, and high-DPI crisp vector rendering.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`WebP Sprite with CSS Classes (`,c.jsx(n.code,{children:`@dxtmisha/media/style.css`}),`)`]}),` — optimal for country selectors, phone number pickers (`,c.jsx(n.code,{children:`D1InputPhone`}),`), and high-density tables where loading individual SVGs would cause excessive network requests or layout shifts.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`1-direct-vector-svg-imports`,children:`1. Direct Vector SVG Imports`}),`
`,c.jsxs(n.p,{children:[`You can import individual vector SVG strings directly from the `,c.jsx(n.code,{children:`@dxtmisha/media/flags`}),` subpath. Each flag is named after its ISO 3166-1 alpha-2 country code with an `,c.jsx(n.code,{children:`Svg`}),` suffix:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
  UsSvg,
  VnSvg,
  DeSvg,
  GbSvg,
  FrSvg,
  JpSvg
} from '@dxtmisha/media/flags'

// Use directly in your code
const vietnamFlag = VnSvg
`})}),`
`,c.jsx(n.p,{children:`In Vue 3 templates:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<template>
  <div class="country-badge">
    <span class="flag-icon" v-html="VnSvg" />
    <span class="country-name">Vietnam</span>
  </div>
</template>

<script setup lang="ts">
import { VnSvg } from '@dxtmisha/media/flags'
<\/script>
`})}),`
`,c.jsx(n.p,{children:`You can also import the default export object containing all 250+ flag SVGs:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import flags from '@dxtmisha/media/flags'

const svgMarkup = flags.UsSvg
`})}),`
`,c.jsxs(n.h2,{id:`2-high-performance-webp-sprite-stylecss`,children:[`2. High-Performance WebP Sprite (`,c.jsx(n.code,{children:`style.css`}),`)`]}),`
`,c.jsxs(n.p,{children:[`For international phone input fields, language switchers, and dropdowns with hundreds of country options, importing dozens of individual SVGs causes unnecessary DOM weight. `,c.jsx(n.code,{children:`@dxtmisha/media`}),` provides a pre-compiled, highly optimized WebP sprite with zero runtime JavaScript.`]}),`
`,c.jsx(n.h3,{id:`setup-and-import`,children:`Setup and Import`}),`
`,c.jsx(n.p,{children:`Import the compiled flag stylesheet once in your application entry point:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// In main.ts, App.vue, or component style
import '@dxtmisha/media/style.css'
`})}),`
`,c.jsx(n.h3,{id:`usage-with-css-classes`,children:`Usage with CSS Classes`}),`
`,c.jsxs(n.p,{children:[`Render any flag using the `,c.jsx(n.code,{children:`.ui-sys-flags`}),` base class combined with the country modifier `,c.jsx(n.code,{children:`.ui-sys-flags--<CODE>`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<!-- Vietnam Flag -->
<span class="ui-sys-flags ui-sys-flags--VN" />

<!-- United States Flag -->
<span class="ui-sys-flags ui-sys-flags--US" />

<!-- Germany Flag -->
<span class="ui-sys-flags ui-sys-flags--DE" />

<!-- Japan Flag -->
<span class="ui-sys-flags ui-sys-flags--JP" />
`})}),`
`,c.jsx(n.h3,{id:`sizing-and-customization`,children:`Sizing and Customization`}),`
`,c.jsx(n.p,{children:`The sprite dimensions can be scaled using CSS custom properties:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-css`,children:`.custom-flag {
  --sys-flags-width: 32px;
  --sys-flags-height: 24px;
}
`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<span class="ui-sys-flags ui-sys-flags--VN custom-flag" />
`})}),`
`,c.jsxs(n.h2,{id:`3-geographic-metadata-geojson`,children:[`3. Geographic Metadata (`,c.jsx(n.code,{children:`geo.json`}),`)`]}),`
`,c.jsxs(n.p,{children:[`The package exports the complete `,c.jsx(n.code,{children:`geo`}),` dataset containing country metadata, phone codes, phone input masks, and timezones:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { geo } from '@dxtmisha/media'

// Find country information
const vietnam = geo.find(item => item.country === 'VN')

console.log(vietnam?.country)   // 'VN'
console.log(vietnam?.phoneCode) // '84'
console.log(vietnam?.phoneMask) // ['+84-**-***-****', ...]
console.log(vietnam?.zone)      // 'Asia/Ho_Chi_Minh'
`})}),`
`,c.jsx(n.h3,{id:`building-a-dynamic-country-picker`,children:`Building a Dynamic Country Picker`}),`
`,c.jsxs(n.p,{children:[`Combining `,c.jsx(n.code,{children:`geo`}),` with the CSS sprite allows building lightweight country dropdowns:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<template>
  <div class="country-list">
    <div
      v-for="item in geo"
      :key="item.country"
      class="country-option"
      @click="selectCountry(item.country)"
    >
      <span :class="['ui-sys-flags', \`ui-sys-flags--\${item.country}\`]" />
      <span class="country-code">+{{ item.phoneCode }}</span>
      <span class="country-name">{{ item.country }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { geo } from '@dxtmisha/media'
import '@dxtmisha/media/style.css'

function selectCountry(code: string) {
  console.log('Selected:', code)
}
<\/script>
`})}),`
`,c.jsx(n.h2,{id:`4-integration-with-dxt-ui-components`,children:`4. Integration with DXT UI Components`}),`
`,c.jsxs(n.p,{children:[`The flag subsystem is natively integrated into `,c.jsx(n.code,{children:`@dxtmisha/d1`}),` components:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`D1InputPhone`})}),` — automatically renders the appropriate country flag sprite based on the detected phone dial code or selected country.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`D1MenuCountry`})}),` — displays country selectors with fast sprite rendering and keyboard navigation.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`popular-country-codes-reference`,children:`Popular Country Codes Reference`}),`
`,c.jsx(n.p,{children:`Common country codes and their corresponding export identifiers:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Vietnam (`,c.jsx(n.code,{children:`VN`}),`)`]}),` — `,c.jsx(n.code,{children:`VnSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--VN`}),`, dial code `,c.jsx(n.code,{children:`+84`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`United States (`,c.jsx(n.code,{children:`US`}),`)`]}),` — `,c.jsx(n.code,{children:`UsSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--US`}),`, dial code `,c.jsx(n.code,{children:`+1`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`United Kingdom (`,c.jsx(n.code,{children:`GB`}),`)`]}),` — `,c.jsx(n.code,{children:`GbSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--GB`}),`, dial code `,c.jsx(n.code,{children:`+44`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Germany (`,c.jsx(n.code,{children:`DE`}),`)`]}),` — `,c.jsx(n.code,{children:`DeSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--DE`}),`, dial code `,c.jsx(n.code,{children:`+49`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`France (`,c.jsx(n.code,{children:`FR`}),`)`]}),` — `,c.jsx(n.code,{children:`FrSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--FR`}),`, dial code `,c.jsx(n.code,{children:`+33`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Japan (`,c.jsx(n.code,{children:`JP`}),`)`]}),` — `,c.jsx(n.code,{children:`JpSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--JP`}),`, dial code `,c.jsx(n.code,{children:`+81`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`China (`,c.jsx(n.code,{children:`CN`}),`)`]}),` — `,c.jsx(n.code,{children:`CnSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--CN`}),`, dial code `,c.jsx(n.code,{children:`+86`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`South Korea (`,c.jsx(n.code,{children:`KR`}),`)`]}),` — `,c.jsx(n.code,{children:`KrSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--KR`}),`, dial code `,c.jsx(n.code,{children:`+82`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Australia (`,c.jsx(n.code,{children:`AU`}),`)`]}),` — `,c.jsx(n.code,{children:`AuSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--AU`}),`, dial code `,c.jsx(n.code,{children:`+61`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Canada (`,c.jsx(n.code,{children:`CA`}),`)`]}),` — `,c.jsx(n.code,{children:`CaSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--CA`}),`, dial code `,c.jsx(n.code,{children:`+1`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Brazil (`,c.jsx(n.code,{children:`BR`}),`)`]}),` — `,c.jsx(n.code,{children:`BrSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--BR`}),`, dial code `,c.jsx(n.code,{children:`+55`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`India (`,c.jsx(n.code,{children:`IN`}),`)`]}),` — `,c.jsx(n.code,{children:`InSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--IN`}),`, dial code `,c.jsx(n.code,{children:`+91`})]}),`
`,c.jsx(n.li,{children:`and all other 240+ ISO 3166-1 alpha-2 country codes.`}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};