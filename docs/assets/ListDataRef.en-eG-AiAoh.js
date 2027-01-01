import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/ListDataRef - Data List Management`}),`
`,c.jsx(t.h1,{id:`listdataref-class`,children:`ListDataRef Class`}),`
`,c.jsx(t.p,{children:`Reactive list model for normalization, nested groups, selection, focus and search matching. It exposes computed top-level and flattened views without rendering UI or mutating the selected input.`}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Normalization`}),` — accepts arrays of labels, object arrays and records.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nested groups`}),` — `,c.jsx(t.code,{children:`group`}),` and `,c.jsx(t.code,{children:`menu`}),` recurse through cached sublists.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Reactive state`}),` — refs control selection, focus, search and limits.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor( list: RefOrNormal<ListListInput | undefined>, focus?: RefType<ListSelectedItem | undefined>, highlight?: RefType<string | undefined>, highlightLengthStart?: RefType<number | undefined>, filterMode?: RefType<boolean | undefined>, selected?: RefType<ListSelectedList | undefined>, keyValue?: RefType<string | undefined>, keyLabel?: RefType<string | undefined>, lite?: RefType<number | undefined>, min: RefOrNormal<number | string | undefined> = 0, max: RefOrNormal<number | string | undefined> = 9_999_999, parent?: string )`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: RefOrNormal<ListListInput | undefined>`}),` — Input list or record, optionally reactive.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`focus?: RefType<ListSelectedItem | undefined>`}),` — Focused index ref.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`highlight?: RefType<string | undefined>`}),` — Search query ref.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`highlightLengthStart?: RefType<number | undefined>`}),` — Minimum search-length ref; defaults to 2 when omitted.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filterMode?: RefType<boolean | undefined>`}),` — Filter-mode ref copied into fullData.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected?: RefType<ListSelectedList | undefined>`}),` — Ref with a single selected identifier or an array.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keyValue?: RefType<string | undefined>`}),` — Value-field name ref; defaults to value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keyLabel?: RefType<string | undefined>`}),` — Label-field name ref; defaults to label.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lite?: RefType<number | undefined>`}),` — Ref for the simplified-list threshold.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`min: RefOrNormal<number | string | undefined> = 0`}),` — Selection minimum; defaults to 0.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max: RefOrNormal<number | string | undefined> = 9_999_999`}),` — Selection maximum; defaults to 9_999_999.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parent?: string`}),` — Parent index, or undefined for the root level.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(t.p,{children:[`Only `,c.jsx(t.code,{children:`list`}),`, `,c.jsx(t.code,{children:`min`}),` and `,c.jsx(t.code,{children:`max`}),` accept ordinary values or refs; focus, highlight, selected, key names, lite threshold and filter mode are ref parameters. Simple label arrays use string positions as indexes and numeric positions as values. Object items prefer explicit `,c.jsx(t.code,{children:`index`}),`, then a primitive `,c.jsx(t.code,{children:`value`}),`. `,c.jsx(t.code,{children:`map`}),` flattens `,c.jsx(t.code,{children:`item`}),`, `,c.jsx(t.code,{children:`group`}),` and `,c.jsx(t.code,{children:`menu`}),`; `,c.jsx(t.code,{children:`mapItems`}),` includes only leaf items. Navigation wraps to the first or last item when a step goes out of range. Limits affect computed state; this class does not enforce selection mutations. The minimum flag means the minimum has been reached. `,c.jsx(t.code,{children:`getFocusItem()`}),` searches only the current level. Replacing a list ref clears sublist caches; replacing a group source recreates its cached sublist. Use an owning effect scope to dispose the list-ref watcher.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ListDataRef } from '@dxtmisha/functional'
import { ref } from 'vue'

const selected = /*#__PURE__*/ ref(['a'])
const focus = /*#__PURE__*/ ref('a')
const highlight = /*#__PURE__*/ ref('Ap')
const list = /*#__PURE__*/ new ListDataRef(
  [{ label: 'Apple', value: 'a' }, { label: 'Banana', value: 'b' }],
  focus, highlight, ref(2), ref(false), selected
)
list.selectedNames.value // ['Apple']
list.getSelectedNext() // 'b'
selected.value = ['b']
`})}),`
`,c.jsx(t.h2,{id:`properties`,children:`Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: ComputedRef<ListList>`}),` — Normalized entries at the current level.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`liteData: ComputedRef<ListList>`}),` — Reduced entries only when the lite threshold is exceeded; otherwise the full normalized data.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fullData: ComputedRef<ListDataFull>`}),` — Current-level entries enriched with focus, highlight, filterMode, selected and disabled. An explicit disabled value takes precedence.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`map: ComputedRef<ListList>`}),` — Flattened item/group/menu entries, retaining group headers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mapItems: ComputedRef<ListList>`}),` — Leaf item entries from the flattened map.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: ComputedRef<ListList>`}),` — Item/group/menu entries from the flattened map.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`highlightFirstItem: ComputedRef<number>`}),` — First matching map position, or -1 for no match or a query below the threshold. Matches label, index or search.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSelected: ComputedRef<boolean>`}),` — Whether at least one leaf matches the selected input.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSelectedMin: ComputedRef<boolean>`}),` — True when a positive minimum is reached by current-group selections.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSelectedMax: ComputedRef<boolean>`}),` — True when a positive maximum is reached by current-group selections. A falsy maximum uses the default limit.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selectedList: ComputedRef<ListList>`}),` — Selected leaves across the flattened map.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selectedListInGroup: ComputedRef<ListList>`}),` — Selected entries at the current level.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selectedNames: ComputedRef<ListNames>`}),` — Labels of selected leaves.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selectedValues: ComputedRef<Array<ListDataItem['value']>>`}),` — Values of selected leaves, preserving zero and false.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`state-checks`,children:`State checks`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`isLite(): boolean`}),` — True when the nonzero lite threshold is exceeded by the current-level length.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`isFocus(): boolean`}),` — Checks the focused index against the flattened map.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`isHighlight(): boolean`}),` — Reports whether search found a map entry.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`isHighlightActive(): boolean`}),` — True when the query is below the minimum length or at least one match exists.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`counts-and-state-values`,children:`Counts and state values`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLength(): number`}),` — Returns the current-level item count.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLengthByMap(): number`}),` — Returns the flattened map count, including group and menu entries.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLengthByItems(): number`}),` — Returns the item/group/menu count from the flattened map.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getFocus(): ListSelectedItem | undefined`}),` — Returns the supplied focus value.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getFocusItem(): ListDataItem | undefined`}),` — Finds the focused entry at the current level only.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getHighlight(): string | undefined`}),` — Returns the search text.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getHighlightLengthStart(): number`}),` — Returns the search-length threshold, defaulting to 2.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getSelected(): ListSelectedList | undefined`}),` — Returns the single selection or selection array supplied to the model.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`lookup`,children:`Lookup`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getItemByIndex(index?: string): { key: number, item: ListDataItem } | undefined`}),` — Looks up an entry in the flattened map and returns its map key and item.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getItemByKey(key: number): ListDataItem | undefined`}),` — Returns the entry at a flattened-map position, or undefined.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getFirstItemByParent(parent: string | undefined): ListDataItem | undefined`}),` — Returns the first item/group/menu entry with the supplied parent.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLastItemByParent(parent: string | undefined): ListDataItem | undefined`}),` — Returns the last item/group/menu entry with the supplied parent.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`navigation`,children:`Navigation`}),`
`,c.jsx(t.h4,{id:`getselectedbystep`,children:c.jsx(t.code,{children:`getSelectedByStep`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getSelectedByStep(step: number): ListSelectedItem | undefined`})}),`
`,c.jsxs(t.p,{children:[`Moves from the first selected leaf by the supplied step. Without a selected leaf, returns the first leaf index. An empty list returns `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`step: number`}),` — Signed navigation step.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ListSelectedItem | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const index = /*#__PURE__*/ list.getSelectedByStep(1)
`})}),`
`,c.jsx(t.h4,{id:`getselectednext`,children:c.jsx(t.code,{children:`getSelectedNext`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getSelectedNext(): ListSelectedItem | undefined`})}),`
`,c.jsx(t.p,{children:`Returns the next selected-relative leaf index, with boundary wrapping.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ListSelectedItem | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getSelectedNext()
`})}),`
`,c.jsx(t.h4,{id:`getselectedprev`,children:c.jsx(t.code,{children:`getSelectedPrev`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getSelectedPrev(): ListSelectedItem | undefined`})}),`
`,c.jsx(t.p,{children:`Returns the previous selected-relative leaf index, with boundary wrapping.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ListSelectedItem | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getSelectedPrev()
`})}),`
`,c.jsx(t.h4,{id:`getitembystep`,children:c.jsx(t.code,{children:`getItemByStep`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getItemByStep(item: ListDataItem, step: number): ListDataItem | undefined`})}),`
`,c.jsx(t.p,{children:`Moves in the leaf-only map. An out-of-range positive step returns the first leaf; a negative step returns the last. A zero step keeps a known item.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: ListDataItem`}),` — Current list entry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`step: number`}),` — Signed navigation step.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ListDataItem | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const current = /*#__PURE__*/ list.getItemByIndex('a')
const next = current && list.getItemByStep(current.item, 1)
`})}),`
`,c.jsx(t.h4,{id:`getitemnext`,children:c.jsx(t.code,{children:`getItemNext`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getItemNext(item: ListDataItem): ListDataItem | undefined`})}),`
`,c.jsx(t.p,{children:`Returns the next leaf after an item, wrapping to the first.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: ListDataItem`}),` — Item or output array as specified by the signature.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ListDataItem | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getItemNext(list.data.value[0]!)
`})}),`
`,c.jsx(t.h4,{id:`getitemprev`,children:c.jsx(t.code,{children:`getItemPrev`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getItemPrev(item: ListDataItem): ListDataItem | undefined`})}),`
`,c.jsx(t.p,{children:`Returns the previous leaf before an item, wrapping to the last.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: ListDataItem`}),` — Item or output array as specified by the signature.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ListDataItem | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getItemPrev(list.data.value[0]!)
`})}),`
`,c.jsx(t.h4,{id:`getindexbystep`,children:c.jsx(t.code,{children:`getIndexByStep`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getIndexByStep(index: string, step: number): ListDataItem | undefined`})}),`
`,c.jsxs(t.p,{children:[`Looks up an index in the map, then applies leaf navigation. An unknown index returns `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index: string`}),` — Entry or modification index.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`step: number`}),` — Signed navigation step.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ListDataItem | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const next = /*#__PURE__*/ list.getIndexByStep('a', 1)
`})}),`
`,c.jsx(t.h4,{id:`getindexnext`,children:c.jsx(t.code,{children:`getIndexNext`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getIndexNext(index: string): ListDataItem | undefined`})}),`
`,c.jsx(t.p,{children:`Resolves an index and returns its next leaf.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index: string`}),` — Entry or modification index.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ListDataItem | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getIndexNext('a')
`})}),`
`,c.jsx(t.h4,{id:`getindexprev`,children:c.jsx(t.code,{children:`getIndexPrev`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getIndexPrev(index: string): ListDataItem | undefined`})}),`
`,c.jsx(t.p,{children:`Resolves an index and returns its previous leaf.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index: string`}),` — Entry or modification index.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ListDataItem | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getIndexPrev('a')
`})}),`
`,c.jsx(t.h3,{id:`nested-lists`,children:`Nested lists`}),`
`,c.jsx(t.h4,{id:`getsublist`,children:c.jsx(t.code,{children:`getSubList`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getSubList(item: ListDataItem): ListDataRef`})}),`
`,c.jsx(t.p,{children:`Returns a cached child model sharing state refs and limits. Recreates it when the group’s source identity changes; the parent is the group index.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: ListDataItem`}),` — Item or output array as specified by the signature.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ListDataRef`}),` — Cached child list model.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const grouped = /*#__PURE__*/ new ListDataRef([{ type: 'group', index: 'fruit', label: 'Fruit', value: ['Apple'] }])
const group = grouped.data.value[0]
const children = group && grouped.getSubList(group)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};