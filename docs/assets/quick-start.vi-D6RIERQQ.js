import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/properties/1. Bắt đầu nhanh`}),`
`,c.jsx(n.h1,{id:`bắt-đầu-nhanh`,children:`Bắt đầu nhanh`}),`
`,c.jsxs(n.p,{children:[`Hướng dẫn này giúp bạn nhanh chóng nắm vững cách làm việc với tệp `,c.jsx(n.code,{children:`properties.json`}),` thông qua ví dụ về một UI component điển hình. Tệp này đóng vai trò là `,c.jsx(n.strong,{children:`nguồn chân lý duy nhất (single source of truth)`}),` — từ đó cả style (SCSS) và giao diện lập trình (TypeScript Props) đều được tạo ra tự động.`]}),`
`,c.jsx(n.h2,{id:`1-thuộc-tính-cơ-bản-và-tokens`,children:`1. Thuộc tính cơ bản và Tokens`}),`
`,c.jsxs(n.p,{children:[`Thay vì sử dụng các giá trị cố định (HEX, px), hãy luôn sử dụng hệ thống design token `,c.jsx(n.code,{children:`{sys...}`}),`. Điều này đảm bảo hỗ trợ thay đổi giao diện (themes) và tính nhất quán của thiết kế.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "padding": "{sys.spacing.md}",
  "background-color": "{sys.palette.surface}",
  "border-radius": "{sys.rounded.md}"
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Kết quả (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.component {
  padding: var(--sys-spacing-md);
  background-color: var(--sys-palette-surface);
  border-radius: var(--sys-rounded-md);
}
`})}),`
`,c.jsx(n.h2,{id:`2-các-trạng-thái-states`,children:`2. Các trạng thái (States)`}),`
`,c.jsx(n.p,{children:`Sử dụng các khóa đã được quy định sẵn để mô tả tính tương tác (hover, focus, active, disabled).`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "hover": {
    "background-color": "{sys.palette.surfaceVariant}"
  },
  "disabled": {
    "opacity": "{sys.opacity.disabled}",
    "cursor": "not-allowed"
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Kết quả (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.component {
  &:hover { background-color: var(--sys-palette-surfaceVariant); }
  &:disabled { 
    opacity: var(--sys-opacity-disabled);
    cursor: not-allowed;
  }
}
`})}),`
`,c.jsxs(n.h2,{id:`3-các-biến-thể-dấu-hiệu-`,children:[`3. Các biến thể (Dấu hiệu `,c.jsx(n.code,{children:`~`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Để tạo ra một biến thể của component (ví dụ: `,c.jsx(n.code,{children:`primary`}),` hoặc `,c.jsx(n.code,{children:`secondary`}),`), hãy sử dụng tiền tố `,c.jsx(n.code,{children:`~`}),`. Các khóa này sẽ tự động được chuyển đổi thành `,c.jsx(n.strong,{children:`Props`}),` trong Vue/React và các BEM modifiers trong CSS.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "~primary": {
    "color": "{sys.palette.onPrimary}",
    "background-color": "{sys.palette.primary}",
    "_default": true
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Kết quả (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.component {
  &--primary {
    color: var(--sys-palette-onPrimary);
    background-color: var(--sys-palette-primary);
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Kết quả (TypeScript Props):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`type PropsToken = {
  primary?: boolean // Được tạo tự động
}
`})}),`
`,c.jsxs(n.h2,{id:`4-các-biến-tùy-chỉnh-_var`,children:[`4. Các biến tùy chỉnh (`,c.jsx(n.code,{children:`_var`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Nếu bạn cần một thuộc tính có sẵn dưới dạng biến CSS để điều khiển từ bên ngoài hoặc sử dụng trong script, hãy thêm cờ `,c.jsx(n.code,{children:`_var: true`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "height": {
    "value": "48px",
    "_var": true
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Kết quả (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.component {
  --component-height: 48px;
  height: var(--component-height);
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};