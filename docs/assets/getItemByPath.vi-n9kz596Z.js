import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/getItemByPath - Truy xuất thuộc tính lồng sâu`}),`
`,c.jsx(n.h1,{id:`getitembypath`,children:c.jsx(n.code,{children:`getItemByPath`})}),`
`,c.jsxs(n.p,{children:[`Một tiện ích giúp trích xuất giá trị an toàn từ một đối tượng lồng ghép sâu, sử dụng chuỗi đường dẫn có các khóa được phân tách bằng dấu chấm (`,c.jsx(n.code,{children:`.`}),`). Nếu thuộc tính hoặc bất kỳ nhánh trong đường dẫn nào không được tìm thấy, hàm sẽ trả về `,c.jsx(n.code,{children:`undefined`}),` theo cách bắt lỗi an toàn (giúp ngăn chặn lỗi `,c.jsx(n.em,{children:`Cannot read properties of undefined`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Lưu ý:`}),` Hàm này hỗ trợ truyền vào một kiểu generic `,c.jsx(n.code,{children:`R`}),` (mặc định là `,c.jsx(n.code,{children:`string`}),`) cho giá trị trả về. Hàm hỗ trợ tìm kiếm phần tử của mảng bằng cách sử dụng các chỉ mục chuỗi số ở trong đường dẫn (ví dụ: `,c.jsx(n.code,{children:`"list.0.name"`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: T | null | undefined`}),` — Đối tượng mục tiêu (`,c.jsx(n.code,{children:`T extends Record<string, unknown>`}),`) cần duyệt giá trị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — Đường dẫn để tìm thuộc tính phân tách bằng dấu chấm (`,c.jsx(n.code,{children:`.`}),` - ví dụ: `,c.jsx(n.code,{children:`"user.address.city"`}),` hoặc `,c.jsx(n.code,{children:`"list.1.id"`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`R | undefined`}),` — Giá trị của thuộc tính được yêu cầu (kiểu `,c.jsx(n.code,{children:`R`}),`), hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu bất kỳ nhánh phụ nào chưa tồn tại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getItemByPath } from '@dxtmisha/functional-basic'

const data = {
  profile: {
    details: {
      bio: 'Lập trình viên giao diện'
    }
  },
  roles: ['admin', 'manager']
}

// Lấy giá trị thành công
console.log(getItemByPath(data, 'profile.details.bio')) // 'Lập trình viên giao diện'

// Lấy thuộc tính của mảng qua string index
console.log(getItemByPath(data, 'roles.0')) // 'admin'

// Xử lý báo lỗi thuộc tính lồng ghép bị khuyết an toàn
console.log(getItemByPath(data, 'profile.missing.key')) // undefined
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};