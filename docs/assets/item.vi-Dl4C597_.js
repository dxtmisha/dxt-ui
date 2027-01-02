import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,d as r,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/wiki/styles/# Thẻ chứa Phần tử`}),`
`,l.jsx(t.h1,{id:`thẻ-chứa-phần-tử`,children:`Thẻ chứa Phần tử`}),`
`,l.jsxs(t.p,{children:[`Class `,l.jsx(t.code,{children:`.wiki-storybook-item`}),` là một thẻ chứa linh hoạt để trình diện các component. Nó cung cấp các góc bo tròn tiêu chuẩn, đường viền và quản lý tỷ lệ khung hình.`]}),`
`,l.jsx(t.h2,{id:`cách-sử-dụng-cơ-bản`,children:`Cách sử dụng Cơ bản`}),`
`,l.jsxs(t.p,{children:[`Theo mặc định, phần tử có tỷ lệ khung hình `,l.jsx(t.strong,{children:`1:1`}),` và chiều rộng tối đa là `,l.jsx(t.strong,{children:`1080px`}),`.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-item">
  <!-- Nội dung -->
</div>
`})}),`
`,l.jsx(r,{children:l.jsx(`div`,{class:`wiki-storybook-item`,children:l.jsx(t.p,{children:`Phần tử 1:1`})})}),`
`,l.jsx(t.h2,{id:`nhãn-nội-bộ`,children:`Nhãn nội bộ`}),`
`,l.jsxs(t.p,{children:[`Phần tử `,l.jsx(t.code,{children:`.wiki-storybook-item__label`}),` được sử dụng cho các tiêu đề phụ hoặc ghi chú. Theo mặc định, nó được định vị ở góc trên bên trái.`]}),`
`,l.jsx(t.h3,{id:`các-tùy-chọn-định-vị-nhãn`,children:`Các tùy chọn định vị nhãn:`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsx(t.li,{children:`Mặc định: Định vị tuyệt đối (absolute) đè lên nội dung.`}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item__label--static`}),`: Định vị tĩnh tiêu chuẩn (khối văn bản bình thường).`]}),`
`]}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-column`,children:[l.jsxs(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--compact`,children:[l.jsx(`div`,{class:`wiki-storybook-item__label`,children:`Nhãn Overlay`}),l.jsx(`div`,{class:`wiki-storybook-dummy--size--sm wiki-storybook-dummy--color--blue`})]}),l.jsxs(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--compact`,children:[l.jsx(`div`,{class:`wiki-storybook-item__label wiki-storybook-item__label--static`,children:`Nhãn Static`}),l.jsx(`div`,{class:`wiki-storybook-dummy--size--sm wiki-storybook-dummy--color--blue`})]})]})}),`
`,l.jsx(t.h2,{id:`tỷ-lệ-khung-hình`,children:`Tỷ lệ khung hình`}),`
`,l.jsx(t.p,{children:`Sử dụng các modifier này để thay đổi tỷ lệ:`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--auto`}),`: chiều cao tự động theo nội dung`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--rectangle`}),`: tỷ lệ `,l.jsx(t.strong,{children:`16:9`})]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--widescreen`}),`: tỷ lệ `,l.jsx(t.strong,{children:`32:9`})]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--compact`}),`: tỷ lệ `,l.jsx(t.strong,{children:`64:9`})]}),`
`]}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-column`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto`,children:`Chiều cao tự động`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--rectangle`,children:`Phần tử 16:9`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--widescreen`,children:`Phần tử 32:9`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--compact`,children:`Phần tử 64:9`})]})}),`
`,l.jsx(t.h2,{id:`kích-thước-lưới`,children:`Kích thước lưới`}),`
`,l.jsxs(t.p,{children:[`Các class theo định dạng `,l.jsx(t.code,{children:`--squared--[size]`}),` điều khiển chiều rộng của phần tử bên trong lưới `,l.jsx(t.code,{children:`.wiki-storybook-group`}),`.`]}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--squared--xs`}),`: Chiếm 3 cột trên di động, 2 cột trên máy tính.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--squared--sm`}),`: Chiếm 6 cột trên di động, 2 hoặc 4 cột trên máy tính.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--squared--md`}),`: Chiếm 12 cột trên di động, 4 hoặc 6 cột trên máy tính.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--squared--lg`}),`: Chiếm 12 cột trên di động, 6 cột trên máy tính.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--squared--max`}),`: Toàn bộ chiều rộng (12 cột) trên mọi thiết bị.`]}),`
`]}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-group`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--sm`,children:`SM`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--widescreen wiki-storybook-item--squared--md`,children:`MD`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--widescreen wiki-storybook-item--squared--max`,children:`MAX`})]})}),`
`,l.jsx(t.h2,{id:`các-modifier-bổ-sung`,children:`Các modifier bổ sung`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--widthAuto`}),`: Thiết lập chiều rộng tự động (mặc định là `,l.jsx(t.code,{children:`100%`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--overflowVisible`}),`: Cho phép nội dung tràn ra ngoài đường viền (tắt `,l.jsx(t.code,{children:`hidden`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--overflowAuto`}),`: Cho phép tự động cuộn nội dung khi tràn (`,l.jsx(t.code,{children:`overflow: auto`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--borderNone`}),`: Loại bỏ đường viền mặc định.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--padding`}),`: Thêm khoảng đệm nội bộ (padding) tiêu chuẩn `,l.jsx(t.code,{children:`16px`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--center`}),`: Căn giữa nội dung bên trong.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--rtl`}),`: Thiết lập hướng văn bản từ phải sang trái (để kiểm tra RTL).`]}),`
`]}),`
`,l.jsx(r,{children:l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--center`,children:l.jsx(t.p,{children:`Nội dung căn giữa với padding (width: auto)`})})})]})}function c(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{c as default};