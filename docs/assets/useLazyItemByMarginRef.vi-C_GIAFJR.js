import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useLazyItemByMarginRef - Tải lười theo lề`}),`
`,c.jsx(t.h1,{id:`uselazyitembymarginref`,children:c.jsx(t.code,{children:`useLazyItemByMarginRef`})}),`
`,c.jsxs(t.p,{children:[`Composable để theo dõi sự xuất hiện của một phần tử trên màn hình bằng cách sử dụng `,c.jsx(t.code,{children:`IntersectionObserver`}),`. Được tối ưu hóa bằng cách sử dụng một thực thể quan sát duy nhất cho các giá trị `,c.jsx(t.code,{children:`rootMargin`}),` giống nhau.`]}),`
`,c.jsxs(t.p,{children:[`Nhiều lần gọi cho cùng phần tử và lề tạo ra các đăng ký độc lập. `,c.jsx(t.code,{children:`lazyItem`}),` thuộc đăng ký hiện tại và `,c.jsx(t.code,{children:`removeLazyItem()`}),` chỉ xóa đăng ký đó. Đăng ký cũng được giải phóng khi scope chứa hook kết thúc. Phần tử vẫn được quan sát khi còn ít nhất một đăng ký hoạt động.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: RefType<HTMLElement | undefined>`}),` — tham chiếu phản ứng đến phần tử HTML được theo dõi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rootMargin: string`}),` — lề cho `,c.jsx(t.code,{children:`IntersectionObserver`}),` (ví dụ: `,c.jsx(t.code,{children:`'100px 0px'`}),`). Mặc định: `,c.jsx(t.code,{children:`'128px 0px'`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lazyItemStatus: ShallowRef<boolean>`}),` — trạng thái hiển thị của phần tử (liệu nó có cắt vùng quan sát dựa trên `,c.jsx(t.code,{children:`rootMargin`}),` hay không).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lazyItem: LazyItem | undefined`}),` — (getter) đối tượng chứa thông tin theo dõi chi tiết (tỷ lệ, mục nhập, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeLazyItem: () => void`}),` — chỉ xóa đăng ký theo dõi hiện tại.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useLazyItemByMarginRef } from '@dxtmisha/functional'

const element = ref<HTMLElement>()
const { lazyItemStatus } = useLazyItemByMarginRef(element, '128px 0px')

// lazyItemStatus.value sẽ trở thành true khi phần tử nằm trong khoảng 128px so với khung nhìn (viewport)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};