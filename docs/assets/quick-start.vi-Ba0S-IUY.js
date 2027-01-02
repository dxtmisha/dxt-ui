import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/properties/1. Bắt đầu nhanh`}),`
`,c.jsx(t.h1,{id:`bắt-đầu-nhanh`,children:`Bắt đầu nhanh`}),`
`,c.jsxs(t.p,{children:[`Hướng dẫn này giúp bạn nhanh chóng nắm vững cách làm việc với tệp `,c.jsx(t.code,{children:`properties.json`}),` thông qua ví dụ về một UI component điển hình. Tệp này đóng vai trò là `,c.jsx(t.strong,{children:`nguồn chân lý duy nhất (single source of truth)`}),` — từ đó cả style (SCSS) và giao diện lập trình (TypeScript Props) đều được tạo ra tự động.`]}),`
`,c.jsx(t.h2,{id:`1-thuộc-tính-cơ-bản-và-tokens`,children:`1. Thuộc tính cơ bản và Tokens`}),`
`,c.jsxs(t.p,{children:[`Thay vì sử dụng các giá trị cố định (HEX, px), hãy luôn sử dụng hệ thống design token `,c.jsx(t.code,{children:`{sys...}`}),`. Điều này đảm bảo hỗ trợ thay đổi giao diện (themes) và tính nhất quán của thiết kế.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "padding": "{sys.spacing.md}",
  "background-color": "{sys.palette.surface}",
  "border-radius": "{sys.rounded.md}"
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Kết quả (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.component {
  padding: var(--sys-spacing-md);
  background-color: var(--sys-palette-surface);
  border-radius: var(--sys-rounded-md);
}
`})}),`
`,c.jsx(t.h2,{id:`2-các-trạng-thái-states`,children:`2. Các trạng thái (States)`}),`
`,c.jsx(t.p,{children:`Sử dụng các khóa đã được quy định sẵn để mô tả tính tương tác (hover, focus, active, disabled).`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "hover": {
    "background-color": "{sys.palette.surfaceVariant}"
  },
  "disabled": {
    "opacity": "{sys.opacity.disabled}",
    "cursor": "not-allowed"
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Kết quả (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.component {
  &:hover { background-color: var(--sys-palette-surfaceVariant); }
  &:disabled { 
    opacity: var(--sys-opacity-disabled);
    cursor: not-allowed;
  }
}
`})}),`
`,c.jsxs(t.h2,{id:`3-các-biến-thể-dấu-hiệu-`,children:[`3. Các biến thể (Dấu hiệu `,c.jsx(t.code,{children:`~`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Để tạo ra một biến thể của component (ví dụ: `,c.jsx(t.code,{children:`primary`}),` hoặc `,c.jsx(t.code,{children:`secondary`}),`), hãy sử dụng tiền tố `,c.jsx(t.code,{children:`~`}),`. Các khóa này sẽ tự động được chuyển đổi thành `,c.jsx(t.strong,{children:`Props`}),` trong Vue/React và các BEM modifiers trong CSS.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "~primary": {
    "color": "{sys.palette.onPrimary}",
    "background-color": "{sys.palette.primary}",
    "_default": true
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Kết quả (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.component {
  &--primary {
    color: var(--sys-palette-onPrimary);
    background-color: var(--sys-palette-primary);
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Kết quả (TypeScript Props):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`type PropsToken = {
  primary?: boolean // Được tạo tự động
}
`})}),`
`,c.jsxs(t.h2,{id:`4-các-biến-tùy-chỉnh-_var`,children:[`4. Các biến tùy chỉnh (`,c.jsx(t.code,{children:`_var`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Nếu bạn cần một thuộc tính có sẵn dưới dạng biến CSS để điều khiển từ bên ngoài hoặc sử dụng trong script, hãy thêm cờ `,c.jsx(t.code,{children:`_var: true`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "height": {
    "value": "48px",
    "_var": true
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Kết quả (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.component {
  --component-height: 48px;
  height: var(--component-height);
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};