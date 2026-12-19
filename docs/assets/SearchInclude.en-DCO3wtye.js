import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/SearchInclude - Reactive List Search Helper`}),`
`,c.jsx(n.h1,{id:`searchinclude-class`,children:`SearchInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`SearchInclude<T extends SearchItem = SearchItem>`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` wraps `,c.jsx(n.code,{children:`useSearchRef`}),` from `,c.jsx(n.code,{children:`@dxtmisha/functional`}),` to provide reactive client-side list filtering, column resolution (`,c.jsx(n.code,{children:`props.searchColumns`}),` with fallback `,c.jsx(n.code,{children:`columns`}),`), optional debounced search (`,c.jsx(n.code,{children:`searchOptions`}),`), and formatted match output (`,c.jsx(n.code,{children:`SearchFormatList`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Powered by `,c.jsx(n.code,{children:`useSearchRef`})]}),` — delegates regex escaping, debounce (`,c.jsx(n.code,{children:`delay`}),`), minimum query threshold (`,c.jsx(n.code,{children:`limit`}),`), and result formatting cleanly without duplicating search logic.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Reactive `,c.jsx(n.code,{children:`toRef`}),` Tracking`]}),` — binds `,c.jsx(n.code,{children:`toRef(props, 'search', '')`}),` so queries remain reactive even when `,c.jsx(n.code,{children:`search`}),` is initially omitted from reactive props, and safely handles frozen plain objects with zero Vue warnings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Priority Column Resolution`}),` — prefers non-empty `,c.jsx(n.code,{children:`props.searchColumns`}),` and falls back to the constructor's `,c.jsx(n.code,{children:`columns`}),` array or reactive callback (`,c.jsx(n.code,{children:`() => SearchColumns<T>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Non-Mutating & SSR-Safe`}),` — never mutates the caller's source `,c.jsx(n.code,{children:`props.list`}),` array; debounce timers are skipped in non-DOM SSR runtimes (`,c.jsx(n.code,{children:`isDomRuntime()`}),`) and automatically cleaned up on `,c.jsx(n.code,{children:`effectScope`}),` disposal.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Pipeline-Ready`}),` — designed to feed directly into downstream sorting (`,c.jsx(n.code,{children:`TableSort`}),`) and pagination (`,c.jsx(n.code,{children:`PaginationInclude`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`properties`,children:`Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly item: ReturnType<typeof useSearchRef<T, SearchColumns<T>>>`}),` — Underlying reactive composable instance returned by `,c.jsx(n.code,{children:`useSearchRef`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes reactive search state over `,c.jsx(n.code,{children:`props.list`}),`, resolving search columns from `,c.jsx(n.code,{children:`props.searchColumns`}),` or the fallback `,c.jsx(n.code,{children:`columns`}),` parameter.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<SearchPropsInclude<T>>`}),` — Component search properties (`,c.jsx(n.code,{children:`list`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`searchColumns`}),`, `,c.jsx(n.code,{children:`searchOptions`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`columns?: SearchColumns<T> | (() => SearchColumns<T>)`}),` — Optional fallback columns array or callback returning searchable field keys.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`SearchInclude<T>`}),` — Initialized search helper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SearchInclude } from '@dxtmisha/constructor'

const search = new SearchInclude(
  props,
  () => columns.list
)
`})}),`
`,c.jsx(n.h3,{id:`reactive-state--getters`,children:`Reactive State & Getters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get length(): number`}),` — Returns the number of matching items in `,c.jsx(n.code,{children:`list`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get list(): SearchFormatList<T, SearchColumns<T>>`}),` — Returns the filtered (and formatted when active) list of items.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get loading(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` while a debounced search delay is pending.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get search(): string`}),` — Returns the current search query string (`,c.jsx(n.code,{children:`''`}),` when unset).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSearch(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when search is actively filtering (query meets minimum threshold).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`searchpropsinclude`,children:`SearchPropsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: T[]`}),` — Input array of items to filter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: string`}),` — Search query string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`searchColumns?: string[]`}),` — Explicit column/property names to search in (overrides constructor fallback `,c.jsx(n.code,{children:`columns`}),` when non-empty).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`searchOptions?: SearchOptions`}),` — Additional search configuration (`,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`delay`}),`, etc.).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`SearchInclude`}),` is the first stage of the reactive data pipeline in `,c.jsx(n.code,{children:`Table`}),` (`,c.jsx(n.code,{children:`SearchInclude -> TableSort -> PaginationInclude`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};