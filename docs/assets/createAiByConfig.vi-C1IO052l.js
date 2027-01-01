import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/createAiByConfig - Khởi tạo client Ai từ cấu hình`}),`
`,c.jsx(t.h1,{id:`createaibyconfig`,children:c.jsx(t.code,{children:`createAiByConfig`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo đồng bộ thực thể client `,c.jsx(t.code,{children:`AiSingle`}),` dựa trên thiết lập từ `,c.jsx(t.code,{children:`design.config.json`}),` thông qua `,c.jsx(t.code,{children:`PropertiesConfig`}),` (`,c.jsx(t.code,{children:`@dxtmisha/config`}),`). Được xuất qua điểm vào riêng `,c.jsx(t.code,{children:`@dxtmisha/ai/config`}),` để phụ thuộc Node `,c.jsx(t.code,{children:`@dxtmisha/config`}),` (`,c.jsx(t.code,{children:`node:fs`}),`) không lọt vào gói chính `,c.jsx(t.code,{children:`@dxtmisha/ai`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Nhập `,c.jsx(t.code,{children:`PropertiesConfig`}),` từ `,c.jsx(t.code,{children:`@dxtmisha/config`}),` thông qua điểm vào riêng `,c.jsx(t.code,{children:`@dxtmisha/ai/config`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Đọc `,c.jsx(t.code,{children:`aiType`}),`, `,c.jsx(t.code,{children:`aiKey`}),`, `,c.jsx(t.code,{children:`aiModel`}),` và `,c.jsx(t.code,{children:`aiConfig`}),` qua `,c.jsx(t.code,{children:`PropertiesConfig.getAiType()`}),`, `,c.jsx(t.code,{children:`getAiKey()`}),`, `,c.jsx(t.code,{children:`getAiModel()`}),` và `,c.jsx(t.code,{children:`getAiConfig()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Cắt bỏ khoảng trắng thừa ở các trường chuỗi (`,c.jsx(t.code,{children:`aiType`}),`, `,c.jsx(t.code,{children:`aiKey`}),`, `,c.jsx(t.code,{children:`aiModel`}),`), bỏ qua giá trị rỗng hoặc không phải chuỗi, và chỉ truyền `,c.jsx(t.code,{children:`aiConfig`}),` vào `,c.jsx(t.code,{children:`options`}),` khi đó là đối tượng thuần không rỗng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Không tự động đăng ký`}),` nhà cung cấp vào `,c.jsx(t.code,{children:`AiProviders`}),` — cần đăng ký trước bằng `,c.jsx(t.code,{children:`AiProviders.add(...)`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AiSingle`}),` — Thực thể client `,c.jsx(t.code,{children:`AiSingle`}),` đã cấu hình.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderGeminiCli } from '@dxtmisha/ai'
import { createAiByConfig } from '@dxtmisha/ai/config'

AiProviders.add('gemini-cli', aiProviderGeminiCli)

const ai = createAiByConfig()
const reply = await ai.generate('Tóm tắt mô-đun này.', false)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};