import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/TeleportInclude - SSR-Aware Teleport Rendering Helper`}),`
`,c.jsx(t.h1,{id:`teleportinclude-class`,children:`TeleportInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`TeleportInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` manages Vue `,c.jsx(t.code,{children:`<Teleport>`}),` target resolution, SSR-friendly injection via `,c.jsx(t.code,{children:`__ui-teleport-ssr-body__`}),`, DOM target element matching, and virtual DOM rendering for overlay components (`,c.jsx(t.code,{children:`Window`}),`, `,c.jsx(t.code,{children:`Tooltip`}),`, `,c.jsx(t.code,{children:`Snackbar`}),`, `,c.jsx(t.code,{children:`MotionTransform`}),`).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Target Injection`}),` — reads the `,c.jsx(t.code,{children:`__ui-teleport-ssr-body__`}),` injection key when instantiated inside a Vue component setup, routing default `,c.jsx(t.code,{children:`'body'`}),` teleports to a shared SSR container (such as `,c.jsx(t.code,{children:`'#teleports'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Non-Empty Selector Fallbacks`}),` — trims resolved targets and falls back safely to `,c.jsx(t.code,{children:`'body'`}),` whenever a default or injected target is empty, whitespace-only, or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Flexible `,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),` Support`]}),` — accepts raw CSS selector strings, Vue `,c.jsx(t.code,{children:`Ref`}),`/`,c.jsx(t.code,{children:`ComputedRef`}),`, or getter functions for both default and injected targets.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-Safe Target Matching`}),` — verifies whether a given DOM element matches the active teleport target via `,c.jsx(t.code,{children:`isTeleportElement()`}),`, guarding against nullish inputs and SSR `,c.jsx(t.code,{children:`undefined`}),` results.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Non-Destructive Teleport Rendering`}),` — wraps non-empty children (including numeric `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`'0'`}),`, and `,c.jsx(t.code,{children:`'false'`}),`) in a Vue `,c.jsx(t.code,{children:`<Teleport>`}),` VNode while supporting explicit `,c.jsx(t.code,{children:`key`}),` and `,c.jsx(t.code,{children:`to`}),` prop overrides without allowing `,c.jsx(t.code,{children:`undefined`}),` or empty strings to clobber defaults.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes the teleport helper with an optional default target selector, ref, or getter and captures any provided SSR target via Vue `,c.jsx(t.code,{children:`inject`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toDefault?: RefOrNormalOrFunction<string | undefined>`}),` — Default teleport target selector, `,c.jsx(t.code,{children:`Ref`}),`, or getter (defaults to `,c.jsx(t.code,{children:`'body'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`TeleportInclude`}),` — Initialized teleport helper instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { TeleportInclude } from '@dxtmisha/constructor'

const teleport = new TeleportInclude('#modals')
`})}),`
`,c.jsx(t.h3,{id:`target-resolution--checks`,children:`Target Resolution & Checks`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get to(): string`}),` — Resolves the active teleport target selector; when `,c.jsx(t.code,{children:`toDefault`}),` resolves to `,c.jsx(t.code,{children:`'body'`}),` or empty, returns the injected SSR target (or `,c.jsx(t.code,{children:`'body'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTeleportElement(element?: Element | null): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` if `,c.jsx(t.code,{children:`element`}),` is non-null and matches the DOM element resolved by `,c.jsx(t.code,{children:`domQuerySelector(this.to)`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`rendering`,children:`Rendering`}),`
`,c.jsx(t.h4,{id:`render`,children:c.jsx(t.code,{children:`render`})}),`
`,c.jsxs(t.p,{children:[`Renders a Vue `,c.jsx(t.code,{children:`<Teleport>`}),` VNode wrapping `,c.jsx(t.code,{children:`slotsChildren`}),` when content is present (`,c.jsx(t.code,{children:`0`}),`, strings, VNodes, non-empty arrays, or slot objects), or returns `,c.jsx(t.code,{children:`[]`}),` for empty/nullish/false content.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slotsChildren?: RawChildren | RawSlots`}),` — Inner content to render inside `,c.jsx(t.code,{children:`<Teleport>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: ConstrBind`}),` — Additional props forwarded to `,c.jsx(t.code,{children:`<Teleport>`}),` (e.g., `,c.jsx(t.code,{children:`{ disabled: true }`}),`, custom `,c.jsx(t.code,{children:`key`}),`, or `,c.jsx(t.code,{children:`to`}),` override). Defaults to `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`VNode[]`}),` — Array containing the `,c.jsx(t.code,{children:`<Teleport>`}),` VNode, or an empty array.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nodes = teleport.render(
  h('div', { class: 'overlay' }, 'Content'),
  { disabled: !isOpen.value }
)
`})}),`
`,c.jsx(t.h2,{id:`ssr-injection-architecture`,children:`SSR Injection Architecture`}),`
`,c.jsxs(t.p,{children:[`In Nitro/SSR applications (e.g., `,c.jsx(t.code,{children:`@dxtmisha/nitro-basic`}),`), `,c.jsx(t.code,{children:`uiCreateApp`}),` provides the shared SSR teleport target via `,c.jsx(t.code,{children:`app.provide('__ui-teleport-ssr-body__', '#teleports')`}),`. Overlay constructors register `,c.jsx(t.code,{children:`TeleportInclude`}),` in `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` (and eagerly instantiate it during `,c.jsx(t.code,{children:`setup()`}),` when needed so Vue `,c.jsx(t.code,{children:`inject()`}),` captures the application context):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { TeleportInclude } from '@dxtmisha/constructor'

export class CustomOverlay extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    teleport: {
      item: TeleportInclude
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};