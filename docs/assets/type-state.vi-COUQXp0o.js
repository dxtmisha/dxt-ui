import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/properties/types/Trạng thái (state)`}),`
`,c.jsx(t.h1,{id:`trạng-thái-state`,children:`Trạng thái (state)`}),`
`,c.jsxs(t.p,{children:[`Type cấu trúc `,c.jsx(t.code,{children:`state`}),` được sinh ra để đặc tả các luồng biến thể, chế độ tương tác phụ trợ, hoặc lưới modifier đa dạng (như size grid). Phân bổ Type này sẽ ấn định cỗ máy Compiler gen dòng mã class CSS modifier tuân thủ nguyên lý BEM đính trực tiếp vào block cha (Ví dụ: `,c.jsx(t.code,{children:`&--primary`}),` hoặc chuỗi phức hợp `,c.jsx(t.code,{children:`&--size-sm`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Lập trình viên có thể khởi tạo state bằng mã phím tắt rút gọn `,c.jsx(t.code,{children:`~`}),` hoặc ghim cứng bằng lệnh qua định danh tham số `,c.jsx(t.code,{children:`_type: "state"`}),`. Trong lõi `,c.jsx(t.code,{children:`dxt-ui`}),`, mọi state khởi tạo sẽ tự động rễ bám sâu vào lớp type (`,c.jsx(t.code,{children:`props.ts`}),`) lẫn luồng chốt class binding reactive của Vue.`]}),`
`,c.jsx(t.p,{children:`Bên trong hệ sinh thái của compiler, chúng ta phân tách làm hai thủ pháp chủ đạo:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trạng thái đơn lẻ:`}),` Được trưng dụng cho các cờ boolean cơ sở (Ví dụ: thiết lập `,c.jsx(t.code,{children:`~primary`}),`). Compiler sẽ đúc thẳng tắp ra class modifier gốc (`,c.jsx(t.code,{children:`&--primary`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trạng thái gom nhóm đa cực:`}),` Được trưng dụng cho bộ thông số nhiều lớp giá trị (Ví dụ: scale `,c.jsx(t.code,{children:`~size`}),`). Các nhánh lồng bên trong sẽ ép dính thành chuỗi modifier ghép nối tiếp (`,c.jsx(t.code,{children:`&--size-sm`}),`).`]}),`
`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Khóa `,c.jsx(t.code,{children:`_default`}),` xác định giá trị cơ sở mặc định trong quá trình khởi tạo component. Cờ Boolean nhận trạng thái `,c.jsx(t.code,{children:`true`}),`, trong khi các tham số nhóm yêu cầu chuỗi định danh của node mục tiêu (ví dụ: `,c.jsx(t.code,{children:`"md"`}),`). Compiler sẽ tự động dịch chuyển thiết lập này thành giá trị ẩn định trong cấu hình `,c.jsx(t.code,{children:`props.ts`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`File Cấu hình Đầu vào (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "padding": "12px",
    
    "~primary": {                // Trạng thái cục bộ (lối tắt ~)
      "background-color": "blue",
      "_default": true           // Cấu hình cờ boolean mặc định
    },
    
    "disabled": {                // Khai báo explicit state
      "_type": "state",
      "opacity": "0.5"
    },
    
    "~size": {                   // Gom nhóm trạng thái đa cực
      "sm": { "height": "32px" },
      "md": { "height": "40px" },
      "_default": "md"           // Cấu hình string mặc định
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Kết quả Biên dịch Dự kiến (SCSS Output):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  padding: 12px;

  &--primary { background-color: blue; }
  &--disabled { opacity: 0.5; }
  &--size-sm { height: 32px; }
  &--size-md { height: 40px; }
}
`})}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Đồng bộ Tích hợp Vue (`,c.jsx(t.code,{children:`props.ts`}),` và `,c.jsx(t.code,{children:`Component.vue`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// --- props.ts ---
primary?: boolean
disabled?: boolean
size?: 'sm' | 'md'

// --- Component.vue (dynamic class bindings) ---
'd1-button--primary': props.primary,
'd1-button--disabled': props.disabled,
[\`d1-button--size--\${props.size}\`]: inArray(propsValues.size, props.size)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};