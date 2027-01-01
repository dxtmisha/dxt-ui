import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/1. Design System`}),`
`,c.jsx(t.h1,{id:`design-system-architecture-and-implementation-advantages`,children:`Design System Architecture and Implementation Advantages`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` package is the automation core and code generator of the `,c.jsx(t.strong,{children:`DXT UI`}),` design system. It implements a cutting-edge architectural paradigm that strictly decouples abstract behavioral logic from visual presentation, automating the creation, binding, typing, and documentation of all components across the library.`]}),`
`,c.jsx(t.p,{children:`The primary goal of the system is to provide developers with a fully automated pipeline that eliminates boilerplate, prevents human error, and ensures end-to-end consistency between design, styling, component logic, and TypeScript types.`}),`
`,c.jsx(t.h2,{id:`architectural-diagram`,children:`Architectural Diagram`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`​
 ┌──────────────────────────────────────────────┐
 │ @dxtmisha/constructor (Headless Core)        │
 │ • Logic, WAI-ARIA A11y, state, focus         │
 └──────────────────────┬───────────────────────┘
                        │
                        │ + properties.json (Design tokens)
                        ▼
 ┌──────────────────────────────────────────────┐
 │ @dxtmisha/scripts (CLI: dxt-ui)              │
 │ • Token parsing & automated compilation      │
 └──────────────────────┬───────────────────────┘
                        │
      ┌─────────────────┼─────────────────┐
      ▼                 ▼                 ▼
 ┌──────────┐     ┌───────────┐     ┌───────────┐
 │ props.ts │     │styleToken │     │  D1*.vue  │
 │ TS Types │     │CSS Tokens │     │ BEM Maps  │
 └────┬─────┘     └─────┬─────┘     └─────┬─────┘
      │                 │                 │
      └─────────────────┼─────────────────┘
                        ▼
 ┌──────────────────────────────────────────────┐
 │ Production UI Component                      │
 │ • 100% Type-Safe & Autocomplete              │
 │ • Flawless WAI-ARIA A11y & Zero-Boilerplate  │
 └──────────────────────────────────────────────┘
