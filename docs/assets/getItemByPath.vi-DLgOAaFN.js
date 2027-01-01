import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/getItemByPath - Truy xuất thuộc tính lồng sâu`}),`
`,c.jsx(t.h1,{id:`getitembypath`,children:c.jsx(t.code,{children:`getItemByPath`})}),`
`,c.jsxs(t.p,{children:[`Một tiện ích giúp trích xuất giá trị an toàn từ một đối tượng lồng ghép sâu, sử dụng chuỗi đường dẫn có các khóa được phân tách bằng dấu chấm (`,c.jsx(t.code,{children:`.`}),`). Nếu thuộc tính hoặc bất kỳ nhánh trong đường dẫn nào không được tìm thấy, hàm sẽ trả về `,c.jsx(t.code,{children:`undefined`}),` theo cách bắt lỗi an toàn (giúp ngăn chặn lỗi `,c.jsx(t.em,{children:`Cannot read properties of undefined`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Lưu ý:`}),` Hàm này hỗ trợ truyền vào một kiểu generic `,c.jsx(t.code,{children:`R`}),` (mặc định là `,c.jsx(t.code,{children:`string`}),`) cho giá trị trả về. Hàm hỗ trợ tìm kiếm phần tử của mảng bằng cách sử dụng các chỉ mục chuỗi số ở trong đường dẫn (ví dụ: `,c.jsx(t.code,{children:`"list.0.name"`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: T | null | undefined`}),` — Đối tượng mục tiêu (`,c.jsx(t.code,{children:`T extends Record<string, unknown>`}),`) cần duyệt giá trị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — Đường dẫn để tìm thuộc tính phân tách bằng dấu chấm (`,c.jsx(t.code,{children:`.`}),` - ví dụ: `,c.jsx(t.code,{children:`"user.address.city"`}),` hoặc `,c.jsx(t.code,{children:`"list.1.id"`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`R | undefined`}),` — Giá trị của thuộc tính được yêu cầu (kiểu `,c.jsx(t.code,{children:`R`}),`), hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu bất kỳ nhánh phụ nào chưa tồn tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getItemByPath } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};