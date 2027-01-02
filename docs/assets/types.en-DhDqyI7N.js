import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/properties/3. Types`}),`
`,c.jsx(t.h1,{id:`types-_type`,children:`Types (_type)`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`_type`}),` meta-parameter defines the architectural classification of a configuration node. It dictates the structural pipeline by instructing the assembly engine on how to process the current node (e.g., as a CSS variable, media query, pseudo-element, or BEM modifier). Declaring the correct type is critical for the accurate generation of SCSS mixins and TypeScript interfaces.`]}),`
`,c.jsx(t.h2,{id:`default-behavior-and-auto-detection`,children:`Default Behavior and Auto-detection`}),`
`,c.jsxs(t.p,{children:[`If `,c.jsx(t.code,{children:`_type`}),` is omitted, the interpreter invokes an automatic inference module (`,c.jsx(t.code,{children:`Automatcher`}),`):`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Key Recognition:`}),` The engine scans the property name for registered symbolic aliases or prefix patterns formatted as `,c.jsx(t.code,{children:`[type]|[property_name]`}),`. Upon detection, the extracted type is dynamically assigned to the node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Pass-through (Bypass):`}),` Nodes lacking system prefixes retain an `,c.jsx(t.code,{children:`undefined`}),` state for `,c.jsx(t.code,{children:`_type`}),`. These nodes bypass structural TS converters and pass directly into the global SCSS map generation phase, where they are rendered universally as standard CSS physical key-value properties.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`supported-types-propertytype`,children:`Supported Types (PropertyType)`}),`
`,c.jsxs(t.p,{children:[`The system supports a comprehensive set of structural specificators (`,c.jsx(t.code,{children:`_type`}),`) resolving any compilation requirement:`]}),`
`,c.jsx(t.h3,{id:`base-properties--variables`,children:`Base Properties & Variables`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`property`}),` — Defines a standard physical CSS style property.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`var`}),` — Declares the node specifically to generate as a custom CSS variable (custom property).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`architectural-nodes`,children:`Architectural Nodes`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`design`}),` — The system name of the root design structure.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component`}),` — Base designation of the UI component governing SCSS map hierarchies.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`class`}),` — Binds an explicit, custom CSS class name to the active structural node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`theme`}),` — Specifies the branch properties are overrides utilized for generating themed classes.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`elements--modifiers-bem`,children:`Elements & Modifiers (BEM)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subclass`}),` — Identifies a BEM element (subclass) structurally nested within the core block.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`state`}),` — Defines variations or additional states of the element (e.g., BEM modifiers).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`virtual`}),` — Defines a virtual pseudo-element mapping (`,c.jsx(t.code,{children:`::before`}),`, `,c.jsx(t.code,{children:`::after`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selector`}),` — Defines sub-properties and pseudo-classes of the element (e.g., `,c.jsx(t.code,{children:`:hover`}),`, `,c.jsx(t.code,{children:`:focus`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`adaptability-responsive--container`,children:`Adaptability (Responsive & Container)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`media`}),` / `,c.jsx(t.code,{children:`media-max`}),` — Structures properties mapped directly into viewport `,c.jsx(t.code,{children:`@media`}),` queries (scaling via min-width / max-width).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`media-group`}),` / `,c.jsx(t.code,{children:`media-max-group`}),` — Wraps extensive property lists actively into isolated media group clusters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`container`}),`, `,c.jsx(t.code,{children:`container-max`}),`... — Equivalents to media rules but specifically tracking native `,c.jsx(t.code,{children:`@container`}),` contextual queries.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`animations`,children:`Animations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`animate`}),` — Designates a block compiling native CSS animation attributes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`animate-frame`}),` — Represents a localized percentage structural frame bound inside `,c.jsx(t.code,{children:`@keyframes`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`logic--scoped-merging`,children:`Logic & Scoped Merging`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`link`}),` — Defines an active dynamic link parsing and inheriting native property trees from another structural segment.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`link-class`}),` — Acts as a structural link pointing towards an element specifically to resolve and copy its class mapping.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file`}),` — References an external physical configuration `,c.jsx(t.code,{children:`.json`}),` file for deep merging logic.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mixin`}),` — Designated purely as an accessory utility mixin block; explicitly pruned from finalizing CSS outputs natively.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`scss-integration--exclusions`,children:`SCSS Integration & Exclusions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`scss`}),` — Evaluates the node actively targeting native SCSS scope parameters / nested builds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`root`}),` — Declares the node globally, forcing structure layout surfacing natively via SCSS `,c.jsx(t.code,{children:`@at-root`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`none`}),` — Mutes the node entirely, aggressively dropping it from any output stream generation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`other`}),` — Natively functions identically to `,c.jsx(t.code,{children:`none`}),`; an internalized fallback flag for undefined states.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`simplified-syntax-aliases`,children:`Simplified Syntax (Aliases)`}),`
`,c.jsxs(t.p,{children:[`To prevent deep nesting hierarchies and redundant `,c.jsx(t.code,{children:`{"_type": "..."}`}),` bindings for every node, the system natively implements shorthand prefix aliasing built directly into the key nomenclature. The compiler automatically identifies the prefix and assigns the corresponding structural `,c.jsx(t.code,{children:`_type`}),`.`]}),`
`,c.jsx(t.h3,{id:`1-dedicated-symbol-prefixes-symbols`,children:`1. Dedicated Symbol Prefixes (SYMBOLS)`}),`
`,c.jsx(t.p,{children:`Frequently invoked architectural node types are securely bound to rapid symbol aliases. Prepending these characters dictates the node configuration:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$`}),` `,c.jsxs(t.em,{children:[`(maps to `,c.jsx(t.code,{children:`var`}),`)`]}),` — System variable declaration (Example: `,c.jsx(t.code,{children:`"$border"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`#`}),` `,c.jsxs(t.em,{children:[`(maps to `,c.jsx(t.code,{children:`subclass`}),`)`]}),` — Nested BEM element block (Example: `,c.jsx(t.code,{children:`"#icon"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`~`}),` `,c.jsxs(t.em,{children:[`(maps to `,c.jsx(t.code,{children:`state`}),`)`]}),` — Element variations and additional states (Example: `,c.jsx(t.code,{children:`"~primary"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`:`}),` `,c.jsxs(t.em,{children:[`(maps to `,c.jsx(t.code,{children:`selector`}),`)`]}),` — Element sub-properties and pseudo-classes (Example: `,c.jsx(t.code,{children:`":hover"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`::`}),` `,c.jsxs(t.em,{children:[`(maps to `,c.jsx(t.code,{children:`virtual`}),`)`]}),` — Virtual pseudo-element targeting (Example: `,c.jsx(t.code,{children:`"::after"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@`}),` `,c.jsxs(t.em,{children:[`(maps to `,c.jsx(t.code,{children:`link`}),`)`]}),` — Scoped architectural tree linking.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@@`}),` `,c.jsxs(t.em,{children:[`(maps to `,c.jsx(t.code,{children:`link-class`}),`)`]}),` — Explicit class-oriented structural referencing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`&`}),` `,c.jsxs(t.em,{children:[`(maps to `,c.jsx(t.code,{children:`scss`}),`)`]}),` — Contextual native SCSS selection.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`&&`}),` `,c.jsxs(t.em,{children:[`(maps to `,c.jsx(t.code,{children:`root`}),`)`]}),` — Globals lifting via native `,c.jsx(t.code,{children:`@at-root`}),` SCSS scope breaking.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--`}),` `,c.jsxs(t.em,{children:[`(maps to `,c.jsx(t.code,{children:`none`}),`)`]}),` — Pruned ignore forcing node exclusion from all system-generated outputs.`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`2-universal-pipe-syntax-`,children:[`2. Universal Pipe Syntax (`,c.jsx(t.code,{children:`|`}),`)`]}),`
`,c.jsxs(t.p,{children:[`For dynamic structure types lacking hardcoded symbolic shortcuts (e.g., `,c.jsx(t.code,{children:`media`}),` or `,c.jsx(t.code,{children:`container-group`}),`), the compiler parses a delimited string syntax: `,c.jsx(t.code,{children:`[type]|[property_name]`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Lexical sequences preceding the `,c.jsx(t.code,{children:`|`}),` delimiter are actively mapped via string parsing as the strict systemic `,c.jsx(t.code,{children:`_type`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Example:`}),` The string format `,c.jsx(t.code,{children:`"media-group|adaptive-block"`}),` explicitly executes mapping assigning the type natively as `,c.jsx(t.code,{children:`media-group`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`compilation-example`,children:`Compilation Example`}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Input Configuration (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "padding": "12px",             // Fallback type (property)
  
  "sm": {                        // Explicit type assignment (media)
    "_type": "media",
    "padding": "16px"
  },

  "$border": "8px",              // Alias: var
  
  "#icon": {                     // Alias: subclass
    "width": "24px"
  },
  
  ":hover": {                    // Alias: selector
    "background-color": "#aaaaaa"
  },
  
  "~primary": {                  // Alias: state
    "color": "#ff0000"
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.component-name {
  padding: 12px;
  --sys-[component]-border: 8px;

  @media (min-width: 576px) {  /* sm branch (media) */
    padding: 16px;
  }

  &__icon {                    /* #icon branch (subclass) */
    width: 24px;
  }

  &:hover {                    /* :hover branch (selector) */
    background-color: #aaaaaa;
  }

  &--primary {                 /* ~primary branch (state) */
    color: #ff0000;
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};