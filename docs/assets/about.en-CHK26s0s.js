import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/# About the Library`}),`
`,c.jsx(n.h1,{id:`about-the-library`,children:`About the Library`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`@dxtmisha/constructor`})}),` package is the core engine and foundation of the design system, providing over 110 ready-to-use component constructors for Vue 3 and TypeScript.`]}),`
`,c.jsxs(n.p,{children:[`The library follows the `,c.jsx(n.strong,{children:`Headless UI`}),` architecture: all business logic, reactive state management, event handling, accessibility (WAI-ARIA), and keyboard navigation are encapsulated inside independent constructor classes, completely decoupled from visual presentation.`]}),`
`,c.jsx(n.h2,{id:`design-system-architecture-overview`,children:`Design System Architecture Overview`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` package serves as the core foundation for creating production-ready UI libraries (such as `,c.jsx(n.code,{children:`@dxtmisha/d1`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`┌─────────────────────────────────────────────────────────────────────────┐
│                 1. Logic Engine (@dxtmisha/constructor)                 │
│  • 110+ abstract classes (Button, Modal, Input, Table, Select...)       │
│  • WAI-ARIA accessibility, keyboard navigation & Focus Trap             │
│  • Reactive states (:focus, :active, :hover, loading, disabled)         │
│  • Form input management, data validation & input masking               │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                   2. Build Tooling (@dxtmisha/scripts)                  │
│  • dxt-ui generator: bridges constructor logic with design tokens       │
│  • Automated generation of props.ts, styleToken.scss & exports          │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│               3. Design System (Example from @dxtmisha/d1)              │
│  • Design token configuration in src/media/ (colors, typography, grid)  │
│  • D1*.vue components: wire constructor logic with BEM classes          │
│  • SCSS styling: visual tokens applied via @dxtmisha/styles mixins      │
└─────────────────────────────────────────────────────────────────────────┘
`})}),`
`,c.jsx(n.h2,{id:`key-benefits-of-using-the-constructor`,children:`Key Benefits of Using the Constructor`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Multi-Design Scalability`}),`: A single Constructor core simultaneously powers multiple distinct UI kits (such as `,c.jsx(n.code,{children:`@dxtmisha/d1`}),`, enterprise themes, mobile-first designs). Creating a new design system no longer requires rewriting the logic for 110+ components — only defining tokens and templates is needed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Bug Fixes (Single Point of Fix)`}),`: Resolving edge cases, mobile browser quirks (iOS/Android), keyboard navigation, or input mask issues in the Constructor core automatically fixes them across all connected design systems upon package update.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Evolution Without Regressions (Zero Regression)`}),`: Adding new features or props to Constructor expands the capabilities of all design kits without breaking their visual layout. Conversely, redesigning styles or tokens cannot break underlying logic (a11y, focus, overlays).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Guaranteed Accessibility (a11y)`}),`: Every constructor fully adheres to the WAI-ARIA specification out of the box.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Reduced Maintenance Overhead (TCO)`}),`: Business logic is verified once at the Constructor level. UI kit testing focuses purely on visual tokens and layout.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Code Cleanliness & Rapid Development`}),`: Eliminates boilerplate code and complex JS event handlers — new components are built in minutes by wiring a pre-tested constructor class.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`features--capabilities-of-dxtmishaconstructor`,children:`Features & Capabilities of @dxtmisha/constructor`}),`
`,c.jsx(n.p,{children:`The constructor covers all core requirements of modern frontend development:`}),`
`,c.jsx(n.h3,{id:`1-forms-and-data-input`,children:`1. Forms and Data Input`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Text Inputs and Masks`}),`: `,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`InputPhone`}),` (with international dialing codes and auto-formatting), `,c.jsx(n.code,{children:`InputCode`}),` (SMS/2FA), `,c.jsx(n.code,{children:`InputImage`}),`, and `,c.jsx(n.code,{children:`ImageCrop`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Selection Controls`}),`: `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Radio`}),`, `,c.jsx(n.code,{children:`Switch`}),`, `,c.jsx(n.code,{children:`SegmentControl`}),`, `,c.jsx(n.code,{children:`Chip`}),`, `,c.jsx(n.code,{children:`ChipGroup`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Selects and Dropdowns`}),`: `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`SelectValue`}),`, `,c.jsx(n.code,{children:`SelectableArea`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Form Utilities`}),`: Automatic character counters (`,c.jsx(n.code,{children:`FieldCounter`}),`), validation messages (`,c.jsx(n.code,{children:`FieldMessage`}),`), responsive labels (`,c.jsx(n.code,{children:`FieldLabel`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`2-overlays-dialogs-and-floating-surfaces`,children:`2. Overlays, Dialogs and Floating Surfaces`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Modal Interfaces`}),`: `,c.jsx(n.code,{children:`Modal`}),`, `,c.jsx(n.code,{children:`Dialog`}),`, `,c.jsx(n.code,{children:`Window`}),`, `,c.jsx(n.code,{children:`ActionSheet`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Popovers and Menus`}),`: `,c.jsx(n.code,{children:`Tooltip`}),`, `,c.jsx(n.code,{children:`Menu`}),`, `,c.jsx(n.code,{children:`MenuButton`}),`, `,c.jsx(n.code,{children:`MenuCountry`}),`, `,c.jsx(n.code,{children:`MenuLanguage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Notifications`}),`: `,c.jsx(n.code,{children:`Snackbar`}),`, `,c.jsx(n.code,{children:`SnackbarItem`}),` with queue management.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Built-in Overlay Mechanics`}),`: Automated focus trapping (Focus Trap), background scroll locking, `,c.jsx(n.code,{children:`Escape`}),` key and Click Outside dismissal, and anchor positioning (`,c.jsx(n.code,{children:`Anchor`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`3-navigation-and-lists`,children:`3. Navigation and Lists`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Navigation Layouts`}),`: `,c.jsx(n.code,{children:`NavigationRail`}),`, `,c.jsx(n.code,{children:`Tabs`}),`, `,c.jsx(n.code,{children:`TabsNavigation`}),`, `,c.jsx(n.code,{children:`Breadcrumbs`}),`, `,c.jsx(n.code,{children:`Pagination`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lists and Accordions`}),`: `,c.jsx(n.code,{children:`Accordion`}),`, `,c.jsx(n.code,{children:`List`}),`, `,c.jsx(n.code,{children:`ListMenu`}),`, `,c.jsx(n.code,{children:`ListGroup`}),`, `,c.jsx(n.code,{children:`ListItem`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`4-data-display-and-content`,children:`4. Data Display and Content`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tables`}),`: `,c.jsx(n.code,{children:`Table`}),`, `,c.jsx(n.code,{children:`TableFlex`}),`, `,c.jsx(n.code,{children:`TableHeaderItem`}),`, `,c.jsx(n.code,{children:`TableRecord`}),` (sorting, row selection, responsive columns).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Indicators and Skeletons`}),`: `,c.jsx(n.code,{children:`Skeleton`}),`, `,c.jsx(n.code,{children:`Progress`}),`, `,c.jsx(n.code,{children:`ProgressBar`}),`, `,c.jsx(n.code,{children:`Badge`}),`, `,c.jsx(n.code,{children:`Avatar`}),`, `,c.jsx(n.code,{children:`Bullet`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Formatters`}),`: `,c.jsx(n.code,{children:`FormattedNumber`}),`, `,c.jsx(n.code,{children:`FormattedUnit`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`5-motion-scrolling-and-interactivity`,children:`5. Motion, Scrolling and Interactivity`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Scroll Management`}),`: `,c.jsx(n.code,{children:`Headroom`}),`, `,c.jsx(n.code,{children:`ScrollSticky`}),`, `,c.jsx(n.code,{children:`HorizontalScroll`}),`, `,c.jsx(n.code,{children:`Scrollbar`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Motion Animations`}),`: `,c.jsx(n.code,{children:`MotionAxis`}),`, `,c.jsx(n.code,{children:`MotionFlip`}),`, `,c.jsx(n.code,{children:`MotionTransform`}),`, `,c.jsx(n.code,{children:`MotionSticky`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Interactive Effects`}),`: `,c.jsx(n.code,{children:`Ripple`}),`, `,c.jsx(n.code,{children:`DraggableWrapper`}),`, `,c.jsx(n.code,{children:`Dropzone`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`supporting-ecosystem-packages`,children:`Supporting Ecosystem Packages`}),`
`,c.jsx(n.p,{children:`To support the constructor workflow, the ecosystem provides specialized packages:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`@dxtmisha/styles`})}),` — SCSS framework with token architecture, two-tier opacity, responsive mixins, and dynamic palettes (`,c.jsx(n.code,{children:`paletteBackgroundColor`}),`, `,c.jsx(n.code,{children:`paletteColor`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`@dxtmisha/functional`})}),` — Vue 3 Composition API composables, SSR isolation (`,c.jsx(n.code,{children:`ServerStorage`}),`), internationalization (i18n), and centralized vector icon management (`,c.jsx(n.code,{children:`Icons`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`@dxtmisha/scripts`})}),` — CLI tools for component scaffolding (`,c.jsx(n.code,{children:`dxt-ui`}),`), library bundling (`,c.jsx(n.code,{children:`dxt-library`}),`), and documentation generation.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`repository`,children:`Repository`}),`
`,c.jsx(n.p,{children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/constructor`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/constructor`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};