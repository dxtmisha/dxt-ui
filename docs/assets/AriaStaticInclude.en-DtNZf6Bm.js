import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/AriaStaticInclude - Static ARIA Attribute Builders`}),`
`,c.jsx(t.h1,{id:`ariastaticinclude-class`,children:`AriaStaticInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AriaStaticInclude`}),` class is a `,c.jsx(t.strong,{children:`Static Utility Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` designed to generate standardized, type-safe WAI-ARIA attribute objects (`,c.jsx(t.code,{children:`AriaList`}),`) for component bindings and accessibility tree states.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero Instantiation Overhead`}),` — all methods are `,c.jsx(t.code,{children:`static`}),`, returning plain `,c.jsx(t.code,{children:`AriaList`}),` objects ready to spread directly into `,c.jsx(t.code,{children:`get aria()`}),` or VNode bindings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Consistent Boolean Normalization`}),` — converts boolean widget states into ARIA-compliant `,c.jsx(t.code,{children:`'true'`}),` / `,c.jsx(t.code,{children:`'false'`}),` string literals or conditionally omits inactive attributes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Composite Widget Helpers`}),` — provides bundled attribute builders (`,c.jsx(t.code,{children:`control`}),`, `,c.jsx(t.code,{children:`modal`}),`) for interactive triggers, popups, and modal dialogs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Non-Destructive Omission`}),` — optional string and token helpers omit empty or `,c.jsx(t.code,{children:`undefined`}),` values by returning `,c.jsx(t.code,{children:`{}`}),` so existing attributes are preserved during spreads.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism`}),` — pure, stateless methods with zero DOM or browser global dependencies, safe for server-side rendering and Vue hydration.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`boolean--value-helpers`,children:`Boolean & Value Helpers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTrueOrFalse(value?: boolean): 'true' | 'false'`}),` — Converts a boolean or `,c.jsx(t.code,{children:`undefined`}),` value to the ARIA string literal `,c.jsx(t.code,{children:`'true'`}),` or `,c.jsx(t.code,{children:`'false'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`valueMinMax(value?: string | number | null, min?: string | number | null, max?: string | number | null): AriaList`}),` — Returns `,c.jsx(t.code,{children:`'aria-valuenow'`}),`, `,c.jsx(t.code,{children:`'aria-valuemin'`}),`, and `,c.jsx(t.code,{children:`'aria-valuemax'`}),` attributes for defined non-empty range values (preserving numeric `,c.jsx(t.code,{children:`0`}),`), omitting `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`''`}),`, and `,c.jsx(t.code,{children:`NaN`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`roles--naming`,children:`Roles & Naming`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`role(role?: RoleType): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ role }`}),` when non-empty, or `,c.jsx(t.code,{children:`{}`}),` otherwise.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`roledescription(roledescription?: string): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-roledescription': roledescription }`}),` when non-empty, or `,c.jsx(t.code,{children:`{}`}),` otherwise.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label(label?: string | number): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-label': label }`}),` for non-empty strings or non-zero numbers (empty strings and numeric `,c.jsx(t.code,{children:`0`}),` return `,c.jsx(t.code,{children:`{}`}),`; pass `,c.jsx(t.code,{children:`'0'`}),` to preserve zero).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`labelledby(id?: string): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-labelledby': id }`}),` when non-empty, or `,c.jsx(t.code,{children:`{}`}),` otherwise.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`describedby(id?: string): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-describedby': id }`}),` when non-empty, or `,c.jsx(t.code,{children:`{}`}),` otherwise.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`widget-states`,children:`Widget States`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`atomic(isAtomic?: boolean): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-atomic': 'true' | 'false' }`}),` for live region announcement granularity.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`busy(isBusy?: boolean): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-busy': 'true' | 'false' }`}),` indicating ongoing asynchronous updates.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`checked(isChecked?: AriaList['aria-checked']): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-checked': 'true' | 'false' | 'mixed' }`}),` for checkboxes, radios, and switches.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disabled(isDisabled: boolean = true): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-disabled': 'true' }`}),` when `,c.jsx(t.code,{children:`isDisabled`}),` is `,c.jsx(t.code,{children:`true`}),`, or `,c.jsx(t.code,{children:`{}`}),` when `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`expanded(isExpanded?: boolean): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-expanded': 'true' | 'false' }`}),` for expandable triggers and containers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hidden(isHidden: boolean = true): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-hidden': 'true' | 'false' }`}),` (defaults to `,c.jsx(t.code,{children:`true`}),` for decorative elements).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`invalid(isInvalid: AriaList['aria-invalid'] = true): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-invalid': 'true' | 'grammar' | 'spelling' }`}),` when active, or `,c.jsx(t.code,{children:`{}`}),` when `,c.jsx(t.code,{children:`false`}),` or `,c.jsx(t.code,{children:`'false'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`multiselectable(isMultiselectable?: boolean): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-multiselectable': 'true' | 'false' }`}),` for multi-select containers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pressed(isPressed?: AriaList['aria-pressed']): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-pressed': 'true' | 'false' | 'mixed' }`}),` for toggle buttons.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly(isReadonly: boolean = true): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-readonly': 'true' }`}),` when `,c.jsx(t.code,{children:`isReadonly`}),` is `,c.jsx(t.code,{children:`true`}),`, or `,c.jsx(t.code,{children:`{}`}),` when `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected(isSelected?: boolean | null): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-selected': 'true' | 'false' }`}),` when `,c.jsx(t.code,{children:`isSelected`}),` is neither `,c.jsx(t.code,{children:`undefined`}),` nor `,c.jsx(t.code,{children:`null`}),`, or `,c.jsx(t.code,{children:`{}`}),` when `,c.jsx(t.code,{children:`undefined`}),` or `,c.jsx(t.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`relationships-live-regions--orientation`,children:`Relationships, Live Regions & Orientation`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activedescendant(id?: string): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-activedescendant': id }`}),` when non-empty, or `,c.jsx(t.code,{children:`{}`}),` otherwise.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controls(controls?: string): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-controls': controls }`}),` when non-empty, or `,c.jsx(t.code,{children:`{}`}),` otherwise.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`current(value?: AriaList['aria-current']): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-current': value }`}),` for non-empty token strings (`,c.jsx(t.code,{children:`'page'`}),`, `,c.jsx(t.code,{children:`'step'`}),`, etc.) or `,c.jsx(t.code,{children:`'true'`}),`/`,c.jsx(t.code,{children:`'false'`}),` for boolean/`,c.jsx(t.code,{children:`undefined`}),` values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`haspopup(haspopup?: AriaList['aria-haspopup']): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-haspopup': 'true' | popupType }`}),` when active, or `,c.jsx(t.code,{children:`{}`}),` when `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`'false'`}),`, or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`autocomplete(value?: AriaList['aria-autocomplete']): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-autocomplete': value }`}),`, describing whether typing triggers suggestions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`live(live?: AriaList['aria-live']): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-live': live }`}),` (`,c.jsx(t.code,{children:`'off' | 'polite' | 'assertive'`}),`) when defined, or `,c.jsx(t.code,{children:`{}`}),` otherwise.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`orientation(orientation?: AriaList['aria-orientation']): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-orientation': orientation }`}),` (`,c.jsx(t.code,{children:`'horizontal' | 'vertical' | 'undefined'`}),`) when defined, or `,c.jsx(t.code,{children:`{}`}),` otherwise.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sort(sortDir?: AriaList['aria-sort'] | (string & {})): AriaList`}),` — Returns `,c.jsx(t.code,{children:`{ 'aria-sort': sortDir }`}),` when non-empty, or `,c.jsx(t.code,{children:`{}`}),` otherwise.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`composite-helpers`,children:`Composite Helpers`}),`
`,c.jsx(t.h4,{id:`control`,children:c.jsx(t.code,{children:`control`})}),`
`,c.jsxs(t.p,{children:[`Generates a composite ARIA attribute object (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`aria-controls`}),`, `,c.jsx(t.code,{children:`aria-haspopup`}),`, `,c.jsx(t.code,{children:`aria-expanded`}),`) for interactive trigger controls.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — Trigger element identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controls?: string`}),` — Identifier of the controlled popup or panel element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`haspopup?: AriaList['aria-haspopup']`}),` — Popup type (`,c.jsx(t.code,{children:`'menu'`}),`, `,c.jsx(t.code,{children:`'dialog'`}),`, `,c.jsx(t.code,{children:`'listbox'`}),`, etc.) or boolean.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`expanded?: boolean`}),` — Whether the controlled element is currently expanded.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AriaList`}),` — Composite ARIA attribute record.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AriaStaticInclude } from '@dxtmisha/constructor'

