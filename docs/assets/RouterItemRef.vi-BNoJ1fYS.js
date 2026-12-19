import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Classes/RouterItemRef - Quản lý Vue Router`}),`
`,c.jsx(n.h1,{id:`lớp-routeritemref`,children:`Lớp RouterItemRef`}),`
`,c.jsxs(n.p,{children:[`Facade tĩnh cho Vue Router đã đăng ký qua `,c.jsx(n.code,{children:`ServerStorage`}),`. Phân giải tuyến có tên thành thuộc tính href và thực hiện điều hướng.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Liên kết có tên`}),` — giữ params, query, hash và đường dẫn cơ sở của router.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đăng ký`}),` — `,c.jsx(n.code,{children:`set()`}),` thay thế, `,c.jsx(n.code,{children:`setOneTime()`}),` chỉ đặt khi chưa có.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Router tùy chọn`}),` — chưa đăng ký cho liên kết undefined hoặc thuộc tính href rỗng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`rawToHref()`}),` chỉ xử lý đối tượng có `,c.jsx(n.code,{children:`name`}),` kiểu chuỗi; đối tượng path và chuỗi URL trả `,c.jsx(n.code,{children:`{}`}),`. Tên tuyến không biết có thể gây lỗi Vue Router. `,c.jsx(n.code,{children:`push()`}),` trả `,c.jsx(n.code,{children:`void`}),`, không trả promise điều hướng; dùng router trực tiếp khi cần chờ hoặc xử lý lỗi. Khởi tạo lưu trữ yêu cầu trước SSR.`]}),`
`,c.jsx(n.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { RouterItemRef } from '@dxtmisha/functional'
import { createMemoryHistory, createRouter } from 'vue-router'

const router = /*#__PURE__*/ createRouter({
  history: createMemoryHistory('/app/'),
  routes: [{ path: '/users/:id', name: 'user', component: { render: () => null } }]
})
RouterItemRef.set(router)
const href = /*#__PURE__*/ RouterItemRef.getHref('user', { id: 0 }, { page: 1 }, '#details')
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`đăng-ký`,children:`Đăng ký`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`get(): Router | undefined`}),` — Trả router đã đăng ký; lúc chạy có thể chưa có.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`set(router: Router): void`}),` — Lưu hoặc thay router trong ngữ cảnh hiện tại.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setOneTime(router: Router): void`}),` — Chỉ đăng ký router khi chưa lưu router nào.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`liên-kết-và-điều-hướng`,children:`Liên kết và điều hướng`}),`
`,c.jsx(n.h4,{id:`getlink`,children:c.jsx(n.code,{children:`getLink`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getLink( name: string, params?: RouteParamsRawGeneric, query?: LocationQueryRaw, hash?: string ): string | undefined`})}),`
`,c.jsxs(n.p,{children:[`Phân giải vị trí có tên thành `,c.jsx(n.code,{children:`router.resolve(...).href`}),`; trả `,c.jsx(n.code,{children:`undefined`}),` nếu chưa có router.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Tên tuyến đã đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`params?: RouteParamsRawGeneric`}),` — Tham số tuyến có tên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`query?: LocationQueryRaw`}),` — Tham số truy vấn tuyến.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hash?: string`}),` — Phân đoạn tuyến gồm dấu # đầu.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Chuỗi được yêu cầu hoặc undefined khi không có.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const link = /*#__PURE__*/ RouterItemRef.getLink('user', { id: 0 }, { page: 1 }, '#details')
`})}),`
`,c.jsx(n.h4,{id:`gethref`,children:c.jsx(n.code,{children:`getHref`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getHref( name?: string, params?: RouteParamsRawGeneric, query?: LocationQueryRaw, hash?: string ): ConstrHrefProps`})}),`
`,c.jsxs(n.p,{children:[`Trả `,c.jsx(n.code,{children:`{ href }`}),` cho liên kết phân giải không rỗng, ngược lại `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string`}),` — Tên tuyến đã đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`params?: RouteParamsRawGeneric`}),` — Tham số tuyến có tên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`query?: LocationQueryRaw`}),` — Tham số truy vấn tuyến.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hash?: string`}),` — Phân đoạn tuyến gồm dấu # đầu.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ConstrHrefProps`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const props = /*#__PURE__*/ RouterItemRef.getHref('user', { id: 0 })
`})}),`
`,c.jsx(n.h4,{id:`rawtohref`,children:c.jsx(n.code,{children:`rawToHref`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`rawToHref( to?: string | RouteLocationRaw ): ConstrHrefProps`})}),`
`,c.jsx(n.p,{children:`Chuyển vị trí thô có tên thành thuộc tính href, giữ params, query và hash.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to?: string | RouteLocationRaw`}),` — Vị trí tuyến thô.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ConstrHrefProps`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const props = /*#__PURE__*/ RouterItemRef.rawToHref({ name: 'user', params: { id: 0 }, hash: '#details' })
`})}),`
`,c.jsx(n.h4,{id:`push`,children:c.jsx(n.code,{children:`push`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`push(to: string | RouteLocationRaw): void`})}),`
`,c.jsx(n.p,{children:`Bắt đầu điều hướng khi router đã đăng ký.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to: string | RouteLocationRaw`}),` — Vị trí tuyến thô.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`}),` — Không có giá trị trả về.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`RouterItemRef.push({ name: 'user', params: { id: 0 } })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};