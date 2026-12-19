import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Composables/useLoadingRef - Trạng thái tải`}),`
`,c.jsx(n.h1,{id:`useloadingref`,children:c.jsx(n.code,{children:`useLoadingRef`})}),`
`,c.jsxs(n.p,{children:[`Composable dùng để đăng ký theo dõi trạng thái tải toàn cục trong `,c.jsx(n.strong,{children:`Vue 3`}),`. Hàm đọc trạng thái ban đầu từ `,c.jsx(n.code,{children:`Loading.is()`}),`, lắng nghe các sự kiện tải toàn cục trên trình duyệt và trả về một tham chiếu phản ứng `,c.jsx(n.strong,{children:`chỉ đọc`}),` được bọc bởi `,c.jsx(n.code,{children:`computed`}),`.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phản ứng chỉ đọc`}),`: Trả về `,c.jsx(n.code,{children:`ShallowRef<boolean>`}),` thông qua `,c.jsx(n.code,{children:`computed`}),`, giúp ngăn chặn việc thay đổi giá trị trực tiếp từ bên ngoài.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động dọn dẹp`}),`: Khi được gọi bên trong component hoặc một `,c.jsx(n.code,{children:`effectScope`}),` đang hoạt động, trình lắng nghe sự kiện sẽ tự động được gỡ bỏ qua `,c.jsx(n.code,{children:`onScopeDispose`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hoạt động ngoài scope`}),`: Khi được gọi bên ngoài `,c.jsx(n.code,{children:`effectScope`}),` đang hoạt động, trình lắng nghe sự kiện trên trình duyệt sẽ tồn tại trong suốt vòng đời của trang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn cho SSR`}),`: Sử dụng `,c.jsx(n.code,{children:`isDomRuntime()`}),` để bỏ qua việc đăng ký sự kiện DOM trên máy chủ nhưng vẫn đọc được trạng thái tải ban đầu.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Trả về (`,c.jsx(n.code,{children:`ShallowRef<boolean>`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Tham chiếu phản ứng chỉ đọc tới trạng thái tải toàn cục hiện tại.`}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { effectScope } from 'vue'
import { useLoadingRef } from '@dxtmisha/functional'

// Bên trong setup() của component — tự động dọn dẹp khi unmount
const isLoading = useLoadingRef()

// Bên ngoài component — quản lý vòng đời thủ công bằng effectScope
const scope = effectScope()
const scopedLoading = scope.run(() => useLoadingRef())

// Dừng lắng nghe khi không còn cần thiết
scope.stop()
`})}),`
`,c.jsx(n.h2,{id:`ssr-và-khởi-tạo`,children:`SSR và khởi tạo`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phía máy chủ (SSR)`}),`: `,c.jsx(n.code,{children:`isDomRuntime()`}),` trả về `,c.jsx(n.code,{children:`false`}),`. Chỉ giá trị ban đầu từ `,c.jsx(n.code,{children:`Loading.is()`}),` được đọc; không có trình lắng nghe sự kiện nào được đăng ký trên trình duyệt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phía trình duyệt (DOM)`}),`: Đăng ký trình lắng nghe qua `,c.jsx(n.code,{children:`Loading.registrationEvent`}),` để cập nhật `,c.jsx(n.code,{children:`shallowRef`}),` nội bộ mỗi khi có `,c.jsx(n.code,{children:`CustomEvent<LoadingDetail>`}),`. Nếu `,c.jsx(n.code,{children:`getCurrentScope()`}),` trả về một scope đang hoạt động, `,c.jsx(n.code,{children:`Loading.unregistrationEvent`}),` sẽ được lên lịch gọi trong `,c.jsx(n.code,{children:`onScopeDispose`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};