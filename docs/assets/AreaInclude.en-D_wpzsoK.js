import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/AreaInclude - Layout Area Context Provider`}),`
`,c.jsx(t.h1,{id:`areainclude-class`,children:`AreaInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AreaInclude`}),` class is a `,c.jsx(t.strong,{children:`Dependency Injection Helper Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` designed to manage a component's layout area value and provide it reactively to descendant components via Vue's `,c.jsx(t.code,{children:`provide/inject`}),` mechanism.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Synchronous Context Registration`}),` — invokes `,c.jsx(t.code,{children:`setAreaValue(this.value)`}),` immediately during `,c.jsx(t.code,{children:`setup()`}),`, even when `,c.jsx(t.code,{children:`props.area`}),` is initially `,c.jsx(t.code,{children:`undefined`}),`, ensuring reactive updates remain observable later.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Reactive Synchronization`}),` — tracks `,c.jsx(t.code,{children:`props.area`}),` changes via Vue `,c.jsx(t.code,{children:`watch`}),` and updates the provided `,c.jsx(t.code,{children:`Ref<string | undefined>`}),` in place without re-calling `,c.jsx(t.code,{children:`provide`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ancestor Fallback Support`}),` — pairs with `,c.jsx(t.code,{children:`getAreaValue()`}),` (`,c.jsx(t.code,{children:`getInjectNearest`}),`), allowing nested components with `,c.jsx(t.code,{children:`area: undefined`}),` to fall back to the nearest enclosing ancestor's area.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`DI Orchestrator Integration`}),` — integrates into `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` subclasses via `,c.jsx(t.code,{children:`constructorItems`}),` and supports constructor overrides for testing and customization.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism`}),` — relies exclusively on Vue component-scoped `,c.jsx(t.code,{children:`ref`}),`, `,c.jsx(t.code,{children:`provide`}),`, and `,c.jsx(t.code,{children:`watch`}),`, ensuring strict isolation across concurrent server-side renders.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes the reactive area reference from `,c.jsx(t.code,{children:`props.area`}),`, registers it in the Vue injection context via `,c.jsx(t.code,{children:`setAreaValue`}),`, and subscribes to reactive `,c.jsx(t.code,{children:`props.area`}),` updates. Must be instantiated synchronously during a component's `,c.jsx(t.code,{children:`setup()`}),` phase.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<AreaPropsInclude>`}),` — Component props object containing the optional `,c.jsx(t.code,{children:`area`}),` identifier.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AreaInclude`}),` — The initialized area manager instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { defineComponent } from 'vue'
import { AreaInclude, type AreaPropsInclude } from '@dxtmisha/constructor'

export default defineComponent({
  props: {
    area: String
  },
  setup(props: Readonly<AreaPropsInclude>) {
    new AreaInclude(props)
    return () => null
  }
})
`})}),`
`,c.jsx(t.h3,{id:`lifecycle`,children:`Lifecycle`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroy(): void`}),` — Stops the reactive `,c.jsx(t.code,{children:`props.area`}),` watcher and clears the stored `,c.jsx(t.code,{children:`WatchStopHandle`}),` reference. Safe to call multiple times.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`areapropsinclude`,children:`AreaPropsInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`area?: string`}),` — Optional layout area identifier passed down to descendant components.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`injection-architecture`,children:`Injection Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AreaInclude`}),` acts as the reactive bridge between component props and `,c.jsx(t.code,{children:`setAreaValue`}),`:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Initialization (`,c.jsx(t.code,{children:`setup()`}),`)`]}),`: Sets the internal `,c.jsx(t.code,{children:`protected readonly value: Ref<string | undefined>`}),` via `,c.jsx(t.code,{children:`updateValue()`}),`, calls `,c.jsx(t.code,{children:`setAreaValue(this.value)`}),` (`,c.jsx(t.code,{children:`provide(AREA_PROP_NAME, this.value)`}),`), and attaches `,c.jsx(t.code,{children:`watch(() => props.area, this.updateValue)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Eager Instantiation in Orchestrators`}),`: `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` subclasses (`,c.jsx(t.code,{children:`Header`}),`, `,c.jsx(t.code,{children:`Block`}),`, `,c.jsx(t.code,{children:`Actions`}),`, `,c.jsx(t.code,{children:`Section`}),`, `,c.jsx(t.code,{children:`Container`}),`, `,c.jsx(t.code,{children:`SnackbarItem`}),`, etc.) instantiate `,c.jsx(t.code,{children:`AreaInclude`}),` eagerly in their constructor via `,c.jsx(t.code,{children:`this.i('area')`}),` without `,c.jsx(t.code,{children:`canCreate`}),`, because Vue requires `,c.jsx(t.code,{children:`provide()`}),` to run synchronously during `,c.jsx(t.code,{children:`setup()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fallback vs. Override`}),`: When `,c.jsx(t.code,{children:`props.area`}),` is `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`getAreaValue()`}),` skips the `,c.jsx(t.code,{children:`undefined`}),` reference and resolves the nearest ancestor area; when `,c.jsx(t.code,{children:`props.area`}),` becomes a string (including `,c.jsx(t.code,{children:`''`}),`), it immediately overrides the context for all descendants.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'
import { AreaInclude } from '@dxtmisha/constructor'

export class CustomBlock extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    area: {
      item: AreaInclude,
      parameters: () => [this.props]
    }
  }

  constructor(...args) {
    super(...args)
    this.i('area')
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};