import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,d as r,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/wiki/styles/# Tiện ích Bố cục`}),`
`,l.jsx(t.h1,{id:`tiện-ích-bố-cục`,children:`Tiện ích Bố cục`}),`
`,l.jsx(t.p,{children:`Tập hợp các class CSS để tổ chức cấu trúc không gian cho các khu vực trình diễn trong Storybook và Wiki. Những class này giúp bạn nhanh chóng tạo lưới (grid), khung linh hoạt (flex) và giới hạn chiều rộng nội dung.`}),`
`,l.jsxs(t.p,{children:[`Tất cả các class đều có tiền tố `,l.jsx(t.code,{children:`.wiki-storybook-`}),`.`]}),`
`,l.jsx(t.h2,{id:`thẻ-chứa`,children:`Thẻ chứa`}),`
`,l.jsxs(t.p,{children:[`Class `,l.jsx(t.code,{children:`.wiki-storybook-container`}),` khởi tạo một thẻ chứa loại `,l.jsx(t.code,{children:`inline-size`}),`. Điều này cho phép các phần tử con sử dụng các truy vấn `,l.jsx(t.code,{children:`@container`}),`.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-container">
  <!-- Nội dung phản hồi theo chiều rộng của thẻ chứa này -->
</div>
`})}),`
`,l.jsx(t.h2,{id:`lưới`,children:`Lưới`}),`
`,l.jsxs(t.p,{children:[`Class `,l.jsx(t.code,{children:`.wiki-storybook-group`}),` tạo ra một thẻ chứa CSS Grid với 12 cột và khoảng cách (gap) tiêu chuẩn là `,l.jsx(t.code,{children:`8px`}),`.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-group">
  <div class="wiki-storybook-item wiki-storybook-item--squared--xs">Span XS</div>
  <div class="wiki-storybook-item wiki-storybook-item--squared--xs">Span XS</div>
  <div class="wiki-storybook-item wiki-storybook-item--squared--sm">Span SM</div>
</div>
`})}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-group`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`Span XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`Span XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--squared--sm`,children:`Span SM`})]})}),`
`,l.jsx(t.h2,{id:`bố-cục-linh-hoạt`,children:`Bố cục linh hoạt`}),`
`,l.jsx(t.p,{children:`Các tiện ích để nhanh chóng căn chỉnh các phần tử theo chiều ngang hoặc chiều dọc.`}),`
`,l.jsx(t.h3,{id:`flex-tiêu-chuẩn`,children:`Flex tiêu chuẩn`}),`
`,l.jsxs(t.p,{children:[`Class `,l.jsx(t.code,{children:`.wiki-storybook-flex`}),` — sắp xếp theo hàng ngang, tự động xuống dòng với khoảng cách `,l.jsx(t.code,{children:`8px`}),`.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-flex">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-flex`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})}),`
`,l.jsx(t.h3,{id:`căn-giữa-flex-center`,children:`Căn giữa (Flex Center)`}),`
`,l.jsxs(t.p,{children:[`Class `,l.jsx(t.code,{children:`.wiki-storybook-flex-center`}),` căn chỉnh nội dung chính xác ở giữa.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-flex-center">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-center`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})}),`
`,l.jsx(t.h3,{id:`căn-giữa-theo-chiều-dọc-flex-align-center`,children:`Căn giữa theo chiều dọc (Flex Align Center)`}),`
`,l.jsxs(t.p,{children:[`Class `,l.jsx(t.code,{children:`.wiki-storybook-flex-align-center`}),` căn chỉnh các phần tử theo chiều ngang với căn giữa theo chiều dọc.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-flex-align-center">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-align-center`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})}),`
`,l.jsx(t.h3,{id:`xếp-chồng-dọc-flex-column`,children:`Xếp chồng dọc (Flex Column)`}),`
`,l.jsxs(t.p,{children:[`Class `,l.jsx(t.code,{children:`.wiki-storybook-flex-column`}),` sắp xếp các phần tử theo chiều dọc với khoảng cách `,l.jsx(t.code,{children:`16px`}),`.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-flex-column">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-column`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})})]})}function c(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{c as default};