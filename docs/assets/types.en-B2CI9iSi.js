import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/properties/3. Types`}),`
`,c.jsx(n.h1,{id:`types-_type`,children:`Types (_type)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`_type`}),` meta-parameter defines the architectural classification of a configuration node. It dictates the structural pipeline by instructing the assembly engine on how to process the current node (e.g., as a CSS variable, media query, pseudo-element, or BEM modifier). Declaring the correct type is critical for the accurate generation of SCSS mixins and TypeScript interfaces.`]}),`
`,c.jsx(n.h2,{id:`default-behavior-and-auto-detection`,children:`Default Behavior and Auto-detection`}),`
`,c.jsxs(n.p,{children:[`If `,c.jsx(n.code,{children:`_type`}),` is omitted, the interpreter invokes an automatic inference module (`,c.jsx(n.code,{children:`Automatcher`}),`):`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Key Recognition:`}),` The engine scans the property name for registered symbolic aliases or prefix patterns formatted as `,c.jsx(n.code,{children:`[type]|[property_name]`}),`. Upon detection, the extracted type is dynamically assigned to the node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Pass-through (Bypass):`}),` Nodes lacking system prefixes retain an `,c.jsx(n.code,{children:`undefined`}),` state for `,c.jsx(n.code,{children:`_type`}),`. These nodes bypass structural TS converters and pass directly into the global SCSS map generation phase, where they are rendered universally as standard CSS physical key-value properties.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`supported-types-propertytype`,children:`Supported Types (PropertyType)`}),`
`,c.jsxs(n.p,{children:[`The system supports a comprehensive set of structural specificators (`,c.jsx(n.code,{children:`_type`}),`) resolving any compilation requirement:`]}),`
`,c.jsx(n.h3,{id:`base-properties--variables`,children:`Base Properties & Variables`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property`}),` — Defines a standard physical CSS style property.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`var`}),` — Declares the node specifically to generate as a custom CSS variable (custom property).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`architectural-nodes`,children:`Architectural Nodes`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`design`}),` — The system name of the root design structure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component`}),` — Base designation of the UI component governing SCSS map hierarchies.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`class`}),` — Binds an explicit, custom CSS class name to the active structural node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`theme`}),` — Specifies the branch properties are overrides utilized for generating themed classes.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`elements--modifiers-bem`,children:`Elements & Modifiers (BEM)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subclass`}),` — Identifies a BEM element (subclass) structurally nested within the core block.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`state`}),` — Defines variations or additional states of the element (e.g., BEM modifiers).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`virtual`}),` — Defines a virtual pseudo-element mapping (`,c.jsx(n.code,{children:`::before`}),`, `,c.jsx(n.code,{children:`::after`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selector`}),` — Defines sub-properties and pseudo-classes of the element (e.g., `,c.jsx(n.code,{children:`:hover`}),`, `,c.jsx(n.code,{children:`:focus`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`adaptability-responsive--container`,children:`Adaptability (Responsive & Container)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`media`}),` / `,c.jsx(n.code,{children:`media-max`}),` — Structures properties mapped directly into viewport `,c.jsx(n.code,{children:`@media`}),` queries (scaling via min-width / max-width).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`media-group`}),` / `,c.jsx(n.code,{children:`media-max-group`}),` — Wraps extensive property lists actively into isolated media group clusters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`container`}),`, `,c.jsx(n.code,{children:`container-max`}),`... — Equivalents to media rules but specifically tracking native `,c.jsx(n.code,{children:`@container`}),` contextual queries.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`animations`,children:`Animations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`animate`}),` — Designates a block compiling native CSS animation attributes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`animate-frame`}),` — Represents a localized percentage structural frame bound inside `,c.jsx(n.code,{children:`@keyframes`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`logic--scoped-merging`,children:`Logic & Scoped Merging`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`link`}),` — Defines an active dynamic link parsing and inheriting native property trees from another structural segment.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`link-class`}),` — Acts as a structural link pointing towards an element specifically to resolve and copy its class mapping.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file`}),` — References an external physical configuration `,c.jsx(n.code,{children:`.json`}),` file for deep merging logic.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mixin`}),` — Designated purely as an accessory utility mixin block; explicitly pruned from finalizing CSS outputs natively.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`scss-integration--exclusions`,children:`SCSS Integration & Exclusions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`scss`}),` — Evaluates the node actively targeting native SCSS scope parameters / nested builds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`root`}),` — Declares the node globally, forcing structure layout surfacing natively via SCSS `,c.jsx(n.code,{children:`@at-root`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`none`}),` — Mutes the node entirely, aggressively dropping it from any output stream generation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`other`}),` — Natively functions identically to `,c.jsx(n.code,{children:`none`}),`; an internalized fallback flag for undefined states.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`simplified-syntax-aliases`,children:`Simplified Syntax (Aliases)`}),`
`,c.jsxs(n.p,{children:[`To prevent deep nesting hierarchies and redundant `,c.jsx(n.code,{children:`{"_type": "..."}`}),` bindings for every node, the system natively implements shorthand prefix aliasing built directly into the key nomenclature. The compiler automatically identifies the prefix and assigns the corresponding structural `,c.jsx(n.code,{children:`_type`}),`.`]}),`
`,c.jsx(n.h3,{id:`1-dedicated-symbol-prefixes-symbols`,children:`1. Dedicated Symbol Prefixes (SYMBOLS)`}),`
`,c.jsx(n.p,{children:`Frequently invoked architectural node types are securely bound to rapid symbol aliases. Prepending these characters dictates the node configuration:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$`}),` `,c.jsxs(n.em,{children:[`(maps to `,c.jsx(n.code,{children:`var`}),`)`]}),` — System variable declaration (Example: `,c.jsx(n.code,{children:`"$border"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`#`}),` `,c.jsxs(n.em,{children:[`(maps to `,c.jsx(n.code,{children:`subclass`}),`)`]}),` — Nested BEM element block (Example: `,c.jsx(n.code,{children:`"#icon"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`~`}),` `,c.jsxs(n.em,{children:[`(maps to `,c.jsx(n.code,{children:`state`}),`)`]}),` — Element variations and additional states (Example: `,c.jsx(n.code,{children:`"~primary"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`:`}),` `,c.jsxs(n.em,{children:[`(maps to `,c.jsx(n.code,{children:`selector`}),`)`]}),` — Element sub-properties and pseudo-classes (Example: `,c.jsx(n.code,{children:`":hover"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`::`}),` `,c.jsxs(n.em,{children:[`(maps to `,c.jsx(n.code,{children:`virtual`}),`)`]}),` — Virtual pseudo-element targeting (Example: `,c.jsx(n.code,{children:`"::after"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@`}),` `,c.jsxs(n.em,{children:[`(maps to `,c.jsx(n.code,{children:`link`}),`)`]}),` — Scoped architectural tree linking.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@@`}),` `,c.jsxs(n.em,{children:[`(maps to `,c.jsx(n.code,{children:`link-class`}),`)`]}),` — Explicit class-oriented structural referencing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`&`}),` `,c.jsxs(n.em,{children:[`(maps to `,c.jsx(n.code,{children:`scss`}),`)`]}),` — Contextual native SCSS selection.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`&&`}),` `,c.jsxs(n.em,{children:[`(maps to `,c.jsx(n.code,{children:`root`}),`)`]}),` — Globals lifting via native `,c.jsx(n.code,{children:`@at-root`}),` SCSS scope breaking.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--`}),` `,c.jsxs(n.em,{children:[`(maps to `,c.jsx(n.code,{children:`none`}),`)`]}),` — Pruned ignore forcing node exclusion from all system-generated outputs.`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`2-universal-pipe-syntax-`,children:[`2. Universal Pipe Syntax (`,c.jsx(n.code,{children:`|`}),`)`]}),`
`,c.jsxs(n.p,{children:[`For dynamic structure types lacking hardcoded symbolic shortcuts (e.g., `,c.jsx(n.code,{children:`media`}),` or `,c.jsx(n.code,{children:`container-group`}),`), the compiler parses a delimited string syntax: `,c.jsx(n.code,{children:`[type]|[property_name]`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Lexical sequences preceding the `,c.jsx(n.code,{children:`|`}),` delimiter are actively mapped via string parsing as the strict systemic `,c.jsx(n.code,{children:`_type`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Example:`}),` The string format `,c.jsx(n.code,{children:`"media-group|adaptive-block"`}),` explicitly executes mapping assigning the type natively as `,c.jsx(n.code,{children:`media-group`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`compilation-example`,children:`Compilation Example`}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Input Configuration (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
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
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.component-name {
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};