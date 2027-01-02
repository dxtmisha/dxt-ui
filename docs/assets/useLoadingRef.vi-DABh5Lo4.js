import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useLoadingRef - Trạng thái tải`}),`
`,c.jsx(t.h1,{id:`useloadingref`,children:c.jsx(t.code,{children:`useLoadingRef`})}),`
`,c.jsxs(t.p,{children:[`Composable dùng để đăng ký theo dõi trạng thái tải toàn cục trong `,c.jsx(t.strong,{children:`Vue 3`}),`. Hàm đọc trạng thái ban đầu từ `,c.jsx(t.code,{children:`Loading.is()`}),`, lắng nghe các sự kiện tải toàn cục trên trình duyệt và trả về một tham chiếu phản ứng `,c.jsx(t.strong,{children:`chỉ đọc`}),` được bọc bởi `,c.jsx(t.code,{children:`computed`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phản ứng chỉ đọc`}),`: Trả về `,c.jsx(t.code,{children:`ShallowRef<boolean>`}),` thông qua `,c.jsx(t.code,{children:`computed`}),`, giúp ngăn chặn việc thay đổi giá trị trực tiếp từ bên ngoài.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động dọn dẹp`}),`: Khi được gọi bên trong component hoặc một `,c.jsx(t.code,{children:`effectScope`}),` đang hoạt động, trình lắng nghe sự kiện sẽ tự động được gỡ bỏ qua `,c.jsx(t.code,{children:`onScopeDispose`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hoạt động ngoài scope`}),`: Khi được gọi bên ngoài `,c.jsx(t.code,{children:`effectScope`}),` đang hoạt động, trình lắng nghe sự kiện trên trình duyệt sẽ tồn tại trong suốt vòng đời của trang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn cho SSR`}),`: Sử dụng `,c.jsx(t.code,{children:`isDomRuntime()`}),` để bỏ qua việc đăng ký sự kiện DOM trên máy chủ nhưng vẫn đọc được trạng thái tải ban đầu.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Trả về (`,c.jsx(t.code,{children:`ShallowRef<boolean>`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Tham chiếu phản ứng chỉ đọc tới trạng thái tải toàn cục hiện tại.`}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { effectScope } from 'vue'
import { useLoadingRef } from '@dxtmisha/functional'

// Bên trong setup() của component — tự động dọn dẹp khi unmount
const isLoading = useLoadingRef()

// Bên ngoài component — quản lý vòng đời thủ công bằng effectScope
const scope = effectScope()
const scopedLoading = scope.run(() => useLoadingRef())

// Dừng lắng nghe khi không còn cần thiết
scope.stop()
`})}),`
`,c.jsx(t.h2,{id:`ssr-và-khởi-tạo`,children:`SSR và khởi tạo`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phía máy chủ (SSR)`}),`: `,c.jsx(t.code,{children:`isDomRuntime()`}),` trả về `,c.jsx(t.code,{children:`false`}),`. Chỉ giá trị ban đầu từ `,c.jsx(t.code,{children:`Loading.is()`}),` được đọc; không có trình lắng nghe sự kiện nào được đăng ký trên trình duyệt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phía trình duyệt (DOM)`}),`: Đăng ký trình lắng nghe qua `,c.jsx(t.code,{children:`Loading.registrationEvent`}),` để cập nhật `,c.jsx(t.code,{children:`shallowRef`}),` nội bộ mỗi khi có `,c.jsx(t.code,{children:`CustomEvent<LoadingDetail>`}),`. Nếu `,c.jsx(t.code,{children:`getCurrentScope()`}),` trả về một scope đang hoạt động, `,c.jsx(t.code,{children:`Loading.unregistrationEvent`}),` sẽ được lên lịch gọi trong `,c.jsx(t.code,{children:`onScopeDispose`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};