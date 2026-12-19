import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Functions/createAiByConfig - Khởi tạo client Ai từ cấu hình`}),`
`,c.jsx(n.h1,{id:`createaibyconfig`,children:c.jsx(n.code,{children:`createAiByConfig`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo đồng bộ thực thể client `,c.jsx(n.code,{children:`AiSingle`}),` dựa trên thiết lập từ `,c.jsx(n.code,{children:`design.config.json`}),` thông qua `,c.jsx(n.code,{children:`PropertiesConfig`}),` (`,c.jsx(n.code,{children:`@dxtmisha/config`}),`). Được xuất qua điểm vào riêng `,c.jsx(n.code,{children:`@dxtmisha/ai/config`}),` để phụ thuộc Node `,c.jsx(n.code,{children:`@dxtmisha/config`}),` (`,c.jsx(n.code,{children:`node:fs`}),`) không lọt vào gói chính `,c.jsx(n.code,{children:`@dxtmisha/ai`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Nhập `,c.jsx(n.code,{children:`PropertiesConfig`}),` từ `,c.jsx(n.code,{children:`@dxtmisha/config`}),` thông qua điểm vào riêng `,c.jsx(n.code,{children:`@dxtmisha/ai/config`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Đọc `,c.jsx(n.code,{children:`aiType`}),`, `,c.jsx(n.code,{children:`aiKey`}),`, `,c.jsx(n.code,{children:`aiModel`}),` và `,c.jsx(n.code,{children:`aiConfig`}),` qua `,c.jsx(n.code,{children:`PropertiesConfig.getAiType()`}),`, `,c.jsx(n.code,{children:`getAiKey()`}),`, `,c.jsx(n.code,{children:`getAiModel()`}),` và `,c.jsx(n.code,{children:`getAiConfig()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Cắt bỏ khoảng trắng thừa ở các trường chuỗi (`,c.jsx(n.code,{children:`aiType`}),`, `,c.jsx(n.code,{children:`aiKey`}),`, `,c.jsx(n.code,{children:`aiModel`}),`), bỏ qua giá trị rỗng hoặc không phải chuỗi, và chỉ truyền `,c.jsx(n.code,{children:`aiConfig`}),` vào `,c.jsx(n.code,{children:`options`}),` khi đó là đối tượng thuần không rỗng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không tự động đăng ký`}),` nhà cung cấp vào `,c.jsx(n.code,{children:`AiProviders`}),` — cần đăng ký trước bằng `,c.jsx(n.code,{children:`AiProviders.add(...)`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AiSingle`}),` — Thực thể client `,c.jsx(n.code,{children:`AiSingle`}),` đã cấu hình.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderGeminiCli } from '@dxtmisha/ai'
import { createAiByConfig } from '@dxtmisha/ai/config'

AiProviders.add('gemini-cli', aiProviderGeminiCli)

const ai = createAiByConfig()
const reply = await ai.generate('Tóm tắt mô-đun này.', false)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};