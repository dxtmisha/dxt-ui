import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{d as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/wiki/styles/# Tiện ích Bố cục`}),`
`,l.jsx(n.h1,{id:`tiện-ích-bố-cục`,children:`Tiện ích Bố cục`}),`
`,l.jsx(n.p,{children:`Tập hợp các class CSS để tổ chức cấu trúc không gian cho các khu vực trình diễn trong Storybook và Wiki. Những class này giúp bạn nhanh chóng tạo lưới (grid), khung linh hoạt (flex) và giới hạn chiều rộng nội dung.`}),`
`,l.jsxs(n.p,{children:[`Tất cả các class đều có tiền tố `,l.jsx(n.code,{children:`.wiki-storybook-`}),`.`]}),`
`,l.jsx(n.h2,{id:`thẻ-chứa`,children:`Thẻ chứa`}),`
`,l.jsxs(n.p,{children:[`Class `,l.jsx(n.code,{children:`.wiki-storybook-container`}),` khởi tạo một thẻ chứa loại `,l.jsx(n.code,{children:`inline-size`}),`. Điều này cho phép các phần tử con sử dụng các truy vấn `,l.jsx(n.code,{children:`@container`}),`.`]}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-container">
  <!-- Nội dung phản hồi theo chiều rộng của thẻ chứa này -->
</div>
`})}),`
`,l.jsx(n.h2,{id:`lưới`,children:`Lưới`}),`
`,l.jsxs(n.p,{children:[`Class `,l.jsx(n.code,{children:`.wiki-storybook-group`}),` tạo ra một thẻ chứa CSS Grid với 12 cột và khoảng cách (gap) tiêu chuẩn là `,l.jsx(n.code,{children:`8px`}),`.`]}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-group">
  <div class="wiki-storybook-item wiki-storybook-item--squared--xs">Span XS</div>
  <div class="wiki-storybook-item wiki-storybook-item--squared--xs">Span XS</div>
  <div class="wiki-storybook-item wiki-storybook-item--squared--sm">Span SM</div>
</div>
`})}),`
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-group`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`Span XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`Span XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--squared--sm`,children:`Span SM`})]})}),`
`,l.jsx(n.h2,{id:`bố-cục-linh-hoạt`,children:`Bố cục linh hoạt`}),`
`,l.jsx(n.p,{children:`Các tiện ích để nhanh chóng căn chỉnh các phần tử theo chiều ngang hoặc chiều dọc.`}),`
`,l.jsx(n.h3,{id:`flex-tiêu-chuẩn`,children:`Flex tiêu chuẩn`}),`
`,l.jsxs(n.p,{children:[`Class `,l.jsx(n.code,{children:`.wiki-storybook-flex`}),` — sắp xếp theo hàng ngang, tự động xuống dòng với khoảng cách `,l.jsx(n.code,{children:`8px`}),`.`]}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-flex">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-flex`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})}),`
`,l.jsx(n.h3,{id:`căn-giữa-flex-center`,children:`Căn giữa (Flex Center)`}),`
`,l.jsxs(n.p,{children:[`Class `,l.jsx(n.code,{children:`.wiki-storybook-flex-center`}),` căn chỉnh nội dung chính xác ở giữa.`]}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-flex-center">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-center`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})}),`
`,l.jsx(n.h3,{id:`căn-giữa-theo-chiều-dọc-flex-align-center`,children:`Căn giữa theo chiều dọc (Flex Align Center)`}),`
`,l.jsxs(n.p,{children:[`Class `,l.jsx(n.code,{children:`.wiki-storybook-flex-align-center`}),` căn chỉnh các phần tử theo chiều ngang với căn giữa theo chiều dọc.`]}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-flex-align-center">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-align-center`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})}),`
`,l.jsx(n.h3,{id:`xếp-chồng-dọc-flex-column`,children:`Xếp chồng dọc (Flex Column)`}),`
`,l.jsxs(n.p,{children:[`Class `,l.jsx(n.code,{children:`.wiki-storybook-flex-column`}),` sắp xếp các phần tử theo chiều dọc với khoảng cách `,l.jsx(n.code,{children:`16px`}),`.`]}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-flex-column">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-column`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};