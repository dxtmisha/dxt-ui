import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/EnabledInclude - Interactive Activity & Availability State`}),`
`,c.jsx(n.h1,{id:`enabledinclude-class`,children:`EnabledInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`EnabledInclude`}),` class is a `,c.jsx(n.strong,{children:`Utility Inclusion Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` designed to centralize interactive availability checks across components. It combines `,c.jsx(n.code,{children:`disabled`}),`, `,c.jsx(n.code,{children:`readonly`}),`, optional `,c.jsx(n.code,{children:`dynamic`}),` state, and lazy `,c.jsx(n.code,{children:`ProgressInclude`}),` loading states into unified getters and WAI-ARIA bindings.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Availability Resolution`}),` — `,c.jsx(n.code,{children:`isEnabled`}),` evaluates `,c.jsx(n.code,{children:`disabled`}),`, `,c.jsx(n.code,{children:`readonly`}),`, lazy `,c.jsx(n.code,{children:`progress?.()?.is`}),`, and `,c.jsx(n.code,{children:`isDynamic`}),` with short-circuiting so the progress resolver is skipped when already disabled or read-only.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Mode Guard`}),` — `,c.jsx(n.code,{children:`isDynamic`}),` distinguishes omitted `,c.jsx(n.code,{children:`dynamic`}),` keys (enabled by default) from explicit `,c.jsx(n.code,{children:`dynamic`}),` props (`,c.jsx(n.code,{children:`false`}),` or `,c.jsx(n.code,{children:`undefined`}),` disables interactivity).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`WAI-ARIA Integration`}),` — `,c.jsx(n.code,{children:`aria`}),` delegates to `,c.jsx(n.code,{children:`AriaStaticInclude.disabled(!this.isEnabled)`}),`, returning `,c.jsx(n.code,{children:`{ 'aria-disabled': 'true' }`}),` when inactive or `,c.jsx(n.code,{children:`{}`}),` when interactive.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Attribute Binding Helper`}),` — `,c.jsx(n.code,{children:`isDisabledOrUndefined`}),` returns `,c.jsx(n.code,{children:`true`}),` when disabled and `,c.jsx(n.code,{children:`undefined`}),` otherwise, preventing false `,c.jsx(n.code,{children:`disabled="false"`}),` DOM attributes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism`}),` — relies strictly on pure property lookups and `,c.jsx(n.code,{children:`AriaStaticInclude`}),` with zero browser global dependencies.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes the interactive availability manager with component properties and an optional lazy callback returning the component's `,c.jsx(n.code,{children:`ProgressInclude`}),` instance.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: EnabledProps & { dynamic?: boolean }`}),` — Reactive component properties containing `,c.jsx(n.code,{children:`disabled`}),`, `,c.jsx(n.code,{children:`readonly`}),`, and optional `,c.jsx(n.code,{children:`dynamic`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`progress?: () => ProgressInclude | undefined`}),` — Optional lazy getter returning the active `,c.jsx(n.code,{children:`ProgressInclude`}),` helper.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`EnabledInclude`}),` — Initialized interactive state manager instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { EnabledInclude } from '@dxtmisha/constructor'

const enabled = new EnabledInclude(
  props,
  () => callInstance('progress', item => item)
)
`})}),`
`,c.jsx(n.h3,{id:`public-properties`,children:`Public Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get aria(): AriaList`}),` — Returns `,c.jsx(n.code,{children:`AriaStaticInclude.disabled(!this.isEnabled)`}),` (`,c.jsx(n.code,{children:`{ 'aria-disabled': 'true' }`}),` when inactive, or `,c.jsx(n.code,{children:`{}`}),` when active).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get isDisabled(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` if `,c.jsx(n.code,{children:`props.disabled`}),` is truthy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get isDisabledOrUndefined(): boolean | undefined`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when `,c.jsx(n.code,{children:`isDisabled`}),` is `,c.jsx(n.code,{children:`true`}),`, or `,c.jsx(n.code,{children:`undefined`}),` otherwise for clean HTML attribute binding.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get isDynamic(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when `,c.jsx(n.code,{children:`'dynamic'`}),` is absent from `,c.jsx(n.code,{children:`props`}),`, or when `,c.jsx(n.code,{children:`props.dynamic`}),` is truthy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get isEnabled(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` only when `,c.jsx(n.code,{children:`!props.disabled`}),`, `,c.jsx(n.code,{children:`!props.readonly`}),`, `,c.jsx(n.code,{children:`!progress?.()?.is`}),`, and `,c.jsx(n.code,{children:`isDynamic`}),` are all satisfied.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get isReadonly(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` if `,c.jsx(n.code,{children:`props.readonly`}),` is truthy.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`enabledprops`,children:`EnabledProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly?: boolean`}),` — Marks the component as read-only (not interactive via `,c.jsx(n.code,{children:`isEnabled`}),`, without setting `,c.jsx(n.code,{children:`isDisabled`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disabled?: boolean`}),` — Marks the component as disabled.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`EnabledInclude`}),` is typically registered in `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` `,c.jsx(n.code,{children:`constructorItems`}),` and shared with interaction helpers such as `,c.jsx(n.code,{children:`EventClickInclude`}),` and `,c.jsx(n.code,{children:`RippleInclude`}),` via callbacks:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};