import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/4. Component Creation`}),`
`,c.jsx(t.h1,{id:`component-creation-and-development`,children:`Component Creation and Development`}),`
`,c.jsxs(t.p,{children:[`In the `,c.jsx(t.strong,{children:`DXT UI`}),` design system, the process of creating new components is fully automated using the `,c.jsx(t.code,{children:`dxt-component`}),` CLI tool. Developers no longer need to manually construct folder trees, configure boilerplate files, manage barrel exports, or configure Storybook setups.`]}),`
`,c.jsx(t.p,{children:`The tool handles the routine and scaffolds a standard architecture for every new component in a fraction of a second.`}),`
`,c.jsx(t.h2,{id:`key-advantages`,children:`Key Advantages`}),`
`,c.jsx(t.h3,{id:`1-standard-architecture-with-zero-boilerplate`,children:`1. Standard Architecture with Zero Boilerplate`}),`
`,c.jsxs(t.p,{children:[`Instead of manually writing files with complex imports and bindings, the developer only needs to create a single empty directory. `,c.jsx(t.code,{children:`dxt-component`}),` automatically generates the entire standard file set, eliminating typos in BEM classes, paths, and interface names.`]}),`
`,c.jsxs(t.h3,{id:`2-strict-typing-via-definesetupfncomponent`,children:[`2. Strict Typing via `,c.jsx(t.code,{children:`DefineSetupFnComponent`})]}),`
`,c.jsxs(t.p,{children:[`The generated `,c.jsx(t.code,{children:`index.ts`}),` entry point uses Vue 3 utility types to provide comprehensive IDE IntelliSense and strict validation of props, slots, and emits in project templates.`]}),`
`,c.jsx(t.h3,{id:`3-native-integration-with-storybook-and-ai`,children:`3. Native Integration with Storybook and AI`}),`
`,c.jsxs(t.p,{children:[`Every newly generated component is immediately runnable in Storybook and includes dedicated `,c.jsx(t.code,{children:`prompt.md`}),` instructions for AI-assisted workflows.`]}),`
`,c.jsx(t.h2,{id:`step-by-step-guide-what-to-do`,children:`Step-by-Step Guide (What to Do)`}),`
`,c.jsx(t.h3,{id:`step-1-create-an-empty-component-folder`,children:`Step 1. Create an Empty Component Folder`}),`
`,c.jsxs(t.p,{children:[`Inside `,c.jsx(t.code,{children:`src/components/`}),`, create a new empty directory named after your component in PascalCase (e.g., `,c.jsx(t.code,{children:`Badge`}),` or `,c.jsx(t.code,{children:`UserAvatar`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`mkdir src/components/Badge
`})}),`
`,c.jsx(t.h3,{id:`step-2-run-the-scaffolding-command`,children:`Step 2. Run the Scaffolding Command`}),`
`,c.jsxs(t.p,{children:[`Execute `,c.jsx(t.code,{children:`dxt-component`}),` in your terminal:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-component
`})}),`
`,c.jsx(t.p,{children:`The generator automatically discovers the empty folder and generates all necessary files:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`Component create: Badge
path: Badge
end
`})}),`
`,c.jsx(t.h3,{id:`step-3-inspect-the-generated-structure`,children:`Step 3. Inspect the Generated Structure`}),`
`,c.jsx(t.p,{children:`Inside the component folder, 8 standard files are created:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`src/components/Badge/
├── Badge.vue                  # Vue 3 SFC component (<script setup>, types, styles)
├── index.ts                   # Entry point with DefineSetupFnComponent typing
├── types.ts                   # Interfaces for Props, Emits, Slots, and Defaults
├── materials/
│   └── prompt.md              # AI prompt for materials and implementation
├── subcomponents/
│   └── .gitignore             # Isolation for internal subcomponents
└── wiki/
    ├── Badge.mdx              # Storybook MDX documentation
    ├── Badge.stories.ts       # Interactive Storybook Vue 3 stories
    └── prompt.md              # AI prompt for Wiki documentation
`})}),`
`,c.jsx(t.h3,{id:`step-4-define-component-props-and-types`,children:`Step 4. Define Component Props and Types`}),`
`,c.jsxs(t.p,{children:[`Open `,c.jsx(t.code,{children:`types.ts`}),` and define your component's input properties (`,c.jsx(t.code,{children:`Props`}),`), events (`,c.jsx(t.code,{children:`Emits`}),`), and slots (`,c.jsx(t.code,{children:`Slots`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`export type BadgeEmits = {
  click: [event: MouseEvent]
}

export interface BadgeSlots {
  default? (props: any): any
  icon? (props: any): any
}

export interface BadgeProps {
  label?: string
  color?: string
  outline?: boolean
}

export const BadgeDefaults: BadgeProps = {
  color: 'primary',
  outline: false
}
`})}),`
`,c.jsx(t.h3,{id:`step-5-implement-template-and-styles`,children:`Step 5. Implement Template and Styles`}),`
`,c.jsxs(t.p,{children:[`Open `,c.jsx(t.code,{children:`Badge.vue`}),` and add your component logic and SCSS styles:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<script setup lang="ts">
import {
  BadgeDefaults,
  type BadgeEmits,
  type BadgeProps,
  type BadgeSlots
} from './types'

defineOptions({
  name: 'Badge'
})

withDefaults(defineProps<BadgeProps>(), BadgeDefaults)
defineEmits<BadgeEmits>()
defineSlots<BadgeSlots>()
<\/script>

<template>
  <div class="badge">
    <slot name="icon" />
    <slot>{{ label }}</slot>
  </div>
</template>

<style lang="scss">
.badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
</style>
`})}),`
`,c.jsx(t.h3,{id:`step-6-configure-storybook-documentation-and-previews`,children:`Step 6. Configure Storybook Documentation and Previews`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`To generate stories and documentation, drag and drop `,c.jsx(t.code,{children:`wiki/prompt.md`}),` into the AI chat and ask to execute the task (if the send button in the chat window is active right away, you do not need to write anything).`]}),`
`,c.jsxs(t.li,{children:[`In `,c.jsx(t.code,{children:`wiki/Badge.stories.ts`}),`, configure interactive usage scenarios for the component.`]}),`
`,c.jsxs(t.li,{children:[`In `,c.jsx(t.code,{children:`wiki/Badge.mdx`}),`, add textual descriptions, property tables, and interactive demos.`]}),`
`,c.jsxs(t.li,{children:[`Run Storybook (`,c.jsx(t.code,{children:`npm run storybook`}),`) to review your component live.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`working-with-the-materials-directory-design-materials`,children:`Working with the materials Directory (Design Materials)`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`materials/`}),` directory is an isolated component workspace for collecting raw design assets, specifications, and development context:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`prompt.md`}),` file`]}),`: System instruction file for AI agents, automatically linked to design system standards (`,c.jsx(t.code,{children:`componentMaterials.md`}),`). The developer specifies Figma links, state descriptions, prop specs, and behavior rules here — everything the AI needs to know.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Design assets and screenshots`}),`: Place Figma screenshots, SVG vectors, layouts, and component state diagrams here.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`AI-assisted development`}),`: Drag and drop `,c.jsx(t.code,{children:`materials/prompt.md`}),` into the AI chat and ask to execute the task (if the send button in the chat window is active right away, you do not need to write anything). The AI will generate component code according to your specifications.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Preserve design context`}),`: The folder remains in the repository as a persistent single source of truth for design decisions, enabling any future developer to quickly understand the original component intent.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`working-with-the-wiki-directory-documentation-and-storybook`,children:`Working with the wiki Directory (Documentation and Storybook)`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`wiki/`}),` directory is a dedicated component space for interactive Storybook stories and technical documentation:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`[ComponentName].mdx`}),` file`]}),`: Main MDX documentation article utilizing `,c.jsx(t.code,{children:`<StorybookMain />`}),` from `,c.jsx(t.code,{children:`@dxtmisha/wiki/storybook`}),`, complete with property descriptions and interactive demos.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`[ComponentName].stories.ts`}),` file`]}),`: Executable Storybook Vue 3 stories showcasing various states, props, and component use cases.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`prompt.md`}),` file`]}),`: System instruction file for AI assistants, automatically linked to documentation standards (`,c.jsx(t.code,{children:`componentWiki.md`}),`). The developer can add any specific usage notes, edge cases, or documentation requirements here.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`AI-assisted generation`}),`: Drag and drop `,c.jsx(t.code,{children:`wiki/prompt.md`}),` into the AI chat and ask to execute the task (if the send button in the chat window is active right away, you do not need to write anything). The AI will analyze the component code and types to generate ready-to-use stories and documentation.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`advantages-over-manual-creation`,children:`Advantages Over Manual Creation`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Instant Speed`}),`: Generates all 8 files in under 1 second compared to 5–10 minutes of manual setup.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Complete Architecture`}),`: Scaffolds all necessary files automatically, including Storybook stories, strict types, and AI instructions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`100% Code Precision`}),`: Eliminates typos in BEM classes, relative import paths, and interface names.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ready Out of the Box`}),`: The component can be previewed in Storybook immediately after creation.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};