const triggerAria = AriaStaticInclude.control(
  'menu-trigger',
  'menu-panel',
  'menu',
  true
)
// { id: 'menu-trigger', 'aria-controls': 'menu-panel', 'aria-haspopup': 'menu', 'aria-expanded': 'true' }
`})}),`
`,c.jsx(t.h4,{id:`ariamodal`,children:c.jsx(t.code,{children:`ariaModal`})}),`
`,c.jsxs(t.p,{children:[`Returns `,c.jsx(t.code,{children:`{ 'aria-modal': 'true' }`}),` when `,c.jsx(t.code,{children:`isModal`}),` is `,c.jsx(t.code,{children:`true`}),`, or `,c.jsx(t.code,{children:`{}`}),` when `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isModal: boolean = true`}),` — Whether the dialog restricts interaction to its contents.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AriaList`}),` — ARIA modal attribute record.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const modalAttr = AriaStaticInclude.ariaModal(true)
// { 'aria-modal': 'true' }
`})}),`
`,c.jsx(t.h4,{id:`modal`,children:c.jsx(t.code,{children:`modal`})}),`
`,c.jsxs(t.p,{children:[`Generates a composite ARIA attribute object (`,c.jsx(t.code,{children:`aria-modal`}),`, `,c.jsx(t.code,{children:`aria-labelledby`}),`, `,c.jsx(t.code,{children:`aria-describedby`}),`) for modal windows and dialog regions.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isModal: boolean = true`}),` — Whether the window is modal.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ariaLabelledby?: string`}),` — Identifier of the title element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ariaDescribedby?: string`}),` — Identifier of the description element.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AriaList`}),` — Composite ARIA modal attribute record.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const dialogAria = AriaStaticInclude.modal(
  true,
  'dialog-title',
  'dialog-description'
)
// { 'aria-modal': 'true', 'aria-labelledby': 'dialog-title', 'aria-describedby': 'dialog-description' }
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`arialist`,children:`AriaList`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-label'?: string`}),` — Accessible name string for the element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-labelledby'?: string`}),` — Identifier of the labeling element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-describedby'?: string`}),` — Identifier of the describing element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-controls'?: string`}),` — Identifier of the controlled element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-expanded'?: AriaTrueOrFalse`}),` — Expanded/collapsed state of a controlled element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-haspopup'?: AriaTrueOrFalse | 'dialog' | 'menu' | 'listbox' | 'tree' | 'grid'`}),` — Type of popup triggered by the element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-modal'?: AriaTrueOrFalse`}),` — Modal dialog indicator.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'role'?: RoleType`}),` — Semantic ARIA role of the element.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-architecture`,children:`Usage Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AriaStaticInclude`}),` is designed to be composed inside a constructor's `,c.jsx(t.code,{children:`get aria(): AriaList`}),` getter alongside dynamic `,c.jsx(t.code,{children:`Include`}),` classes:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AriaStaticInclude, type AriaList } from '@dxtmisha/constructor'

export class CustomButton {
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('button'),
      ...AriaStaticInclude.label(this.props.ariaLabel),
      ...AriaStaticInclude.disabled(Boolean(this.props.disabled)),
      ...AriaStaticInclude.pressed(this.isPressed)
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};