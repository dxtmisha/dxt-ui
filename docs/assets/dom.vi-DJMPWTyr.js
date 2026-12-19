import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/11. DOM & Phần tử`}),`
`,c.jsx(n.h1,{id:`dom--phần-tử`,children:`DOM & Phần tử`}),`
`,c.jsx(n.p,{children:`Bộ tiện ích để đơn giản hóa công việc với cây DOM. Bao gồm các phương thức để tra cứu phần tử an toàn, tạo nút động với các thuộc tính, cuộn thông minh và kiểm tra trạng thái đối tượng trong môi trường trình duyệt.`}),`
`,c.jsx(n.h2,{id:`truy-xuất-và-tra-cứu`,children:`Truy xuất và Tra cứu`}),`
`,c.jsx(n.p,{children:`Các hàm để trích xuất các phần tử bằng các bộ chọn hoặc tham chiếu với các kiểm tra môi trường chạy tự động.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { getElement, domQuerySelector } from '@dxtmisha/functional-basic'

// 1. Lấy một phần tử bằng bộ chọn hoặc tham chiếu
const container = getElement('#app')

// 2. Tìm kiếm phần tử an toàn theo bộ chọn CSS
const button = domQuerySelector('.btn-submit')
`})}),`
`,c.jsx(n.h2,{id:`tạo-và-thuộc-tính`,children:`Tạo và Thuộc tính`}),`
`,c.jsx(n.p,{children:`Một cách thuận tiện để tạo các cấu trúc HTML và quản lý các thuộc tính của chúng mà không cần sử dụng các API gốc cồng kềnh.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { createElement, setElementItem } from '@dxtmisha/functional-basic'

// 1. Tạo một phần tử div bên trong #app với các thuộc tính
const el = createElement(document.getElementById('app'), 'div', {
  className: 'p-4 active',
  innerHTML: '<span>Hello World</span>',
  id: 'dynamic-node'
})

// 2. Thiết lập/cập nhật các thuộc tính của phần tử
setElementItem(el, 'title', 'Chú thích khi di chuột')
`})}),`
`,c.jsx(n.h2,{id:`điều-hướng-và-cuộn`,children:`Điều hướng và Cuộn`}),`
`,c.jsx(n.p,{children:`Các tiện ích để quản lý việc cuộn vùng chứa và đảm bảo khả năng hiển thị của phần tử.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { goScrollTo, goScrollSmooth } from '@dxtmisha/functional-basic'

const list = getElement('.scroll-container')
const item = getElement('.target-item')

// 1. Cuộn vùng chứa đến một phần tử cụ thể
goScrollTo(list, item, 'smooth')

// 2. Cuộn mượt trang đến phần tử
goScrollSmooth(item)
`})}),`
`,c.jsx(n.h2,{id:`kiểm-tra-trạng-thái`,children:`Kiểm tra trạng thái`}),`
`,c.jsx(n.p,{children:`Các hàm trợ giúp để xác định loại phần tử và sự hiện diện của chúng trong tài liệu hiện tại.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { isAutofillElement, isAutofillEvent, isInDom, isElementVisible, isInput } from '@dxtmisha/functional-basic'

// 1. Kiểm tra xem một phần tử có được gắn vào DOM hay không
if (isInDom(el)) {
  console.log('Phần tử nằm trong cây DOM')
}

// 2. Kiểm tra xem một phần tử có hiển thị hay không (không bị ẩn bởi CSS)
if (isElementVisible(el)) {
  console.log('Phần tử hiển thị với người dùng')
}

// 3. Kiểm tra xem một nút có phải là trường nhập liệu hay không
if (isInput(el)) {
  el.focus()
}

// 4. Kiểm tra xem phần tử có đang được trình duyệt tự động điền hay không
if (isAutofillElement(el)) {
  console.log('Tự động điền của trình duyệt đang hoạt động')
}

// 5. Kiểm tra xem sự kiện input có do tự động điền của trình duyệt kích hoạt hay không
el.addEventListener('input', (event) => {
  if (isAutofillEvent(event)) {
    console.log('Sự kiện tự động điền')
  }
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};