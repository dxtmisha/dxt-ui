import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Composables/useLazyItemByMarginRef - Tải lười theo lề`}),`
`,c.jsx(n.h1,{id:`uselazyitembymarginref`,children:c.jsx(n.code,{children:`useLazyItemByMarginRef`})}),`
`,c.jsxs(n.p,{children:[`Composable để theo dõi sự xuất hiện của một phần tử trên màn hình bằng cách sử dụng `,c.jsx(n.code,{children:`IntersectionObserver`}),`. Được tối ưu hóa bằng cách sử dụng một thực thể quan sát duy nhất cho các giá trị `,c.jsx(n.code,{children:`rootMargin`}),` giống nhau.`]}),`
`,c.jsxs(n.p,{children:[`Nhiều lần gọi cho cùng phần tử và lề tạo ra các đăng ký độc lập. `,c.jsx(n.code,{children:`lazyItem`}),` thuộc đăng ký hiện tại và `,c.jsx(n.code,{children:`removeLazyItem()`}),` chỉ xóa đăng ký đó. Đăng ký cũng được giải phóng khi scope chứa hook kết thúc. Phần tử vẫn được quan sát khi còn ít nhất một đăng ký hoạt động.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: RefType<HTMLElement | undefined>`}),` — tham chiếu phản ứng đến phần tử HTML được theo dõi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rootMargin: string`}),` — lề cho `,c.jsx(n.code,{children:`IntersectionObserver`}),` (ví dụ: `,c.jsx(n.code,{children:`'100px 0px'`}),`). Mặc định: `,c.jsx(n.code,{children:`'128px 0px'`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lazyItemStatus: ShallowRef<boolean>`}),` — trạng thái hiển thị của phần tử (liệu nó có cắt vùng quan sát dựa trên `,c.jsx(n.code,{children:`rootMargin`}),` hay không).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lazyItem: LazyItem | undefined`}),` — (getter) đối tượng chứa thông tin theo dõi chi tiết (tỷ lệ, mục nhập, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeLazyItem: () => void`}),` — chỉ xóa đăng ký theo dõi hiện tại.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useLazyItemByMarginRef } from '@dxtmisha/functional'

const element = ref<HTMLElement>()
const { lazyItemStatus } = useLazyItemByMarginRef(element, '128px 0px')

// lazyItemStatus.value sẽ trở thành true khi phần tử nằm trong khoảng 128px so với khung nhìn (viewport)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};