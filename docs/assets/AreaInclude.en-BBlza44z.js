import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/AreaInclude - Layout Area Context Provider`}),`
`,c.jsx(n.h1,{id:`areainclude-class`,children:`AreaInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AreaInclude`}),` class is a `,c.jsx(n.strong,{children:`Dependency Injection Helper Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` designed to manage a component's layout area value and provide it reactively to descendant components via Vue's `,c.jsx(n.code,{children:`provide/inject`}),` mechanism.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Synchronous Context Registration`}),` — invokes `,c.jsx(n.code,{children:`setAreaValue(this.value)`}),` immediately during `,c.jsx(n.code,{children:`setup()`}),`, even when `,c.jsx(n.code,{children:`props.area`}),` is initially `,c.jsx(n.code,{children:`undefined`}),`, ensuring reactive updates remain observable later.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Reactive Synchronization`}),` — tracks `,c.jsx(n.code,{children:`props.area`}),` changes via Vue `,c.jsx(n.code,{children:`watch`}),` and updates the provided `,c.jsx(n.code,{children:`Ref<string | undefined>`}),` in place without re-calling `,c.jsx(n.code,{children:`provide`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ancestor Fallback Support`}),` — pairs with `,c.jsx(n.code,{children:`getAreaValue()`}),` (`,c.jsx(n.code,{children:`getInjectNearest`}),`), allowing nested components with `,c.jsx(n.code,{children:`area: undefined`}),` to fall back to the nearest enclosing ancestor's area.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`DI Orchestrator Integration`}),` — integrates into `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` subclasses via `,c.jsx(n.code,{children:`constructorItems`}),` and supports constructor overrides for testing and customization.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism`}),` — relies exclusively on Vue component-scoped `,c.jsx(n.code,{children:`ref`}),`, `,c.jsx(n.code,{children:`provide`}),`, and `,c.jsx(n.code,{children:`watch`}),`, ensuring strict isolation across concurrent server-side renders.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes the reactive area reference from `,c.jsx(n.code,{children:`props.area`}),`, registers it in the Vue injection context via `,c.jsx(n.code,{children:`setAreaValue`}),`, and subscribes to reactive `,c.jsx(n.code,{children:`props.area`}),` updates. Must be instantiated synchronously during a component's `,c.jsx(n.code,{children:`setup()`}),` phase.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<AreaPropsInclude>`}),` — Component props object containing the optional `,c.jsx(n.code,{children:`area`}),` identifier.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AreaInclude`}),` — The initialized area manager instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { defineComponent } from 'vue'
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
`,c.jsx(n.h3,{id:`lifecycle`,children:`Lifecycle`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`destroy(): void`}),` — Stops the reactive `,c.jsx(n.code,{children:`props.area`}),` watcher and clears the stored `,c.jsx(n.code,{children:`WatchStopHandle`}),` reference. Safe to call multiple times.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`areapropsinclude`,children:`AreaPropsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`area?: string`}),` — Optional layout area identifier passed down to descendant components.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`injection-architecture`,children:`Injection Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AreaInclude`}),` acts as the reactive bridge between component props and `,c.jsx(n.code,{children:`setAreaValue`}),`:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Initialization (`,c.jsx(n.code,{children:`setup()`}),`)`]}),`: Sets the internal `,c.jsx(n.code,{children:`protected readonly value: Ref<string | undefined>`}),` via `,c.jsx(n.code,{children:`updateValue()`}),`, calls `,c.jsx(n.code,{children:`setAreaValue(this.value)`}),` (`,c.jsx(n.code,{children:`provide(AREA_PROP_NAME, this.value)`}),`), and attaches `,c.jsx(n.code,{children:`watch(() => props.area, this.updateValue)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Eager Instantiation in Orchestrators`}),`: `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` subclasses (`,c.jsx(n.code,{children:`Header`}),`, `,c.jsx(n.code,{children:`Block`}),`, `,c.jsx(n.code,{children:`Actions`}),`, `,c.jsx(n.code,{children:`Section`}),`, `,c.jsx(n.code,{children:`Container`}),`, `,c.jsx(n.code,{children:`SnackbarItem`}),`, etc.) instantiate `,c.jsx(n.code,{children:`AreaInclude`}),` eagerly in their constructor via `,c.jsx(n.code,{children:`this.i('area')`}),` without `,c.jsx(n.code,{children:`canCreate`}),`, because Vue requires `,c.jsx(n.code,{children:`provide()`}),` to run synchronously during `,c.jsx(n.code,{children:`setup()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fallback vs. Override`}),`: When `,c.jsx(n.code,{children:`props.area`}),` is `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`getAreaValue()`}),` skips the `,c.jsx(n.code,{children:`undefined`}),` reference and resolves the nearest ancestor area; when `,c.jsx(n.code,{children:`props.area`}),` becomes a string (including `,c.jsx(n.code,{children:`''`}),`), it immediately overrides the context for all descendants.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};