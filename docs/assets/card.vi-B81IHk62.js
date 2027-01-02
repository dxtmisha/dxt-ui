import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,d as r,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/wiki/styles/# Thẻ demo`}),`
`,l.jsx(t.h1,{id:`thẻ-demo`,children:`Thẻ demo`}),`
`,l.jsxs(t.p,{children:[`Class `,l.jsx(t.code,{children:`.wiki-storybook-card`}),` và các phần tử nội bộ của nó được thiết kế để tạo các thẻ trình diễn tiêu chuẩn cho các component với chiều rộng cố định là `,l.jsx(t.strong,{children:`320px`}),`.`]}),`
`,l.jsx(t.h2,{id:`cấu-trúc-thẻ`,children:`Cấu trúc Thẻ`}),`
`,l.jsx(t.p,{children:`Một thẻ bao gồm nhiều khối được đặt tên:`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-card`}),`: Lớp bọc chính với đường viền, bo góc và ẩn nội dung tràn (`,l.jsx(t.code,{children:`overflow: hidden`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-card__image`}),`: Khối cho hình nền với chiều cao cố định `,l.jsx(t.strong,{children:`128px`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-card__content`}),`: Khu vực nội dung với sắp xếp dọc và khoảng đệm nội bộ `,l.jsx(t.strong,{children:`16px`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-card__label`}),`: Văn bản tiêu đề với kích thước phông chữ `,l.jsx(t.strong,{children:`20px`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-card__information`}),`: Văn bản bổ sung cho các mô tả ngắn.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-card__actions`}),`: Một hàng ngang cho các nút bấm ở dưới cùng.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-card">
  <div class="wiki-storybook-card__image" style="background-image: ..."></div>
  <div class="wiki-storybook-card__content">
    <div class="wiki-storybook-card__label">Tiêu đề</div>
    <div class="wiki-storybook-card__information">Mô tả...</div>
    <div class="wiki-storybook-card__actions">
      <button class="wiki-storybook-button">Nút bấm</button>
    </div>
  </div>
</div>
`})}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-card`,children:[l.jsx(`div`,{class:`wiki-storybook-card__image`,style:{backgroundImage:`url(https://picsum.photos/320/128)`}}),l.jsxs(`div`,{class:`wiki-storybook-card__content`,children:[l.jsx(`div`,{class:`wiki-storybook-card__label`,children:`Tiêu đề thẻ`}),l.jsx(`div`,{class:`wiki-storybook-card__information`,children:l.jsx(t.p,{children:`Mô tả hoặc thông tin bổ sung về component được hiển thị trong thẻ này.`})}),l.jsxs(`div`,{class:`wiki-storybook-card__actions`,children:[l.jsx(`button`,{class:`wiki-storybook-button`,children:`Hành động 1`}),l.jsx(`button`,{class:`wiki-storybook-button`,children:`Hành động 2`})]})]})]})})]})}function c(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{c as default};