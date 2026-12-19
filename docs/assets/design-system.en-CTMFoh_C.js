import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/1. Design System`}),`
`,c.jsx(n.h1,{id:`design-system-architecture-and-implementation-advantages`,children:`Design System Architecture and Implementation Advantages`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` package is the automation core and code generator of the `,c.jsx(n.strong,{children:`DXT UI`}),` design system. It implements a cutting-edge architectural paradigm that strictly decouples abstract behavioral logic from visual presentation, automating the creation, binding, typing, and documentation of all components across the library.`]}),`
`,c.jsx(n.p,{children:`The primary goal of the system is to provide developers with a fully automated pipeline that eliminates boilerplate, prevents human error, and ensures end-to-end consistency between design, styling, component logic, and TypeScript types.`}),`
`,c.jsx(n.h2,{id:`architectural-diagram`,children:`Architectural Diagram`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`​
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
`,c.jsx(n.h2,{id:`key-implementation-advantages`,children:`Key Implementation Advantages`}),`
`,c.jsx(n.h3,{id:`1-strict-decoupling-of-logic-and-visual-presentation-headless--design-system`,children:`1. Strict Decoupling of Logic and Visual Presentation (Headless + Design System)`}),`
`,c.jsxs(n.p,{children:[`Behavioral logic (keyboard handling, focus trapping, positioning math, ARIA accessibility, state synchronization) is fully encapsulated in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Effortless UI-Kit creation:`}),` Building an alternate theme (e.g., `,c.jsx(n.code,{children:`d2`}),` or a custom corporate brand system) requires zero rewrites of complex component logic — developers simply define new `,c.jsx(n.code,{children:`properties.json`}),` configurations and style files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Guaranteed reliability:`}),` Fixing a bug in the constructor logic instantly resolves the issue across all design systems utilizing that constructor.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`2-zero-boilerplate-and-10x-development-speed`,children:`2. Zero Boilerplate and 10x Development Speed`}),`
`,c.jsx(n.p,{children:`In traditional component design, adding a single new prop requires manual updates across 5–7 separate locations (types, Vue props, validators, template classes, SCSS selectors, documentation).`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`In DXT UI, developers add `,c.jsx(n.strong,{children:`one line`}),` to `,c.jsx(n.code,{children:`properties.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[`The `,c.jsx(n.code,{children:`dxt-ui`}),` command in seconds automatically updates `,c.jsx(n.code,{children:`props.ts`}),`, BEM class mappings in `,c.jsx(n.code,{children:`.vue`}),`, SCSS variables in `,c.jsx(n.code,{children:`styleToken.scss`}),`, and IDE autocomplete metadata.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`3-single-source-of-truth--100-type-safety`,children:`3. Single Source of Truth & 100% Type Safety`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`properties.json`}),` file serves as the definitive source of truth across the entire workspace:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`TypeScript`}),`: Strictly types all allowed prop values (`,c.jsx(n.code,{children:`size: 'sm' | 'md' | 'lg'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Runtime checks`}),`: Automatically generates runtime allowed-value arrays (`,c.jsx(n.code,{children:`propsValues`}),`) for instant validation using `,c.jsx(n.code,{children:`inArray`}),` helpers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`IDE Autocomplete`}),`: Automatically updates `,c.jsx(n.code,{children:`web-types.json`}),`, delivering rich IntelliSense in WebStorm and VS Code.`]}),`
`,c.jsx(n.li,{children:`Human error is physically eliminated: no typos in BEM modifier names, no type-to-CSS mismatches, no forgotten exports.`}),`
`]}),`
`,c.jsx(n.h3,{id:`4-instant-global-refactoring-across-the-entire-design-system`,children:`4. Instant Global Refactoring across the Entire Design System`}),`
`,c.jsx(n.p,{children:`Need to alter a BEM class prefix, adjust CSS variable resolution, or adapt to new browser standards across all 100+ components?`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Modify the generator logic once in `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),`.`]}),`
`,c.jsx(n.li,{children:`Running the build command re-scaffolds every component across the monorepo in mere seconds.`}),`
`]}),`
`,c.jsx(n.h3,{id:`5-declarative-palettes-and-theme-management-without-css-bloat`,children:`5. Declarative Palettes and Theme Management without CSS Bloat`}),`
`,c.jsx(n.p,{children:`The token parser handles complex styling patterns seamlessly:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`flag-theme`}),` & Palettes`]}),`: Dynamic dark/light theme switching and color palette shifts without CSS code duplication using palette-level CSS variables.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Decoupled Color & Opacity`}),`: Native support for tokens with independent opacity (`,c.jsx(n.code,{children:`backgroundOpacity`}),`, `,c.jsx(n.code,{children:`colorOpacity`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Smart BEM Modifiers (`,c.jsx(n.code,{children:`flag-subclass`}),`, `,c.jsx(n.code,{children:`flag-replace`}),`)`]}),`: Modifier classes are injected into the DOM only when corresponding flags are active.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`6-automated-subcomponent-injection-via-dependency-injection`,children:`6. Automated Subcomponent Injection via Dependency Injection`}),`
`,c.jsxs(n.p,{children:[`The generated `,c.jsx(n.code,{children:`.vue`}),` component automatically wires up and passes subcomponents (such as `,c.jsx(n.code,{children:`D1Icon`}),`, loaders `,c.jsx(n.code,{children:`D1Progress`}),`, press ripple effects `,c.jsx(n.code,{children:`D1Ripple`}),`) directly into the `,c.jsx(n.code,{children:`Design`}),` class. The component template remains clean and minimal:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<script setup lang="ts">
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
`,c.jsx(n.h3,{id:`7-ai-native-ecosystem-and-automated-documentation`,children:`7. AI-Native Ecosystem and Automated Documentation`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-types.md`}),` Generation`]}),`: Compiles tokenized, lightweight type references allowing LLMs to quickly grasp library APIs without scanning thousands of lines of raw source code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`AI Docs & Storybook MDX`}),`: Automatically enriches component documentation with prop definitions and interactive usage examples.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Figma API Synchronization`}),`: Directly pulls frames, design tokens, and styles from Figma files into the codebase.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-it-works-under-the-hood`,children:`How It Works Under the Hood`}),`
`,c.jsxs(n.h3,{id:`1-visual-contract-declaration-propertiesjson`,children:[`1. Visual Contract Declaration (`,c.jsx(n.code,{children:`properties.json`}),`)`]}),`
`,c.jsx(n.p,{children:`The visual capabilities of a component are declared in a clean JSON format:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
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
`,c.jsx(n.h3,{id:`2-automated-file-generation`,children:`2. Automated File Generation`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-ui`}),` utility compiles the JSON configuration into synchronized assets:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`props.ts`})}),`: Merges base constructor props and visual tokens with default values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`styleToken.scss`})}),`: Emits SCSS mixins and CSS variables for each token state.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`D1[Component].vue`})}),`: Configures reactive BEM class mappings (`,c.jsx(n.code,{children:`classesToken`}),`) and initiates the `,c.jsx(n.code,{children:`Design`}),` instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`index.ts`})}),`: Packages and exports the component alongside all associated types.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`main-ecosystem-cli-commands`,children:`Main Ecosystem CLI Commands`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`dxt-ui [--name NAME]`})}),` — Primary UI builder orchestrator. Scans `,c.jsx(n.code,{children:`properties.json`}),`, builds templates, BEM maps, typed props, and binds them to Constructor classes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`dxt-constructor`})}),` — Rebuilds global classes and interfaces for the logic constructor, keeping component types in sync.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`dxt-library`})}),` — Scans workspace directory structures and automatically generates entry export files across all monorepo packages.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`dxt-screenshot`})}),` — Automated visual regression testing suite powered by Puppeteer.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`dxt-types-save`})}),` — Generates AI-optimized `,c.jsx(n.code,{children:`ai-types.md`}),` references for LLM toolchains and coding assistants.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};