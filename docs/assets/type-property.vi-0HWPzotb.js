import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/properties/types/Thuộc tính (property)`}),`
`,c.jsx(t.h1,{id:`thuộc-tính-property`,children:`Thuộc tính (property)`}),`
`,c.jsxs(t.p,{children:[`Kiểu kiến trúc `,c.jsx(t.code,{children:`property`}),` đóng vai trò là nền tảng cốt lõi cơ sở của bộ máy generator. Việc thiết lập type này chỉ đạo trực tiếp compiler tiến hành kết xuất node mục tiêu thành một quy chuẩn thuộc tính Native CSS phổ quát đi kèm giá trị.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Nhận diện Tự động Phân bổ:`}),` Nếu không khai báo rõ tham số `,c.jsx(t.code,{children:`_type`}),` và bộ Parser không quét ra bất kỳ mã alias phím tắt nào gắn ở tiền tố key, hệ thống sẽ `,c.jsx(t.strong,{children:`tự động fallback mặc định`}),` gán node đó thành chuẩn `,c.jsx(t.code,{children:`property`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khai-báo-tiêu-chuẩn-ngầm-định-tĩnh`,children:`Khai báo Tiêu chuẩn (Ngầm định tĩnh)`}),`
`,c.jsxs(t.p,{children:[`Trong phần lớn nhu cầu sử dụng, việc gọi khai báo mảng `,c.jsx(t.code,{children:`property`}),` thủ công hoàn toàn thừa thãi. Bạn chỉ việc truyền vô một cặp key-value cơ bản (dạng số hoặc chuỗi literal), bộ máy Engine tự ngầm nắm thóp và xuất ra thuộc tính CSS tuần tự.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`File Cấu hình Đầu vào (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "padding": "12px 16px",
    "border-radius": "8px"
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Kết quả Biên dịch Dự kiến (SCSS Output):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  padding: 12px 16px;
  border-radius: 8px;
}
`})}),`
`,c.jsxs(t.h2,{id:`khai-báo-cấu-trúc-mở-rộng-cứng-type-property`,children:[`Khai báo Cấu trúc Mở rộng (Cứng type `,c.jsx(t.code,{children:`property`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Việc ép thẳng tham số mảng khai báo type thủ công chỉ được trưng dụng một khi tham số node vượt quy chuẩn primitive, đòi hỏi khai báo mảng object sâu lồng các flag logic của compiler (chẳng hạn ép cờ `,c.jsx(t.code,{children:`_var: true`}),` hoặc kích nổ bộ thay tên `,c.jsx(t.code,{children:`_rename`}),`), nhưng vẫn một mực bám lấy kết xuất là thuộc tính gốc của CSS.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`File Cấu hình Đầu vào (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "custom-offset": {
      "_type": "property",
      "value": "24px",
      "_rename": "margin-bottom"
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Kết quả Biên dịch Dự kiến (SCSS Output):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  margin-bottom: 24px;
}
`})}),`
`,c.jsxs(t.p,{children:[`Kiểu phân bổ `,c.jsx(t.code,{children:`property`}),` là trọng điểm cấu trúc mọi file cục diện style nội tại của `,c.jsx(t.code,{children:`dxt-ui`}),`, tạo móng CSS vững chắc trước khi những tầng nâng cao (logic BEM, media query, variable động) nhào lộn xâm nhập.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};