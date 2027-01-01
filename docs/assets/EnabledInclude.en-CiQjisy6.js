import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/EnabledInclude - Interactive Activity & Availability State`}),`
`,c.jsx(t.h1,{id:`enabledinclude-class`,children:`EnabledInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`EnabledInclude`}),` class is a `,c.jsx(t.strong,{children:`Utility Inclusion Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` designed to centralize interactive availability checks across components. It combines `,c.jsx(t.code,{children:`disabled`}),`, `,c.jsx(t.code,{children:`readonly`}),`, optional `,c.jsx(t.code,{children:`dynamic`}),` state, and lazy `,c.jsx(t.code,{children:`ProgressInclude`}),` loading states into unified getters and WAI-ARIA bindings.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Availability Resolution`}),` — `,c.jsx(t.code,{children:`isEnabled`}),` evaluates `,c.jsx(t.code,{children:`disabled`}),`, `,c.jsx(t.code,{children:`readonly`}),`, lazy `,c.jsx(t.code,{children:`progress?.()?.is`}),`, and `,c.jsx(t.code,{children:`isDynamic`}),` with short-circuiting so the progress resolver is skipped when already disabled or read-only.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Mode Guard`}),` — `,c.jsx(t.code,{children:`isDynamic`}),` distinguishes omitted `,c.jsx(t.code,{children:`dynamic`}),` keys (enabled by default) from explicit `,c.jsx(t.code,{children:`dynamic`}),` props (`,c.jsx(t.code,{children:`false`}),` or `,c.jsx(t.code,{children:`undefined`}),` disables interactivity).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`WAI-ARIA Integration`}),` — `,c.jsx(t.code,{children:`aria`}),` delegates to `,c.jsx(t.code,{children:`AriaStaticInclude.disabled(!this.isEnabled)`}),`, returning `,c.jsx(t.code,{children:`{ 'aria-disabled': 'true' }`}),` when inactive or `,c.jsx(t.code,{children:`{}`}),` when interactive.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Attribute Binding Helper`}),` — `,c.jsx(t.code,{children:`isDisabledOrUndefined`}),` returns `,c.jsx(t.code,{children:`true`}),` when disabled and `,c.jsx(t.code,{children:`undefined`}),` otherwise, preventing false `,c.jsx(t.code,{children:`disabled="false"`}),` DOM attributes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism`}),` — relies strictly on pure property lookups and `,c.jsx(t.code,{children:`AriaStaticInclude`}),` with zero browser global dependencies.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes the interactive availability manager with component properties and an optional lazy callback returning the component's `,c.jsx(t.code,{children:`ProgressInclude`}),` instance.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: EnabledProps & { dynamic?: boolean }`}),` — Reactive component properties containing `,c.jsx(t.code,{children:`disabled`}),`, `,c.jsx(t.code,{children:`readonly`}),`, and optional `,c.jsx(t.code,{children:`dynamic`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`progress?: () => ProgressInclude | undefined`}),` — Optional lazy getter returning the active `,c.jsx(t.code,{children:`ProgressInclude`}),` helper.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`EnabledInclude`}),` — Initialized interactive state manager instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { EnabledInclude } from '@dxtmisha/constructor'

const enabled = new EnabledInclude(
  props,
  () => callInstance('progress', item => item)
)
`})}),`
`,c.jsx(t.h3,{id:`public-properties`,children:`Public Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get aria(): AriaList`}),` — Returns `,c.jsx(t.code,{children:`AriaStaticInclude.disabled(!this.isEnabled)`}),` (`,c.jsx(t.code,{children:`{ 'aria-disabled': 'true' }`}),` when inactive, or `,c.jsx(t.code,{children:`{}`}),` when active).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get isDisabled(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` if `,c.jsx(t.code,{children:`props.disabled`}),` is truthy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get isDisabledOrUndefined(): boolean | undefined`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when `,c.jsx(t.code,{children:`isDisabled`}),` is `,c.jsx(t.code,{children:`true`}),`, or `,c.jsx(t.code,{children:`undefined`}),` otherwise for clean HTML attribute binding.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get isDynamic(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when `,c.jsx(t.code,{children:`'dynamic'`}),` is absent from `,c.jsx(t.code,{children:`props`}),`, or when `,c.jsx(t.code,{children:`props.dynamic`}),` is truthy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get isEnabled(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` only when `,c.jsx(t.code,{children:`!props.disabled`}),`, `,c.jsx(t.code,{children:`!props.readonly`}),`, `,c.jsx(t.code,{children:`!progress?.()?.is`}),`, and `,c.jsx(t.code,{children:`isDynamic`}),` are all satisfied.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get isReadonly(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` if `,c.jsx(t.code,{children:`props.readonly`}),` is truthy.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`enabledprops`,children:`EnabledProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly?: boolean`}),` — Marks the component as read-only (not interactive via `,c.jsx(t.code,{children:`isEnabled`}),`, without setting `,c.jsx(t.code,{children:`isDisabled`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disabled?: boolean`}),` — Marks the component as disabled.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`EnabledInclude`}),` is typically registered in `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` `,c.jsx(t.code,{children:`constructorItems`}),` and shared with interaction helpers such as `,c.jsx(t.code,{children:`EventClickInclude`}),` and `,c.jsx(t.code,{children:`RippleInclude`}),` via callbacks:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { EnabledInclude, EventClickInclude, RippleInclude } from '@dxtmisha/constructor'

export class CustomButton extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    enabled: {
      item: EnabledInclude,
      parameters: () => [
        this.props,
        () => this.callInstance('progress', item => item)
      ]
    },
    event: {
      item: EventClickInclude,
      parameters: () => [
        this.props,
        () => this.i('enabled'),
        this.emits
      ]
    },
    ripple: {
      item: RippleInclude,
      canCreate: () => RippleInclude.is(this.props),
      parameters: () => [
        this.naming,
        () => this.i('enabled'),
        this.components
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};