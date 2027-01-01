import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useSearchValueRef - Trạng thái và logic tìm kiếm`}),`
`,c.jsx(n.h1,{id:`usesearchvalueref`,children:c.jsx(n.code,{children:`useSearchValueRef`})}),`
`,c.jsxs(n.p,{children:[`Composable cấp thấp để quản lý trạng thái truy vấn tìm kiếm, xử lý độ trễ (debounce) và tạo các biểu thức chính quy (RegExp) để khớp dữ liệu. Thường được sử dụng bên trong `,c.jsx(n.code,{children:`useSearchRef`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: SearchList<T, K>`}),` — một phiên bản đã được cấu hình của `,c.jsx(n.code,{children:`SearchList`}),`, dùng để quản lý các tùy chọn và giá trị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Ref<string>`}),` — tham chiếu phản hồi (Ref) tìm kiếm từ bên ngoài. Nếu không được cung cấp, một Ref nội bộ sẽ được tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOptions?: () => SearchOptions | undefined`}),` — Trả về tùy chọn tìm kiếm được áp dụng trước mỗi lần tìm mới.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search: Ref<string>`}),` — giá trị tìm kiếm hiện tại (cập nhật ngay lập tức).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`searchDelay: Ref<string>`}),` — giá trị tìm kiếm sau khi áp dụng độ trễ (nếu độ trễ được thiết lập).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: Ref<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` trong thời gian chờ độ trễ `,c.jsx(n.code,{children:`delay`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-và-cách-thức-hoạt-động`,children:`Kiến trúc và cách thức hoạt động`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`useSearchValueRef`}),` cô lập logic độ trễ (`,c.jsx(n.code,{children:`debounce delay`}),`) khỏi quá trình lọc dữ liệu thực tế.
Khi người dùng nhập vào `,c.jsx(n.code,{children:`search.value`}),`, composable sẽ:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Ngay lập tức đặt `,c.jsx(n.code,{children:`loading.value = true`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Chờ trong khoảng thời gian `,c.jsx(n.code,{children:`delay`}),` (tính bằng mili giây) được chỉ định.`]}),`
`,c.jsx(n.li,{children:`Nếu người dùng tiếp tục nhập trong khoảng thời gian chờ, bộ hẹn giờ sẽ đặt lại.`}),`
`,c.jsxs(n.li,{children:[`Khi bộ đếm thời gian hoàn thành, nó sao chép `,c.jsx(n.code,{children:`search.value`}),` vào `,c.jsx(n.code,{children:`searchDelay.value`}),` và đặt `,c.jsx(n.code,{children:`loading.value = false`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Bằng cách sử dụng `,c.jsx(n.code,{children:`searchDelay.value`}),` thay vì `,c.jsx(n.code,{children:`search.value`}),` trong danh sách đã lọc, bạn đảm bảo rằng các thao tác dữ liệu phức tạp chỉ xảy ra sau khi người dùng ngừng nhập, cải thiện đáng kể hiệu suất trên các tập dữ liệu lớn.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useSearchValueRef } from '@dxtmisha/functional'
import { SearchList } from '@dxtmisha/functional-basic'
import { ref } from 'vue'

const items = [{ id: 1, name: 'Apple' }]
const list = new SearchList(items, ['name'], undefined, { delay: 300 })
const { search, searchDelay, loading } = useSearchValueRef(list)

search.value = 'app'
// loading.value trở thành true
// Sau 300ms searchDelay.value sẽ là 'app' và loading.value trở về false
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};