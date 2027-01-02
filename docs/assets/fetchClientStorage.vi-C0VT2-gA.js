import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/figma/Functions/fetchClientStorage - Lấy dữ liệu từ bộ nhớ client`}),`
`,l.jsx(t.h1,{id:`fetchclientstorage`,children:l.jsx(t.code,{children:`fetchClientStorage`})}),`
`,l.jsxs(t.p,{children:[`Một tiện ích để lấy dữ liệu từ bộ nhớ client (`,l.jsx(t.code,{children:`clientStorage`}),`) của Figma. Nó tạo điều kiện giao tiếp giữa giao diện người dùng (UI) và phần plugin để truy xuất các giá trị đã lưu trữ.`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`name: string`}),` — Tên khóa trong bộ nhớ client.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`callback: (value: T) => void`}),` — Hàm được thực thi sau khi dữ liệu được truy xuất.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`defaultValue?: T`}),` — (Tùy chọn) Giá trị mặc định được trả về nếu khóa bộ nhớ không tồn tại.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`isOnce: boolean = true`}),` — Nếu `,l.jsx(t.code,{children:`true`}),`, hàm callback sẽ chỉ được thực thi một lần.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { fetchClientStorage } from '@dxtmisha/figma'

// 1. Cách sử dụng cơ bản với giá trị chuỗi
fetchClientStorage<string>('user-theme', (theme) => {
console.log('Giao diện hiện tại:', theme)
}, 'light')

// 2. Lấy một đối tượng (object)
interface UserSettings {
notifications: boolean
zoom: number
}

fetchClientStorage<UserSettings>('settings', (settings) => {
console.log('Cài đặt người dùng:', settings)
}, { notifications: true, zoom: 100 })

// 3. Đăng ký nhận cập nhật liên tục (isOnce = false)
fetchClientStorage<number>('counter', (count) => {
console.log('Bộ đếm đã cập nhật:', count)
}, 0, false)
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};