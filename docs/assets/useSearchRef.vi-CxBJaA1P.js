import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useSearchRef - Tìm kiếm danh sách`}),`
`,c.jsx(t.h1,{id:`usesearchref`,children:c.jsx(t.code,{children:`useSearchRef`})}),`
`,c.jsx(t.p,{children:`Một composable để triển khai logic tìm kiếm và lọc trên danh sách dữ liệu với hỗ trợ tính phản ứng (reactivity) và làm nổi bật kết quả khớp.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: SearchListInput<T>`}),` — danh sách dữ liệu nguồn (Mảng, Ref hoặc một hàm trả về mảng/Ref).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`columns?: SearchColumnsInput<T, K>`}),` — danh sách các cột (key của đối tượng) để tìm kiếm (Mảng, Ref hoặc một hàm trả về mảng/Ref).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: Ref<string>`}),` — ref chuỗi tìm kiếm phản ứng từ bên ngoài. Sẽ được tạo nội bộ nếu không được cung cấp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: SearchOptionsInput`}),` — cài đặt tìm kiếm (Đối tượng, Ref hoặc hàm trả về cài đặt/Ref):`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — giới hạn ký tự tối thiểu để kích hoạt tìm kiếm. Mặc định: `,c.jsx(t.code,{children:`2`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delay?: number`}),` — thời gian chờ (debounce) trước khi tìm kiếm tính bằng ms. Mặc định: `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findExactMatch?: boolean`}),` — nếu là `,c.jsx(t.code,{children:`true`}),`, thực hiện khớp theo cụm từ chính xác. Nếu là `,c.jsx(t.code,{children:`false`}),` (mặc định), tìm kiếm các mục chứa tất cả các từ theo bất kỳ thứ tự nào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`returnEverything?: boolean`}),` — nếu là `,c.jsx(t.code,{children:`true`}),`, trả về tất cả các mục (các mục không khớp sẽ có `,c.jsx(t.code,{children:`searchActive: false`}),`). Nếu là `,c.jsx(t.code,{children:`false`}),`, chỉ trả về các mục khớp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`classSearchName?: string`}),` — lớp CSS để làm nổi bật kết quả khớp. Mặc định: `,c.jsx(t.code,{children:`sys-search-selection`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSearch: ComputedRef<boolean>`}),` — tìm kiếm có đang hoạt động hay không (kiểm tra giới hạn ký tự tối thiểu).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search: Ref<string>`}),` — chuỗi tìm kiếm hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: Ref<boolean>`}),` — trạng thái tải (hoạt động trong thời gian `,c.jsx(t.code,{children:`delay`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listSearch: ComputedRef<SearchFormatList<T, K>>`}),` — danh sách kết quả đã được lọc và định dạng. Mỗi mục sẽ có thêm các trường `,c.jsx(t.code,{children:`{column}Search`}),` với mã HTML làm nổi bật và cờ `,c.jsx(t.code,{children:`searchActive`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`length: ComputedRef<number>`}),` — số lượng phần tử hiện tại trong danh sách kết quả tìm kiếm (`,c.jsx(t.code,{children:`listSearch.value.length`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useSearchRef } from '@dxtmisha/functional'

const items = [
  { id: 1, name: 'Apple', category: 'Fruit' },
  { id: 2, name: 'Banana', category: 'Fruit' },
  { id: 3, name: 'Carrot', category: 'Vegetable' }
]

const { 
  search, 
  listSearch, 
  loading 
} = useSearchRef(items, ['name', 'category'], undefined, {
  delay: 300,
  limit: 2
})

// Khi "app" được nhập vào search.value:
// listSearch.value sẽ chứa { ..., nameSearch: '<span...>App</span>le', searchActive: true }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};