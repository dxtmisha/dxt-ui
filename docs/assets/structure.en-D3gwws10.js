import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/properties/2. Structure`}),`
`,c.jsx(t.h1,{id:`structure`,children:`Structure`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`properties.json`}),` configuration acts completely as a tree structure. Object keys on every depth boundary act as explicit names (selectors), and bottom leaf-nodes act as actual style setups (known as `,c.jsx(t.code,{children:`PropertyItem`}),`). Any standard CSS property explicitly defined as a key naturally generates valid CSS mapping formatting.`]}),`
`,c.jsxs(t.p,{children:[`The following structure demonstrates the definition of base styles, state modifiers (`,c.jsx(t.code,{children:`hover`}),`, `,c.jsx(t.code,{children:`disabled`}),`), and stylistic variations that compile into Vue Props.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "padding": "var(--sys-height) * {sys.spacing.adaptive.md}",
  
  "hover": {
    "gradient-opacity": "{sys.opacity.hover}"
  },

  "disabled": {
    "color": "{sys.palette.onSurface}",
    "color-opacity": "{sys.opacity.surface.disabled}"
  },

  "~primary": {
    "color": "{sys.palette.onPrimary}",
    "palette-background": "{sys.palette.primary}",
    "active": {
      "box-shadow": "{sys.shadow.lg}"
    },
    "_category": "style",
    "_default": true
  },

  "~size": {
    "sm": {
      "height": "{ref.spacing.10}"
    },
    "md": {
      "height": "{ref.spacing.12}"
    },
    "_default": "md"
  }
}
`})}),`
`,c.jsx(t.p,{children:`The properties generator processes the JSON schema via the following compilation rules:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Physical style keys (e.g., `,c.jsx(t.code,{children:`padding`}),`) are inherently generated inside the `,c.jsx(t.code,{children:`.component`}),` CSS layout block.`]}),`
`,c.jsxs(t.li,{children:[`System token linkages wrapped in `,c.jsx(t.code,{children:`{...}`}),` are correctly resolved into their designated design system CSS variables.`]}),`
`,c.jsxs(t.li,{children:[`Property variations mapped with the `,c.jsx(t.code,{children:`~`}),` prefix are concurrently compiled into structural CSS modifiers (e.g., `,c.jsx(t.code,{children:`--primary`}),`) and exported into the component's TypeScript interface.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Generated SCSS compilation:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.component {
  padding: calc(var(--sys-height) * var(--sys-spacing-adaptive-md));

  /* Pseudo-classes states */
  &:hover {
    --component-gradient-opacity: var(--sys-opacity-hover);
  }
  &:disabled {
    color: var(--sys-palette-onSurface);
    --component-color-opacity: var(--sys-opacity-surface-disabled);
  }

  /* Modification category "style": --primary */
  &--primary {
    color: var(--sys-palette-onPrimary);
    background-color: var(--sys-palette-primary);
    
    &:active {
      box-shadow: var(--sys-shadow-lg);
    }
  }

  /* Modifiers groups "size" */
  &--size-sm { height: var(--ref-spacing-10); }
  &--size-md { height: var(--ref-spacing-12); }
}
`})}),`
`,c.jsxs(t.p,{children:[`Generated Vue Props interface (`,c.jsx(t.code,{children:`props.ts`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`type PropsToken = {
  // :type [!] System label / Системная метка
  primary?: boolean
  size?: 'sm' | 'md'
  // :type [!] System label / Системная метка
}

export const defaults: object = {
  // :default [!] System label / Системная метка
  primary: true,
  size: 'md'
  // :default [!] System label / Системная метка
}
`})}),`
`,c.jsx(t.p,{children:`Generated Vue class binding logic:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'component': true,
    'component--primary': props.primary,
    [\`component--size--\${props.size}\`]: inArray(propsValues.size, props.size)
    // :classes-values [!] System label / Системная метка
  }
}))
`})}),`
`,c.jsx(t.h2,{id:`key-hierarchy`,children:`Key Hierarchy`}),`
`,c.jsx(t.p,{children:`Normally the depth pattern follows:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Root Domain node — `,c.jsx(t.code,{children:`[Design / Global scope Name]`}),` (e.g. `,c.jsx(t.code,{children:`ui`}),`, `,c.jsx(t.code,{children:`d1`}),`)`]}),`
`,c.jsxs(t.li,{children:[`Element node — `,c.jsx(t.code,{children:`[Component Name]`}),` (e.g. `,c.jsx(t.code,{children:`component`}),`)`]}),`
`,c.jsxs(t.li,{children:[`Logic node — `,c.jsx(t.code,{children:`[Styles, sub-components, properties attributes]`}),` (e.g. `,c.jsx(t.code,{children:`background`}),`, `,c.jsx(t.code,{children:`size`}),`, `,c.jsx(t.code,{children:`hover`}),`, `,c.jsx(t.code,{children:`--padding`}),`)`]}),`
`]}),`
`,c.jsx(t.h2,{id:`inter-links-mapping`,children:`Inter-Links Mapping`}),`
`,c.jsxs(t.p,{children:[`Values wrapped in curly braces (e.g., `,c.jsx(t.code,{children:`"{sys.palette.primary}"`}),` or `,c.jsx(t.code,{children:`"{ref.spacing.10}"`}),`) allow you to dynamically reference design system tokens. During compilation, they are substituted with their actual CSS variables or mapped absolute values automatically.`]}),`
`,c.jsx(t.h2,{id:`service-flags`,children:`Service flags`}),`
`,c.jsxs(t.p,{children:[`All configuration keys managing the generator processes start with a bottom underscore `,c.jsx(t.code,{children:`_`}),`.`]}),`
`,c.jsx(t.h3,{id:`fundamental-identifiers`,children:`Fundamental Identifiers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_type: string`}),` — Maps the output generator rendering component rule (`,c.jsx(t.code,{children:`var`}),`, `,c.jsx(t.code,{children:`state`}),`, `,c.jsx(t.code,{children:`subclass`}),`, `,c.jsx(t.code,{children:`media`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_category: string`}),` — Provides metadata classification tagging for sortings explicitly.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`behaviors-modifications`,children:`Behaviors modifications`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_var: boolean`}),` — Signals generator building mapping local CSS variable format explicitly for node (`,c.jsx(t.code,{children:`--name: value`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_state: boolean`}),` — Tags current processing node matching internal `,c.jsx(t.code,{children:`state`}),` processing rendering setup layout block configuration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_subclass: boolean`}),` — Sets local component identifying subclass nested properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_prop: boolean`}),` — Includes the node processing result towards `,c.jsx(t.code,{children:`props.ts`}),` generation exporting value via Vue/React.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_theme: string`}),` — Anchors processing layout styles to specified color theme processing dynamically.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`parsing-and-parameters`,children:`Parsing and parameters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_rename: string`}),` — Overrides output strings variable representation. (Key `,c.jsx(t.code,{children:`backgroundItem`}),` with `,c.jsx(t.code,{children:`_rename: "bg"`}),` outputs `,c.jsx(t.code,{children:`.component__bg`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_replace: string`}),` — Allows replacing the pattern via internal RegEx match configurations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_fullName: string`}),` — Ignores standard tree names scoping mapping explicit structure strings exactly.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_fullValue: string`}),` — Outputs precise variable processing strings avoiding numbers/px suffix parsing parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_default: any`}),` — Outputs parameter configurations applying exact properties as fallback mechanism natively values outputs logic setups.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`structure-architecture-configs`,children:`Structure Architecture Configs`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_important: boolean`}),` — Extends parameter applying matching output rendering value logic via `,c.jsx(t.code,{children:`!important`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_modification: boolean`}),` — Modifies structure explicitly rendering variations handling element structures specifically.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_drag: string`}),` — Points pipeline pulling sub-tree data replacing into different configurations path branches automatically logic processing setups configurations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_dragSetting: boolean`}),` — Pushes internal nested processing setups propagating settings internally towards leaf nodes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_settingClone: boolean`}),` — Clones the current configuration settings propagating them into nested levels.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_style: boolean`}),` — Outputs local structural CSS layouts variables explicitly inline styles layouts structures parameters correctly.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_remove: boolean`}),` — Filters out current processing element structure completely erasing node output mapping rendering format.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};