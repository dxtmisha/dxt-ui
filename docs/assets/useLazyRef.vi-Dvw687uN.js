import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useLazyRef - Tải lười`}),`
`,c.jsx(t.h1,{id:`uselazyref`,children:c.jsx(t.code,{children:`useLazyRef`})}),`
`,c.jsxs(t.p,{children:[`Composable để khởi tạo việc theo dõi sự xuất hiện của một phần tử trên màn hình bằng cách sử dụng `,c.jsx(t.code,{children:`IntersectionObserver`}),`.`]}),`
`,c.jsx(t.p,{children:`Có thể đăng ký cùng một phần tử nhiều lần. Mỗi đăng ký có trạng thái và cơ chế dọn dẹp riêng; đăng ký mới nhận ngay trạng thái giao nhau mới nhất. Việc quan sát chỉ bắt đầu một lần và kết thúc khi đăng ký cuối cùng bị xóa.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: IntersectionObserverInit`}),` — cài đặt cho `,c.jsx(t.code,{children:`IntersectionObserver`}),`. Mặc định: `,c.jsx(t.code,{children:`{ rootMargin: '128px 0px' }`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`intersectionObserver: IntersectionObserver | undefined`}),` — thực thể `,c.jsx(t.code,{children:`IntersectionObserver`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(element?: HTMLElement, status?: ShallowRef<boolean>): LazyItem | undefined`}),` — chọn đăng ký bằng ref trạng thái được trả về từ `,c.jsx(t.code,{children:`addLazyItem`}),`; nếu không có `,c.jsx(t.code,{children:`status`}),`, trả về đăng ký đang hoạt động đầu tiên của phần tử.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addLazyItem(element: Ref<HTMLElement | undefined>): ShallowRef<boolean>`}),` — thêm một phần tử để theo dõi (trả về ref trạng thái hiển thị).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeLazyItem(element?: HTMLElement): void`}),` — xóa tất cả đăng ký theo dõi của phần tử được chỉ định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disconnectLazy(): void`}),` — dừng tất cả việc theo dõi và ngắt kết nối bộ quan sát.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref, watch } from 'vue'
import { useLazyRef } from '@dxtmisha/functional'

const element = ref<HTMLElement>()
const { addLazyItem } = useLazyRef({ rootMargin: '200px' })

const isVisible = addLazyItem(element)

watch(isVisible, (visible) => {
  if (visible) {
    console.log('Phần tử hiện đã hiển thị!')
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};