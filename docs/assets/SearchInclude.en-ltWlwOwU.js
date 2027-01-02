import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/SearchInclude - Reactive List Search Helper`}),`
`,c.jsx(t.h1,{id:`searchinclude-class`,children:`SearchInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`SearchInclude<T extends SearchItem = SearchItem>`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` wraps `,c.jsx(t.code,{children:`useSearchRef`}),` from `,c.jsx(t.code,{children:`@dxtmisha/functional`}),` to provide reactive client-side list filtering, column resolution (`,c.jsx(t.code,{children:`props.searchColumns`}),` with fallback `,c.jsx(t.code,{children:`columns`}),`), optional debounced search (`,c.jsx(t.code,{children:`searchOptions`}),`), and formatted match output (`,c.jsx(t.code,{children:`SearchFormatList`}),`).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Powered by `,c.jsx(t.code,{children:`useSearchRef`})]}),` — delegates regex escaping, debounce (`,c.jsx(t.code,{children:`delay`}),`), minimum query threshold (`,c.jsx(t.code,{children:`limit`}),`), and result formatting cleanly without duplicating search logic.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Reactive `,c.jsx(t.code,{children:`toRef`}),` Tracking`]}),` — binds `,c.jsx(t.code,{children:`toRef(props, 'search', '')`}),` so queries remain reactive even when `,c.jsx(t.code,{children:`search`}),` is initially omitted from reactive props, and safely handles frozen plain objects with zero Vue warnings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Priority Column Resolution`}),` — prefers non-empty `,c.jsx(t.code,{children:`props.searchColumns`}),` and falls back to the constructor's `,c.jsx(t.code,{children:`columns`}),` array or reactive callback (`,c.jsx(t.code,{children:`() => SearchColumns<T>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Non-Mutating & SSR-Safe`}),` — never mutates the caller's source `,c.jsx(t.code,{children:`props.list`}),` array; debounce timers are skipped in non-DOM SSR runtimes (`,c.jsx(t.code,{children:`isDomRuntime()`}),`) and automatically cleaned up on `,c.jsx(t.code,{children:`effectScope`}),` disposal.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Pipeline-Ready`}),` — designed to feed directly into downstream sorting (`,c.jsx(t.code,{children:`TableSort`}),`) and pagination (`,c.jsx(t.code,{children:`PaginationInclude`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`properties`,children:`Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly item: ReturnType<typeof useSearchRef<T, SearchColumns<T>>>`}),` — Underlying reactive composable instance returned by `,c.jsx(t.code,{children:`useSearchRef`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes reactive search state over `,c.jsx(t.code,{children:`props.list`}),`, resolving search columns from `,c.jsx(t.code,{children:`props.searchColumns`}),` or the fallback `,c.jsx(t.code,{children:`columns`}),` parameter.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<SearchPropsInclude<T>>`}),` — Component search properties (`,c.jsx(t.code,{children:`list`}),`, `,c.jsx(t.code,{children:`search`}),`, `,c.jsx(t.code,{children:`searchColumns`}),`, `,c.jsx(t.code,{children:`searchOptions`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`columns?: SearchColumns<T> | (() => SearchColumns<T>)`}),` — Optional fallback columns array or callback returning searchable field keys.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`SearchInclude<T>`}),` — Initialized search helper instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SearchInclude } from '@dxtmisha/constructor'

const search = new SearchInclude(
  props,
  () => columns.list
)
`})}),`
`,c.jsx(t.h3,{id:`reactive-state--getters`,children:`Reactive State & Getters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get length(): number`}),` — Returns the number of matching items in `,c.jsx(t.code,{children:`list`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get list(): SearchFormatList<T, SearchColumns<T>>`}),` — Returns the filtered (and formatted when active) list of items.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get loading(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` while a debounced search delay is pending.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get search(): string`}),` — Returns the current search query string (`,c.jsx(t.code,{children:`''`}),` when unset).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSearch(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when search is actively filtering (query meets minimum threshold).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`searchpropsinclude`,children:`SearchPropsInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: T[]`}),` — Input array of items to filter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: string`}),` — Search query string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`searchColumns?: string[]`}),` — Explicit column/property names to search in (overrides constructor fallback `,c.jsx(t.code,{children:`columns`}),` when non-empty).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`searchOptions?: SearchOptions`}),` — Additional search configuration (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`delay`}),`, etc.).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`SearchInclude`}),` is the first stage of the reactive data pipeline in `,c.jsx(t.code,{children:`Table`}),` (`,c.jsx(t.code,{children:`SearchInclude -> TableSort -> PaginationInclude`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { SearchInclude } from '@dxtmisha/constructor'

export class CustomTable extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    search: {
      item: SearchInclude,
      parameters: () => [
        this.props,
        () => this.callInstanceArray('columns', item => item.list)
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};