`})}),`
`,c.jsx(t.h2,{id:`key-implementation-advantages`,children:`Key Implementation Advantages`}),`
`,c.jsx(t.h3,{id:`1-strict-decoupling-of-logic-and-visual-presentation-headless--design-system`,children:`1. Strict Decoupling of Logic and Visual Presentation (Headless + Design System)`}),`
`,c.jsxs(t.p,{children:[`Behavioral logic (keyboard handling, focus trapping, positioning math, ARIA accessibility, state synchronization) is fully encapsulated in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Effortless UI-Kit creation:`}),` Building an alternate theme (e.g., `,c.jsx(t.code,{children:`d2`}),` or a custom corporate brand system) requires zero rewrites of complex component logic — developers simply define new `,c.jsx(t.code,{children:`properties.json`}),` configurations and style files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Guaranteed reliability:`}),` Fixing a bug in the constructor logic instantly resolves the issue across all design systems utilizing that constructor.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`2-zero-boilerplate-and-10x-development-speed`,children:`2. Zero Boilerplate and 10x Development Speed`}),`
`,c.jsx(t.p,{children:`In traditional component design, adding a single new prop requires manual updates across 5–7 separate locations (types, Vue props, validators, template classes, SCSS selectors, documentation).`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`In DXT UI, developers add `,c.jsx(t.strong,{children:`one line`}),` to `,c.jsx(t.code,{children:`properties.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[`The `,c.jsx(t.code,{children:`dxt-ui`}),` command in seconds automatically updates `,c.jsx(t.code,{children:`props.ts`}),`, BEM class mappings in `,c.jsx(t.code,{children:`.vue`}),`, SCSS variables in `,c.jsx(t.code,{children:`styleToken.scss`}),`, and IDE autocomplete metadata.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`3-single-source-of-truth--100-type-safety`,children:`3. Single Source of Truth & 100% Type Safety`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`properties.json`}),` file serves as the definitive source of truth across the entire workspace:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`TypeScript`}),`: Strictly types all allowed prop values (`,c.jsx(t.code,{children:`size: 'sm' | 'md' | 'lg'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Runtime checks`}),`: Automatically generates runtime allowed-value arrays (`,c.jsx(t.code,{children:`propsValues`}),`) for instant validation using `,c.jsx(t.code,{children:`inArray`}),` helpers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`IDE Autocomplete`}),`: Automatically updates `,c.jsx(t.code,{children:`web-types.json`}),`, delivering rich IntelliSense in WebStorm and VS Code.`]}),`
`,c.jsx(t.li,{children:`Human error is physically eliminated: no typos in BEM modifier names, no type-to-CSS mismatches, no forgotten exports.`}),`
`]}),`
`,c.jsx(t.h3,{id:`4-instant-global-refactoring-across-the-entire-design-system`,children:`4. Instant Global Refactoring across the Entire Design System`}),`
`,c.jsx(t.p,{children:`Need to alter a BEM class prefix, adjust CSS variable resolution, or adapt to new browser standards across all 100+ components?`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Modify the generator logic once in `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),`.`]}),`
`,c.jsx(t.li,{children:`Running the build command re-scaffolds every component across the monorepo in mere seconds.`}),`
`]}),`
`,c.jsx(t.h3,{id:`5-declarative-palettes-and-theme-management-without-css-bloat`,children:`5. Declarative Palettes and Theme Management without CSS Bloat`}),`
`,c.jsx(t.p,{children:`The token parser handles complex styling patterns seamlessly:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`flag-theme`}),` & Palettes`]}),`: Dynamic dark/light theme switching and color palette shifts without CSS code duplication using palette-level CSS variables.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Decoupled Color & Opacity`}),`: Native support for tokens with independent opacity (`,c.jsx(t.code,{children:`backgroundOpacity`}),`, `,c.jsx(t.code,{children:`colorOpacity`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Smart BEM Modifiers (`,c.jsx(t.code,{children:`flag-subclass`}),`, `,c.jsx(t.code,{children:`flag-replace`}),`)`]}),`: Modifier classes are injected into the DOM only when corresponding flags are active.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`6-automated-subcomponent-injection-via-dependency-injection`,children:`6. Automated Subcomponent Injection via Dependency Injection`}),`
`,c.jsxs(t.p,{children:[`The generated `,c.jsx(t.code,{children:`.vue`}),` component automatically wires up and passes subcomponents (such as `,c.jsx(t.code,{children:`D1Icon`}),`, loaders `,c.jsx(t.code,{children:`D1Progress`}),`, press ripple effects `,c.jsx(t.code,{children:`D1Ripple`}),`) directly into the `,c.jsx(t.code,{children:`Design`}),` class. The component template remains clean and minimal:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<script setup lang="ts">
// Automatically generated binding
const design = new ButtonDesign('d1.button', props, {
  emits,
  classes: classesToken,
  styles: stylesToken,
  components: { icon: D1Icon, progress: D1Progress, ripple: D1Ripple }
})
const render = design.render()
defineRender(render)
<\/script>
`})}),`
`,c.jsx(t.h3,{id:`7-ai-native-ecosystem-and-automated-documentation`,children:`7. AI-Native Ecosystem and Automated Documentation`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ai-types.md`}),` Generation`]}),`: Compiles tokenized, lightweight type references allowing LLMs to quickly grasp library APIs without scanning thousands of lines of raw source code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`AI Docs & Storybook MDX`}),`: Automatically enriches component documentation with prop definitions and interactive usage examples.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Figma API Synchronization`}),`: Directly pulls frames, design tokens, and styles from Figma files into the codebase.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-it-works-under-the-hood`,children:`How It Works Under the Hood`}),`
`,c.jsxs(t.h3,{id:`1-visual-contract-declaration-propertiesjson`,children:[`1. Visual Contract Declaration (`,c.jsx(t.code,{children:`properties.json`}),`)`]}),`
`,c.jsx(t.p,{children:`The visual capabilities of a component are declared in a clean JSON format:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "size": {
    "type": "type-var",
    "value": ["sm", "md", "lg"],
    "default": "md"
  },
  "palette": {
    "type": "flag-theme",
    "value": ["primary", "secondary", "tertiary", "error"]
  },
  "outline": {
    "type": "flag-subclass"
  }
}
`})}),`
`,c.jsx(t.h3,{id:`2-automated-file-generation`,children:`2. Automated File Generation`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-ui`}),` utility compiles the JSON configuration into synchronized assets:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`props.ts`})}),`: Merges base constructor props and visual tokens with default values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`styleToken.scss`})}),`: Emits SCSS mixins and CSS variables for each token state.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`D1[Component].vue`})}),`: Configures reactive BEM class mappings (`,c.jsx(t.code,{children:`classesToken`}),`) and initiates the `,c.jsx(t.code,{children:`Design`}),` instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`index.ts`})}),`: Packages and exports the component alongside all associated types.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`main-ecosystem-cli-commands`,children:`Main Ecosystem CLI Commands`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`dxt-ui [--name NAME]`})}),` — Primary UI builder orchestrator. Scans `,c.jsx(t.code,{children:`properties.json`}),`, builds templates, BEM maps, typed props, and binds them to Constructor classes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`dxt-constructor`})}),` — Rebuilds global classes and interfaces for the logic constructor, keeping component types in sync.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`dxt-library`})}),` — Scans workspace directory structures and automatically generates entry export files across all monorepo packages.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`dxt-screenshot`})}),` — Automated visual regression testing suite powered by Puppeteer.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`dxt-types-save`})}),` — Generates AI-optimized `,c.jsx(t.code,{children:`ai-types.md`}),` references for LLM toolchains and coding assistants.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};