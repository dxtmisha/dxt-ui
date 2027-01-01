import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/9. Tìm kiếm danh sách`}),`
`,c.jsx(t.h1,{id:`tìm-kiếm-danh-sách`,children:`Tìm kiếm danh sách`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`SearchList`}),` là một công cụ mạnh mẽ để tổ chức tìm kiếm và lọc phản hồi trong các mảng đối tượng. Nó đóng gói logic so khớp (matcher), quản lý trạng thái truy vấn và định dạng kết quả, bao gồm cả làm nổi bật các kết quả khớp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { SearchList } from '@dxtmisha/functional-basic'

const data = [
  { id: 1, name: 'Apple', Category: 'Fruit' },
  { id: 2, name: 'Banana', Category: 'Fruit' }
]

// 1. Khởi tạo tìm kiếm trên các trường 'name' và 'Category'
const search = new SearchList(data, ['name', 'Category'])

// 2. Thiết lập giá trị tìm kiếm
search.setValue('app')

// 3. Lấy danh sách đã lọc
const results = search.to()
// [{ item: { id: 1, ... }, selected: true, ... }]
`})}),`
`,c.jsx(t.h2,{id:`quản-lý-dữ-liệu`,children:`Quản lý dữ liệu`}),`
`,c.jsx(t.p,{children:`Bạn có thể thay đổi linh hoạt cả danh sách dữ liệu và tập hợp các cột tìm kiếm mà không cần khởi động lại logic tìm kiếm.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Cập nhật danh sách dữ liệu
search.setList(newData)

// Thay đổi các cột mục tiêu
search.setColumns(['Category'])
`})}),`
`,c.jsx(t.h2,{id:`tinh-chỉnh`,children:`Tinh chỉnh`}),`
`,c.jsxs(t.p,{children:[`Hành vi tìm kiếm có thể được quản lý thông qua các tùy chọn, chẳng hạn như buộc hệ thống trả về tất cả các mục trong khi đánh dấu các kết quả khớp bằng cờ `,c.jsx(t.code,{children:`selected`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const search = new SearchList(data, ['name'], '', {
  returnEverything: true // Trả về toàn bộ danh sách, không chỉ các kết quả khớp
})

search.setValue('apple')
const list = search.to() 
// list sẽ chứa tất cả các mục, nhưng 'Apple' sẽ có selected: true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};