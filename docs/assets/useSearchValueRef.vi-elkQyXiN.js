import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useSearchValueRef - Trạng thái và logic tìm kiếm`}),`
`,c.jsx(t.h1,{id:`usesearchvalueref`,children:c.jsx(t.code,{children:`useSearchValueRef`})}),`
`,c.jsxs(t.p,{children:[`Composable cấp thấp để quản lý trạng thái truy vấn tìm kiếm, xử lý độ trễ (debounce) và tạo các biểu thức chính quy (RegExp) để khớp dữ liệu. Thường được sử dụng bên trong `,c.jsx(t.code,{children:`useSearchRef`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: SearchList<T, K>`}),` — một phiên bản đã được cấu hình của `,c.jsx(t.code,{children:`SearchList`}),`, dùng để quản lý các tùy chọn và giá trị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: Ref<string>`}),` — tham chiếu phản hồi (Ref) tìm kiếm từ bên ngoài. Nếu không được cung cấp, một Ref nội bộ sẽ được tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOptions?: () => SearchOptions | undefined`}),` — Trả về tùy chọn tìm kiếm được áp dụng trước mỗi lần tìm mới.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search: Ref<string>`}),` — giá trị tìm kiếm hiện tại (cập nhật ngay lập tức).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`searchDelay: Ref<string>`}),` — giá trị tìm kiếm sau khi áp dụng độ trễ (nếu độ trễ được thiết lập).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: Ref<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` trong thời gian chờ độ trễ `,c.jsx(t.code,{children:`delay`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-và-cách-thức-hoạt-động`,children:`Kiến trúc và cách thức hoạt động`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`useSearchValueRef`}),` cô lập logic độ trễ (`,c.jsx(t.code,{children:`debounce delay`}),`) khỏi quá trình lọc dữ liệu thực tế.
Khi người dùng nhập vào `,c.jsx(t.code,{children:`search.value`}),`, composable sẽ:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Ngay lập tức đặt `,c.jsx(t.code,{children:`loading.value = true`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Chờ trong khoảng thời gian `,c.jsx(t.code,{children:`delay`}),` (tính bằng mili giây) được chỉ định.`]}),`
`,c.jsx(t.li,{children:`Nếu người dùng tiếp tục nhập trong khoảng thời gian chờ, bộ hẹn giờ sẽ đặt lại.`}),`
`,c.jsxs(t.li,{children:[`Khi bộ đếm thời gian hoàn thành, nó sao chép `,c.jsx(t.code,{children:`search.value`}),` vào `,c.jsx(t.code,{children:`searchDelay.value`}),` và đặt `,c.jsx(t.code,{children:`loading.value = false`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Bằng cách sử dụng `,c.jsx(t.code,{children:`searchDelay.value`}),` thay vì `,c.jsx(t.code,{children:`search.value`}),` trong danh sách đã lọc, bạn đảm bảo rằng các thao tác dữ liệu phức tạp chỉ xảy ra sau khi người dùng ngừng nhập, cải thiện đáng kể hiệu suất trên các tập dữ liệu lớn.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useSearchValueRef } from '@dxtmisha/functional'
import { SearchList } from '@dxtmisha/functional-basic'
import { ref } from 'vue'

const items = [{ id: 1, name: 'Apple' }]
const list = new SearchList(items, ['name'], undefined, { delay: 300 })
const { search, searchDelay, loading } = useSearchValueRef(list)

search.value = 'app'
// loading.value trở thành true
// Sau 300ms searchDelay.value sẽ là 'app' và loading.value trở về false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};