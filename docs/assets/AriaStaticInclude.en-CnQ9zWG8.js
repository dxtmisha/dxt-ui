import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/AriaStaticInclude - Static ARIA Attribute Builders`}),`
`,c.jsx(n.h1,{id:`ariastaticinclude-class`,children:`AriaStaticInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AriaStaticInclude`}),` class is a `,c.jsx(n.strong,{children:`Static Utility Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` designed to generate standardized, type-safe WAI-ARIA attribute objects (`,c.jsx(n.code,{children:`AriaList`}),`) for component bindings and accessibility tree states.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero Instantiation Overhead`}),` — all methods are `,c.jsx(n.code,{children:`static`}),`, returning plain `,c.jsx(n.code,{children:`AriaList`}),` objects ready to spread directly into `,c.jsx(n.code,{children:`get aria()`}),` or VNode bindings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Consistent Boolean Normalization`}),` — converts boolean widget states into ARIA-compliant `,c.jsx(n.code,{children:`'true'`}),` / `,c.jsx(n.code,{children:`'false'`}),` string literals or conditionally omits inactive attributes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Composite Widget Helpers`}),` — provides bundled attribute builders (`,c.jsx(n.code,{children:`control`}),`, `,c.jsx(n.code,{children:`modal`}),`) for interactive triggers, popups, and modal dialogs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Non-Destructive Omission`}),` — optional string and token helpers omit empty or `,c.jsx(n.code,{children:`undefined`}),` values by returning `,c.jsx(n.code,{children:`{}`}),` so existing attributes are preserved during spreads.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism`}),` — pure, stateless methods with zero DOM or browser global dependencies, safe for server-side rendering and Vue hydration.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`boolean--value-helpers`,children:`Boolean & Value Helpers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTrueOrFalse(value?: boolean): 'true' | 'false'`}),` — Converts a boolean or `,c.jsx(n.code,{children:`undefined`}),` value to the ARIA string literal `,c.jsx(n.code,{children:`'true'`}),` or `,c.jsx(n.code,{children:`'false'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`valueMinMax(value?: string | number | null, min?: string | number | null, max?: string | number | null): AriaList`}),` — Returns `,c.jsx(n.code,{children:`'aria-valuenow'`}),`, `,c.jsx(n.code,{children:`'aria-valuemin'`}),`, and `,c.jsx(n.code,{children:`'aria-valuemax'`}),` attributes for defined non-empty range values (preserving numeric `,c.jsx(n.code,{children:`0`}),`), omitting `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`''`}),`, and `,c.jsx(n.code,{children:`NaN`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`roles--naming`,children:`Roles & Naming`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`role(role?: RoleType): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ role }`}),` when non-empty, or `,c.jsx(n.code,{children:`{}`}),` otherwise.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`roledescription(roledescription?: string): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-roledescription': roledescription }`}),` when non-empty, or `,c.jsx(n.code,{children:`{}`}),` otherwise.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label(label?: string | number): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-label': label }`}),` for non-empty strings or non-zero numbers (empty strings and numeric `,c.jsx(n.code,{children:`0`}),` return `,c.jsx(n.code,{children:`{}`}),`; pass `,c.jsx(n.code,{children:`'0'`}),` to preserve zero).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`labelledby(id?: string): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-labelledby': id }`}),` when non-empty, or `,c.jsx(n.code,{children:`{}`}),` otherwise.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`describedby(id?: string): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-describedby': id }`}),` when non-empty, or `,c.jsx(n.code,{children:`{}`}),` otherwise.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`widget-states`,children:`Widget States`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`atomic(isAtomic?: boolean): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-atomic': 'true' | 'false' }`}),` for live region announcement granularity.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`busy(isBusy?: boolean): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-busy': 'true' | 'false' }`}),` indicating ongoing asynchronous updates.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`checked(isChecked?: AriaList['aria-checked']): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-checked': 'true' | 'false' | 'mixed' }`}),` for checkboxes, radios, and switches.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disabled(isDisabled: boolean = true): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-disabled': 'true' }`}),` when `,c.jsx(n.code,{children:`isDisabled`}),` is `,c.jsx(n.code,{children:`true`}),`, or `,c.jsx(n.code,{children:`{}`}),` when `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`expanded(isExpanded?: boolean): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-expanded': 'true' | 'false' }`}),` for expandable triggers and containers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hidden(isHidden: boolean = true): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-hidden': 'true' | 'false' }`}),` (defaults to `,c.jsx(n.code,{children:`true`}),` for decorative elements).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`invalid(isInvalid: AriaList['aria-invalid'] = true): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-invalid': 'true' | 'grammar' | 'spelling' }`}),` when active, or `,c.jsx(n.code,{children:`{}`}),` when `,c.jsx(n.code,{children:`false`}),` or `,c.jsx(n.code,{children:`'false'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`multiselectable(isMultiselectable?: boolean): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-multiselectable': 'true' | 'false' }`}),` for multi-select containers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pressed(isPressed?: AriaList['aria-pressed']): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-pressed': 'true' | 'false' | 'mixed' }`}),` for toggle buttons.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly(isReadonly: boolean = true): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-readonly': 'true' }`}),` when `,c.jsx(n.code,{children:`isReadonly`}),` is `,c.jsx(n.code,{children:`true`}),`, or `,c.jsx(n.code,{children:`{}`}),` when `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected(isSelected?: boolean | null): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-selected': 'true' | 'false' }`}),` when `,c.jsx(n.code,{children:`isSelected`}),` is neither `,c.jsx(n.code,{children:`undefined`}),` nor `,c.jsx(n.code,{children:`null`}),`, or `,c.jsx(n.code,{children:`{}`}),` when `,c.jsx(n.code,{children:`undefined`}),` or `,c.jsx(n.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`relationships-live-regions--orientation`,children:`Relationships, Live Regions & Orientation`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activedescendant(id?: string): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-activedescendant': id }`}),` when non-empty, or `,c.jsx(n.code,{children:`{}`}),` otherwise.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controls(controls?: string): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-controls': controls }`}),` when non-empty, or `,c.jsx(n.code,{children:`{}`}),` otherwise.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`current(value?: AriaList['aria-current']): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-current': value }`}),` for non-empty token strings (`,c.jsx(n.code,{children:`'page'`}),`, `,c.jsx(n.code,{children:`'step'`}),`, etc.) or `,c.jsx(n.code,{children:`'true'`}),`/`,c.jsx(n.code,{children:`'false'`}),` for boolean/`,c.jsx(n.code,{children:`undefined`}),` values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`haspopup(haspopup?: AriaList['aria-haspopup']): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-haspopup': 'true' | popupType }`}),` when active, or `,c.jsx(n.code,{children:`{}`}),` when `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`'false'`}),`, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`autocomplete(value?: AriaList['aria-autocomplete']): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-autocomplete': value }`}),`, describing whether typing triggers suggestions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`live(live?: AriaList['aria-live']): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-live': live }`}),` (`,c.jsx(n.code,{children:`'off' | 'polite' | 'assertive'`}),`) when defined, or `,c.jsx(n.code,{children:`{}`}),` otherwise.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`orientation(orientation?: AriaList['aria-orientation']): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-orientation': orientation }`}),` (`,c.jsx(n.code,{children:`'horizontal' | 'vertical' | 'undefined'`}),`) when defined, or `,c.jsx(n.code,{children:`{}`}),` otherwise.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sort(sortDir?: AriaList['aria-sort'] | (string & {})): AriaList`}),` — Returns `,c.jsx(n.code,{children:`{ 'aria-sort': sortDir }`}),` when non-empty, or `,c.jsx(n.code,{children:`{}`}),` otherwise.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`composite-helpers`,children:`Composite Helpers`}),`
`,c.jsx(n.h4,{id:`control`,children:c.jsx(n.code,{children:`control`})}),`
`,c.jsxs(n.p,{children:[`Generates a composite ARIA attribute object (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`aria-controls`}),`, `,c.jsx(n.code,{children:`aria-haspopup`}),`, `,c.jsx(n.code,{children:`aria-expanded`}),`) for interactive trigger controls.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — Trigger element identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controls?: string`}),` — Identifier of the controlled popup or panel element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`haspopup?: AriaList['aria-haspopup']`}),` — Popup type (`,c.jsx(n.code,{children:`'menu'`}),`, `,c.jsx(n.code,{children:`'dialog'`}),`, `,c.jsx(n.code,{children:`'listbox'`}),`, etc.) or boolean.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`expanded?: boolean`}),` — Whether the controlled element is currently expanded.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AriaList`}),` — Composite ARIA attribute record.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AriaStaticInclude } from '@dxtmisha/constructor'

