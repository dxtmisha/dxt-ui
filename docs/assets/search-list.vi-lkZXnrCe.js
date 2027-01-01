import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/9. Tìm kiếm danh sách`}),`
`,c.jsx(r.h1,{id:`tìm-kiếm-danh-sách`,children:`Tìm kiếm danh sách`}),`
`,c.jsxs(r.p,{children:[`Lớp `,c.jsx(r.code,{children:`SearchList`}),` là một công cụ mạnh mẽ để tổ chức tìm kiếm và lọc phản hồi trong các mảng đối tượng. Nó đóng gói logic so khớp (matcher), quản lý trạng thái truy vấn và định dạng kết quả, bao gồm cả làm nổi bật các kết quả khớp.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`import { SearchList } from '@dxtmisha/functional-basic'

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
`,c.jsx(r.h2,{id:`quản-lý-dữ-liệu`,children:`Quản lý dữ liệu`}),`
`,c.jsx(r.p,{children:`Bạn có thể thay đổi linh hoạt cả danh sách dữ liệu và tập hợp các cột tìm kiếm mà không cần khởi động lại logic tìm kiếm.`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`// Cập nhật danh sách dữ liệu
search.setList(newData)

// Thay đổi các cột mục tiêu
search.setColumns(['Category'])
`})}),`
`,c.jsx(r.h2,{id:`tinh-chỉnh`,children:`Tinh chỉnh`}),`
`,c.jsxs(r.p,{children:[`Hành vi tìm kiếm có thể được quản lý thông qua các tùy chọn, chẳng hạn như buộc hệ thống trả về tất cả các mục trong khi đánh dấu các kết quả khớp bằng cờ `,c.jsx(r.code,{children:`selected`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`const search = new SearchList(data, ['name'], '', {
  returnEverything: true // Trả về toàn bộ danh sách, không chỉ các kết quả khớp
})

search.setValue('apple')
const list = search.to() 
// list sẽ chứa tất cả các mục, nhưng 'Apple' sẽ có selected: true
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};