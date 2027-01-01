import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/SearchList - Advanced Searchable List Management`}),`
`,c.jsx(t.h1,{id:`searchlist-class`,children:`SearchList Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`SearchList`}),` class is the primary entry point for implementing searchable lists. It coordinates between data storage, search item state, matching logic, and configuration options to provide a seamless search experience.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Coordinated Search`}),` — automatically updates the matcher and regenerates results when search values or data change.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Results`}),` — provides a `,c.jsx(t.code,{children:`to()`}),` method that returns either the full list or filtered results with optional HTML highlights.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Easy Integration`}),` — simple API for setting data, columns, and search values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Support for "Return Everything"`}),` — can be configured to show the full list with highlights on matches, or only the matching items.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Optimized Performance`}),` — uses a global `,c.jsx(t.code,{children:`forEach`}),` utility for fast processing when search is inactive, bypassing cache generation for maximum efficiency.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`SearchList(list, columns, value, options)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: T[] | undefined`}),` — the initial array of data items.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`columns?: K`}),` — the property paths to search in.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: string`}),` — the initial search value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: SearchOptions`}),` — search configuration.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SearchList } from '@dxtmisha/functional-basic'

const mockData = [
  { id: 1, name: 'Search Engine', category: 'Web' },
  { id: 2, name: 'List Manager', category: 'Utility' }
]

const search = new SearchList(mockData, ['name', 'category'], 'engine')

// Get filtered and highlighted results
const results = search.to()
`})}),`
`,c.jsx(t.h2,{id:`data-management`,children:`Data Management`}),`
`,c.jsx(t.h3,{id:`to`,children:c.jsx(t.code,{children:`to`})}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`to()`}),` method processes the current data list against the search query and returns an array of formatted results.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`SearchFormatList<T, K>`}),` — a list of items where each searchable field is supplemented with a `,c.jsx(t.code,{children:`...Search`}),` property containing HTML highlights.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Behavior:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Search Active`}),`: If the search string length is greater than or equal to the `,c.jsx(t.code,{children:`limit`}),`, it filters the list (unless `,c.jsx(t.code,{children:`returnEverything`}),` is true) and applies highlight tags to matching text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Search Inactive`}),`: If the search is empty or too short, it returns the original list items formatted with their search properties, but without any highlights and with `,c.jsx(t.code,{children:`searchActive: false`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const results = search.to()

results.forEach(item => {
  if (item.searchActive) {
    console.log(\`Matched item found: \${item.nameSearch}\`)
  }
})
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`information-getters`,children:`Information (Getters)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getData(): SearchListData`}),` — Returns the internal data management instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): T[] | undefined`}),` — Returns the source data list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getColumns(): K | undefined`}),` — Returns the current search columns.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): SearchListItem`}),` — Returns the search item state instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValue(): string`}),` — Returns the current search string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOptions(): SearchListOptions`}),` — Returns the options management instance.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration-setters`,children:`Configuration (Setters)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setList(list: T[] | undefined): this`}),` — Sets a new data list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setColumns(columns?: K): this`}),` — Sets new search columns.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setValue(value?: string): this`}),` — Sets a new search value and triggers a matcher update.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOptions(options?: SearchOptions): this`}),` — Sets new search options.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`searchoptions`,children:`SearchOptions`}),`
`,c.jsxs(t.p,{children:[`Configuration object for the `,c.jsx(t.code,{children:`SearchList`}),` behavior:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — minimum character length to trigger search (default: `,c.jsx(t.code,{children:`2`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`returnEverything?: boolean`}),` — if `,c.jsx(t.code,{children:`true`}),`, returns all items instead of filtering; non-matches will have `,c.jsx(t.code,{children:`searchActive: false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delay?: number`}),` — debouncing delay in milliseconds (used by higher-level components).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findExactMatch?: boolean`}),` — if `,c.jsx(t.code,{children:`true`}),`, uses "Exact Phrase" mode; otherwise uses "Contains All Words".`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`classSearchName?: string`}),` — custom CSS class for the `,c.jsx(t.code,{children:`<span />`}),` highlight tags.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`searchformatitem`,children:`SearchFormatItem`}),`
`,c.jsxs(t.p,{children:[`The structure of an item returned by the `,c.jsx(t.code,{children:`to()`}),` method. It includes all original fields from the data item plus dynamic search-related fields:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[key]Search: string`}),` — (Dynamic) value of the corresponding column, potentially containing `,c.jsx(t.code,{children:`<span />`}),` tags for matches.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`searchActive?: boolean`}),` — boolean flag indicating if the item matched the current search criteria.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`searchformatlist`,children:`SearchFormatList`}),`
`,c.jsxs(t.p,{children:[`A list of formatted search items:
`,c.jsx(t.code,{children:`type SearchFormatList<T, K> = SearchFormatItem<T, K>[]`})]}),`
`,c.jsx(t.h3,{id:`searchitem`,children:`SearchItem`}),`
`,c.jsxs(t.p,{children:[`A generic object that can be searched:
`,c.jsx(t.code,{children:`type SearchItem = Record<string, any>`})]}),`
`,c.jsx(t.h3,{id:`searchlistvalue`,children:`SearchListValue`}),`
`,c.jsxs(t.p,{children:[`The input list value:
`,c.jsx(t.code,{children:`type SearchListValue<T> = T[] | undefined`})]}),`
`,c.jsxs(t.p,{children:[`Change lists and columns through `,c.jsx(t.code,{children:`setList()`}),` / `,c.jsx(t.code,{children:`setColumns()`}),`: these methods clear the text cache. `,c.jsx(t.code,{children:`setValue()`}),` and `,c.jsx(t.code,{children:`setOptions()`}),` update the matcher; `,c.jsx(t.code,{children:`to()`}),` computes results synchronously. `,c.jsx(t.code,{children:`getValue()`}),` returns an empty string for an unset value. The `,c.jsx(t.code,{children:`limit`}),` uses the length after `,c.jsx(t.code,{children:`trim()`}),`, while the matcher receives the original query. An empty query remains inactive even with `,c.jsx(t.code,{children:`limit: 0`}),`.`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`...Search`}),` fields contain prepared HTML: user text is escaped and highlighting creates the `,c.jsx(t.code,{children:`span`}),` tags. This also applies to inactive search and `,c.jsx(t.code,{children:`returnEverything`}),`. Original fields remain source data; use the prepared fields for HTML rendering. In all-words mode, the `,c.jsx(t.code,{children:`getSearchExp`}),` helper limit applies: queries longer than 128 characters use `,c.jsx(t.code,{children:`/^/`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};