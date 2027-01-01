import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/RouterItemRef - Quản lý Vue Router`}),`
`,c.jsx(t.h1,{id:`lớp-routeritemref`,children:`Lớp RouterItemRef`}),`
`,c.jsxs(t.p,{children:[`Facade tĩnh cho Vue Router đã đăng ký qua `,c.jsx(t.code,{children:`ServerStorage`}),`. Phân giải tuyến có tên thành thuộc tính href và thực hiện điều hướng.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Liên kết có tên`}),` — giữ params, query, hash và đường dẫn cơ sở của router.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đăng ký`}),` — `,c.jsx(t.code,{children:`set()`}),` thay thế, `,c.jsx(t.code,{children:`setOneTime()`}),` chỉ đặt khi chưa có.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Router tùy chọn`}),` — chưa đăng ký cho liên kết undefined hoặc thuộc tính href rỗng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`rawToHref()`}),` chỉ xử lý đối tượng có `,c.jsx(t.code,{children:`name`}),` kiểu chuỗi; đối tượng path và chuỗi URL trả `,c.jsx(t.code,{children:`{}`}),`. Tên tuyến không biết có thể gây lỗi Vue Router. `,c.jsx(t.code,{children:`push()`}),` trả `,c.jsx(t.code,{children:`void`}),`, không trả promise điều hướng; dùng router trực tiếp khi cần chờ hoặc xử lý lỗi. Khởi tạo lưu trữ yêu cầu trước SSR.`]}),`
`,c.jsx(t.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { RouterItemRef } from '@dxtmisha/functional'
import { createMemoryHistory, createRouter } from 'vue-router'

const router = /*#__PURE__*/ createRouter({
  history: createMemoryHistory('/app/'),
  routes: [{ path: '/users/:id', name: 'user', component: { render: () => null } }]
})
RouterItemRef.set(router)
const href = /*#__PURE__*/ RouterItemRef.getHref('user', { id: 0 }, { page: 1 }, '#details')
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`đăng-ký`,children:`Đăng ký`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`get(): Router | undefined`}),` — Trả router đã đăng ký; lúc chạy có thể chưa có.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`set(router: Router): void`}),` — Lưu hoặc thay router trong ngữ cảnh hiện tại.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setOneTime(router: Router): void`}),` — Chỉ đăng ký router khi chưa lưu router nào.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`liên-kết-và-điều-hướng`,children:`Liên kết và điều hướng`}),`
`,c.jsx(t.h4,{id:`getlink`,children:c.jsx(t.code,{children:`getLink`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getLink( name: string, params?: RouteParamsRawGeneric, query?: LocationQueryRaw, hash?: string ): string | undefined`})}),`
`,c.jsxs(t.p,{children:[`Phân giải vị trí có tên thành `,c.jsx(t.code,{children:`router.resolve(...).href`}),`; trả `,c.jsx(t.code,{children:`undefined`}),` nếu chưa có router.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên tuyến đã đăng ký.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`params?: RouteParamsRawGeneric`}),` — Tham số tuyến có tên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`query?: LocationQueryRaw`}),` — Tham số truy vấn tuyến.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hash?: string`}),` — Phân đoạn tuyến gồm dấu # đầu.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Chuỗi được yêu cầu hoặc undefined khi không có.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const link = /*#__PURE__*/ RouterItemRef.getLink('user', { id: 0 }, { page: 1 }, '#details')
`})}),`
`,c.jsx(t.h4,{id:`gethref`,children:c.jsx(t.code,{children:`getHref`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getHref( name?: string, params?: RouteParamsRawGeneric, query?: LocationQueryRaw, hash?: string ): ConstrHrefProps`})}),`
`,c.jsxs(t.p,{children:[`Trả `,c.jsx(t.code,{children:`{ href }`}),` cho liên kết phân giải không rỗng, ngược lại `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string`}),` — Tên tuyến đã đăng ký.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`params?: RouteParamsRawGeneric`}),` — Tham số tuyến có tên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`query?: LocationQueryRaw`}),` — Tham số truy vấn tuyến.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hash?: string`}),` — Phân đoạn tuyến gồm dấu # đầu.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ConstrHrefProps`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const props = /*#__PURE__*/ RouterItemRef.getHref('user', { id: 0 })
`})}),`
`,c.jsx(t.h4,{id:`rawtohref`,children:c.jsx(t.code,{children:`rawToHref`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`rawToHref( to?: string | RouteLocationRaw ): ConstrHrefProps`})}),`
`,c.jsx(t.p,{children:`Chuyển vị trí thô có tên thành thuộc tính href, giữ params, query và hash.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to?: string | RouteLocationRaw`}),` — Vị trí tuyến thô.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ConstrHrefProps`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const props = /*#__PURE__*/ RouterItemRef.rawToHref({ name: 'user', params: { id: 0 }, hash: '#details' })
`})}),`
`,c.jsx(t.h4,{id:`push`,children:c.jsx(t.code,{children:`push`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`push(to: string | RouteLocationRaw): void`})}),`
`,c.jsx(t.p,{children:`Bắt đầu điều hướng khi router đã đăng ký.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to: string | RouteLocationRaw`}),` — Vị trí tuyến thô.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`}),` — Không có giá trị trả về.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`RouterItemRef.push({ name: 'user', params: { id: 0 } })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};