const triggerAria = AriaStaticInclude.control(
  'menu-trigger',
  'menu-panel',
  'menu',
  true
)
// { id: 'menu-trigger', 'aria-controls': 'menu-panel', 'aria-haspopup': 'menu', 'aria-expanded': 'true' }
`})}),`
`,c.jsx(n.h4,{id:`ariamodal`,children:c.jsx(n.code,{children:`ariaModal`})}),`
`,c.jsxs(n.p,{children:[`Returns `,c.jsx(n.code,{children:`{ 'aria-modal': 'true' }`}),` when `,c.jsx(n.code,{children:`isModal`}),` is `,c.jsx(n.code,{children:`true`}),`, or `,c.jsx(n.code,{children:`{}`}),` when `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isModal: boolean = true`}),` — Whether the dialog restricts interaction to its contents.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AriaList`}),` — ARIA modal attribute record.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const modalAttr = AriaStaticInclude.ariaModal(true)
// { 'aria-modal': 'true' }
`})}),`
`,c.jsx(n.h4,{id:`modal`,children:c.jsx(n.code,{children:`modal`})}),`
`,c.jsxs(n.p,{children:[`Generates a composite ARIA attribute object (`,c.jsx(n.code,{children:`aria-modal`}),`, `,c.jsx(n.code,{children:`aria-labelledby`}),`, `,c.jsx(n.code,{children:`aria-describedby`}),`) for modal windows and dialog regions.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isModal: boolean = true`}),` — Whether the window is modal.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ariaLabelledby?: string`}),` — Identifier of the title element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ariaDescribedby?: string`}),` — Identifier of the description element.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AriaList`}),` — Composite ARIA modal attribute record.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const dialogAria = AriaStaticInclude.modal(
  true,
  'dialog-title',
  'dialog-description'
)
// { 'aria-modal': 'true', 'aria-labelledby': 'dialog-title', 'aria-describedby': 'dialog-description' }
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`arialist`,children:`AriaList`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-label'?: string`}),` — Accessible name string for the element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-labelledby'?: string`}),` — Identifier of the labeling element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-describedby'?: string`}),` — Identifier of the describing element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-controls'?: string`}),` — Identifier of the controlled element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-expanded'?: AriaTrueOrFalse`}),` — Expanded/collapsed state of a controlled element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-haspopup'?: AriaTrueOrFalse | 'dialog' | 'menu' | 'listbox' | 'tree' | 'grid'`}),` — Type of popup triggered by the element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-modal'?: AriaTrueOrFalse`}),` — Modal dialog indicator.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'role'?: RoleType`}),` — Semantic ARIA role of the element.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-architecture`,children:`Usage Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AriaStaticInclude`}),` is designed to be composed inside a constructor's `,c.jsx(n.code,{children:`get aria(): AriaList`}),` getter alongside dynamic `,c.jsx(n.code,{children:`Include`}),` classes:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AriaStaticInclude, type AriaList } from '@dxtmisha/constructor'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};