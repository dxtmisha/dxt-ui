import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/TeleportInclude - SSR-Aware Teleport Rendering Helper`}),`
`,c.jsx(n.h1,{id:`teleportinclude-class`,children:`TeleportInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`TeleportInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` manages Vue `,c.jsx(n.code,{children:`<Teleport>`}),` target resolution, SSR-friendly injection via `,c.jsx(n.code,{children:`__ui-teleport-ssr-body__`}),`, DOM target element matching, and virtual DOM rendering for overlay components (`,c.jsx(n.code,{children:`Window`}),`, `,c.jsx(n.code,{children:`Tooltip`}),`, `,c.jsx(n.code,{children:`Snackbar`}),`, `,c.jsx(n.code,{children:`MotionTransform`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Target Injection`}),` — reads the `,c.jsx(n.code,{children:`__ui-teleport-ssr-body__`}),` injection key when instantiated inside a Vue component setup, routing default `,c.jsx(n.code,{children:`'body'`}),` teleports to a shared SSR container (such as `,c.jsx(n.code,{children:`'#teleports'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Non-Empty Selector Fallbacks`}),` — trims resolved targets and falls back safely to `,c.jsx(n.code,{children:`'body'`}),` whenever a default or injected target is empty, whitespace-only, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Flexible `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),` Support`]}),` — accepts raw CSS selector strings, Vue `,c.jsx(n.code,{children:`Ref`}),`/`,c.jsx(n.code,{children:`ComputedRef`}),`, or getter functions for both default and injected targets.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-Safe Target Matching`}),` — verifies whether a given DOM element matches the active teleport target via `,c.jsx(n.code,{children:`isTeleportElement()`}),`, guarding against nullish inputs and SSR `,c.jsx(n.code,{children:`undefined`}),` results.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Non-Destructive Teleport Rendering`}),` — wraps non-empty children (including numeric `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`'0'`}),`, and `,c.jsx(n.code,{children:`'false'`}),`) in a Vue `,c.jsx(n.code,{children:`<Teleport>`}),` VNode while supporting explicit `,c.jsx(n.code,{children:`key`}),` and `,c.jsx(n.code,{children:`to`}),` prop overrides without allowing `,c.jsx(n.code,{children:`undefined`}),` or empty strings to clobber defaults.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes the teleport helper with an optional default target selector, ref, or getter and captures any provided SSR target via Vue `,c.jsx(n.code,{children:`inject`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toDefault?: RefOrNormalOrFunction<string | undefined>`}),` — Default teleport target selector, `,c.jsx(n.code,{children:`Ref`}),`, or getter (defaults to `,c.jsx(n.code,{children:`'body'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`TeleportInclude`}),` — Initialized teleport helper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { TeleportInclude } from '@dxtmisha/constructor'

const teleport = new TeleportInclude('#modals')
`})}),`
`,c.jsx(n.h3,{id:`target-resolution--checks`,children:`Target Resolution & Checks`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get to(): string`}),` — Resolves the active teleport target selector; when `,c.jsx(n.code,{children:`toDefault`}),` resolves to `,c.jsx(n.code,{children:`'body'`}),` or empty, returns the injected SSR target (or `,c.jsx(n.code,{children:`'body'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTeleportElement(element?: Element | null): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` if `,c.jsx(n.code,{children:`element`}),` is non-null and matches the DOM element resolved by `,c.jsx(n.code,{children:`domQuerySelector(this.to)`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`rendering`,children:`Rendering`}),`
`,c.jsx(n.h4,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsxs(n.p,{children:[`Renders a Vue `,c.jsx(n.code,{children:`<Teleport>`}),` VNode wrapping `,c.jsx(n.code,{children:`slotsChildren`}),` when content is present (`,c.jsx(n.code,{children:`0`}),`, strings, VNodes, non-empty arrays, or slot objects), or returns `,c.jsx(n.code,{children:`[]`}),` for empty/nullish/false content.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slotsChildren?: RawChildren | RawSlots`}),` — Inner content to render inside `,c.jsx(n.code,{children:`<Teleport>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: ConstrBind`}),` — Additional props forwarded to `,c.jsx(n.code,{children:`<Teleport>`}),` (e.g., `,c.jsx(n.code,{children:`{ disabled: true }`}),`, custom `,c.jsx(n.code,{children:`key`}),`, or `,c.jsx(n.code,{children:`to`}),` override). Defaults to `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`VNode[]`}),` — Array containing the `,c.jsx(n.code,{children:`<Teleport>`}),` VNode, or an empty array.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes = teleport.render(
  h('div', { class: 'overlay' }, 'Content'),
  { disabled: !isOpen.value }
)
`})}),`
`,c.jsx(n.h2,{id:`ssr-injection-architecture`,children:`SSR Injection Architecture`}),`
`,c.jsxs(n.p,{children:[`In Nitro/SSR applications (e.g., `,c.jsx(n.code,{children:`@dxtmisha/nitro-basic`}),`), `,c.jsx(n.code,{children:`uiCreateApp`}),` provides the shared SSR teleport target via `,c.jsx(n.code,{children:`app.provide('__ui-teleport-ssr-body__', '#teleports')`}),`. Overlay constructors register `,c.jsx(n.code,{children:`TeleportInclude`}),` in `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` (and eagerly instantiate it during `,c.jsx(n.code,{children:`setup()`}),` when needed so Vue `,c.jsx(n.code,{children:`inject()`}),` captures the application context):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { TeleportInclude } from '@dxtmisha/constructor'

export class CustomOverlay extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    teleport: {
      item: TeleportInclude
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};