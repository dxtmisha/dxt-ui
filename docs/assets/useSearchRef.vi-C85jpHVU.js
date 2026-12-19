import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Composables/useSearchRef - Tìm kiếm danh sách`}),`
`,c.jsx(n.h1,{id:`usesearchref`,children:c.jsx(n.code,{children:`useSearchRef`})}),`
`,c.jsx(n.p,{children:`Một composable để triển khai logic tìm kiếm và lọc trên danh sách dữ liệu với hỗ trợ tính phản ứng (reactivity) và làm nổi bật kết quả khớp.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: SearchListInput<T>`}),` — danh sách dữ liệu nguồn (Mảng, Ref hoặc một hàm trả về mảng/Ref).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`columns?: SearchColumnsInput<T, K>`}),` — danh sách các cột (key của đối tượng) để tìm kiếm (Mảng, Ref hoặc một hàm trả về mảng/Ref).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Ref<string>`}),` — ref chuỗi tìm kiếm phản ứng từ bên ngoài. Sẽ được tạo nội bộ nếu không được cung cấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: SearchOptionsInput`}),` — cài đặt tìm kiếm (Đối tượng, Ref hoặc hàm trả về cài đặt/Ref):`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — giới hạn ký tự tối thiểu để kích hoạt tìm kiếm. Mặc định: `,c.jsx(n.code,{children:`2`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delay?: number`}),` — thời gian chờ (debounce) trước khi tìm kiếm tính bằng ms. Mặc định: `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findExactMatch?: boolean`}),` — nếu là `,c.jsx(n.code,{children:`true`}),`, thực hiện khớp theo cụm từ chính xác. Nếu là `,c.jsx(n.code,{children:`false`}),` (mặc định), tìm kiếm các mục chứa tất cả các từ theo bất kỳ thứ tự nào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`returnEverything?: boolean`}),` — nếu là `,c.jsx(n.code,{children:`true`}),`, trả về tất cả các mục (các mục không khớp sẽ có `,c.jsx(n.code,{children:`searchActive: false`}),`). Nếu là `,c.jsx(n.code,{children:`false`}),`, chỉ trả về các mục khớp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classSearchName?: string`}),` — lớp CSS để làm nổi bật kết quả khớp. Mặc định: `,c.jsx(n.code,{children:`sys-search-selection`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSearch: ComputedRef<boolean>`}),` — tìm kiếm có đang hoạt động hay không (kiểm tra giới hạn ký tự tối thiểu).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search: Ref<string>`}),` — chuỗi tìm kiếm hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: Ref<boolean>`}),` — trạng thái tải (hoạt động trong thời gian `,c.jsx(n.code,{children:`delay`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listSearch: ComputedRef<SearchFormatList<T, K>>`}),` — danh sách kết quả đã được lọc và định dạng. Mỗi mục sẽ có thêm các trường `,c.jsx(n.code,{children:`{column}Search`}),` với mã HTML làm nổi bật và cờ `,c.jsx(n.code,{children:`searchActive`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`length: ComputedRef<number>`}),` — số lượng phần tử hiện tại trong danh sách kết quả tìm kiếm (`,c.jsx(n.code,{children:`listSearch.value.length`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useSearchRef } from '@dxtmisha/functional'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};