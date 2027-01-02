import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/# About the Library`}),`
`,c.jsx(t.h1,{id:`about-the-library`,children:`About the Library`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`@dxtmisha/constructor`})}),` package is the core engine and foundation of the design system, providing over 110 ready-to-use component constructors for Vue 3 and TypeScript.`]}),`
`,c.jsxs(t.p,{children:[`The library follows the `,c.jsx(t.strong,{children:`Headless UI`}),` architecture: all business logic, reactive state management, event handling, accessibility (WAI-ARIA), and keyboard navigation are encapsulated inside independent constructor classes, completely decoupled from visual presentation.`]}),`
`,c.jsx(t.h2,{id:`design-system-architecture-overview`,children:`Design System Architecture Overview`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` package serves as the core foundation for creating production-ready UI libraries (such as `,c.jsx(t.code,{children:`@dxtmisha/d1`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`┌─────────────────────────────────────────────────────────────────────────┐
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
`,c.jsx(t.h2,{id:`key-benefits-of-using-the-constructor`,children:`Key Benefits of Using the Constructor`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Multi-Design Scalability`}),`: A single Constructor core simultaneously powers multiple distinct UI kits (such as `,c.jsx(t.code,{children:`@dxtmisha/d1`}),`, enterprise themes, mobile-first designs). Creating a new design system no longer requires rewriting the logic for 110+ components — only defining tokens and templates is needed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Bug Fixes (Single Point of Fix)`}),`: Resolving edge cases, mobile browser quirks (iOS/Android), keyboard navigation, or input mask issues in the Constructor core automatically fixes them across all connected design systems upon package update.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Evolution Without Regressions (Zero Regression)`}),`: Adding new features or props to Constructor expands the capabilities of all design kits without breaking their visual layout. Conversely, redesigning styles or tokens cannot break underlying logic (a11y, focus, overlays).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Guaranteed Accessibility (a11y)`}),`: Every constructor fully adheres to the WAI-ARIA specification out of the box.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Reduced Maintenance Overhead (TCO)`}),`: Business logic is verified once at the Constructor level. UI kit testing focuses purely on visual tokens and layout.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Code Cleanliness & Rapid Development`}),`: Eliminates boilerplate code and complex JS event handlers — new components are built in minutes by wiring a pre-tested constructor class.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`features--capabilities-of-dxtmishaconstructor`,children:`Features & Capabilities of @dxtmisha/constructor`}),`
`,c.jsx(t.p,{children:`The constructor covers all core requirements of modern frontend development:`}),`
`,c.jsx(t.h3,{id:`1-forms-and-data-input`,children:`1. Forms and Data Input`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Text Inputs and Masks`}),`: `,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`InputPhone`}),` (with international dialing codes and auto-formatting), `,c.jsx(t.code,{children:`InputCode`}),` (SMS/2FA), `,c.jsx(t.code,{children:`InputImage`}),`, and `,c.jsx(t.code,{children:`ImageCrop`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Selection Controls`}),`: `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Radio`}),`, `,c.jsx(t.code,{children:`Switch`}),`, `,c.jsx(t.code,{children:`SegmentControl`}),`, `,c.jsx(t.code,{children:`Chip`}),`, `,c.jsx(t.code,{children:`ChipGroup`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Selects and Dropdowns`}),`: `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`SelectValue`}),`, `,c.jsx(t.code,{children:`SelectableArea`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Form Utilities`}),`: Automatic character counters (`,c.jsx(t.code,{children:`FieldCounter`}),`), validation messages (`,c.jsx(t.code,{children:`FieldMessage`}),`), responsive labels (`,c.jsx(t.code,{children:`FieldLabel`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`2-overlays-dialogs-and-floating-surfaces`,children:`2. Overlays, Dialogs and Floating Surfaces`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Modal Interfaces`}),`: `,c.jsx(t.code,{children:`Modal`}),`, `,c.jsx(t.code,{children:`Dialog`}),`, `,c.jsx(t.code,{children:`Window`}),`, `,c.jsx(t.code,{children:`ActionSheet`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Popovers and Menus`}),`: `,c.jsx(t.code,{children:`Tooltip`}),`, `,c.jsx(t.code,{children:`Menu`}),`, `,c.jsx(t.code,{children:`MenuButton`}),`, `,c.jsx(t.code,{children:`MenuCountry`}),`, `,c.jsx(t.code,{children:`MenuLanguage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Notifications`}),`: `,c.jsx(t.code,{children:`Snackbar`}),`, `,c.jsx(t.code,{children:`SnackbarItem`}),` with queue management.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Built-in Overlay Mechanics`}),`: Automated focus trapping (Focus Trap), background scroll locking, `,c.jsx(t.code,{children:`Escape`}),` key and Click Outside dismissal, and anchor positioning (`,c.jsx(t.code,{children:`Anchor`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`3-navigation-and-lists`,children:`3. Navigation and Lists`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Navigation Layouts`}),`: `,c.jsx(t.code,{children:`NavigationRail`}),`, `,c.jsx(t.code,{children:`Tabs`}),`, `,c.jsx(t.code,{children:`TabsNavigation`}),`, `,c.jsx(t.code,{children:`Breadcrumbs`}),`, `,c.jsx(t.code,{children:`Pagination`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lists and Accordions`}),`: `,c.jsx(t.code,{children:`Accordion`}),`, `,c.jsx(t.code,{children:`List`}),`, `,c.jsx(t.code,{children:`ListMenu`}),`, `,c.jsx(t.code,{children:`ListGroup`}),`, `,c.jsx(t.code,{children:`ListItem`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`4-data-display-and-content`,children:`4. Data Display and Content`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tables`}),`: `,c.jsx(t.code,{children:`Table`}),`, `,c.jsx(t.code,{children:`TableFlex`}),`, `,c.jsx(t.code,{children:`TableHeaderItem`}),`, `,c.jsx(t.code,{children:`TableRecord`}),` (sorting, row selection, responsive columns).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Indicators and Skeletons`}),`: `,c.jsx(t.code,{children:`Skeleton`}),`, `,c.jsx(t.code,{children:`Progress`}),`, `,c.jsx(t.code,{children:`ProgressBar`}),`, `,c.jsx(t.code,{children:`Badge`}),`, `,c.jsx(t.code,{children:`Avatar`}),`, `,c.jsx(t.code,{children:`Bullet`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Formatters`}),`: `,c.jsx(t.code,{children:`FormattedNumber`}),`, `,c.jsx(t.code,{children:`FormattedUnit`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`5-motion-scrolling-and-interactivity`,children:`5. Motion, Scrolling and Interactivity`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Scroll Management`}),`: `,c.jsx(t.code,{children:`Headroom`}),`, `,c.jsx(t.code,{children:`ScrollSticky`}),`, `,c.jsx(t.code,{children:`HorizontalScroll`}),`, `,c.jsx(t.code,{children:`Scrollbar`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Motion Animations`}),`: `,c.jsx(t.code,{children:`MotionAxis`}),`, `,c.jsx(t.code,{children:`MotionFlip`}),`, `,c.jsx(t.code,{children:`MotionTransform`}),`, `,c.jsx(t.code,{children:`MotionSticky`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Interactive Effects`}),`: `,c.jsx(t.code,{children:`Ripple`}),`, `,c.jsx(t.code,{children:`DraggableWrapper`}),`, `,c.jsx(t.code,{children:`Dropzone`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`supporting-ecosystem-packages`,children:`Supporting Ecosystem Packages`}),`
`,c.jsx(t.p,{children:`To support the constructor workflow, the ecosystem provides specialized packages:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`@dxtmisha/styles`})}),` — SCSS framework with token architecture, two-tier opacity, responsive mixins, and dynamic palettes (`,c.jsx(t.code,{children:`paletteBackgroundColor`}),`, `,c.jsx(t.code,{children:`paletteColor`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`@dxtmisha/functional`})}),` — Vue 3 Composition API composables, SSR isolation (`,c.jsx(t.code,{children:`ServerStorage`}),`), internationalization (i18n), and centralized vector icon management (`,c.jsx(t.code,{children:`Icons`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`@dxtmisha/scripts`})}),` — CLI tools for component scaffolding (`,c.jsx(t.code,{children:`dxt-ui`}),`), library bundling (`,c.jsx(t.code,{children:`dxt-library`}),`), and documentation generation.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`repository`,children:`Repository`}),`
`,c.jsx(t.p,{children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/constructor`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/constructor`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};