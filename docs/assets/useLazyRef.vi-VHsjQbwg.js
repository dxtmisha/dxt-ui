import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Composables/useLazyRef - Tải lười`}),`
`,c.jsx(n.h1,{id:`uselazyref`,children:c.jsx(n.code,{children:`useLazyRef`})}),`
`,c.jsxs(n.p,{children:[`Composable để khởi tạo việc theo dõi sự xuất hiện của một phần tử trên màn hình bằng cách sử dụng `,c.jsx(n.code,{children:`IntersectionObserver`}),`.`]}),`
`,c.jsx(n.p,{children:`Có thể đăng ký cùng một phần tử nhiều lần. Mỗi đăng ký có trạng thái và cơ chế dọn dẹp riêng; đăng ký mới nhận ngay trạng thái giao nhau mới nhất. Việc quan sát chỉ bắt đầu một lần và kết thúc khi đăng ký cuối cùng bị xóa.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: IntersectionObserverInit`}),` — cài đặt cho `,c.jsx(n.code,{children:`IntersectionObserver`}),`. Mặc định: `,c.jsx(n.code,{children:`{ rootMargin: '128px 0px' }`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`intersectionObserver: IntersectionObserver | undefined`}),` — thực thể `,c.jsx(n.code,{children:`IntersectionObserver`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(element?: HTMLElement, status?: ShallowRef<boolean>): LazyItem | undefined`}),` — chọn đăng ký bằng ref trạng thái được trả về từ `,c.jsx(n.code,{children:`addLazyItem`}),`; nếu không có `,c.jsx(n.code,{children:`status`}),`, trả về đăng ký đang hoạt động đầu tiên của phần tử.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addLazyItem(element: Ref<HTMLElement | undefined>): ShallowRef<boolean>`}),` — thêm một phần tử để theo dõi (trả về ref trạng thái hiển thị).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeLazyItem(element?: HTMLElement): void`}),` — xóa tất cả đăng ký theo dõi của phần tử được chỉ định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disconnectLazy(): void`}),` — dừng tất cả việc theo dõi và ngắt kết nối bộ quan sát.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref, watch } from 'vue'
import { useLazyRef } from '@dxtmisha/functional'

const element = ref<HTMLElement>()
const { addLazyItem } = useLazyRef({ rootMargin: '200px' })

const isVisible = addLazyItem(element)

watch(isVisible, (visible) => {
  if (visible) {
    console.log('Phần tử hiện đã hiển thị!')
  }
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};