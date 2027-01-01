import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/3. Figma/4. Lưu trữ dữ liệu`}),`
`,c.jsx(r.h1,{id:`làm-việc-với-bộ-nhớ-storage`,children:`Làm việc với bộ nhớ (Storage)`}),`
`,c.jsx(r.p,{children:`Figma cung cấp hai cơ chế chính để lưu dữ liệu: bộ nhớ người dùng cục bộ và bộ nhớ tài liệu dùng chung. Thư viện cung cấp các trình bao bọc (wrapper) được định kiểu cho cả hai phương pháp, giúp truy cập và đồng bộ hóa thuận tiện.`}),`
`,c.jsx(r.h2,{id:`backend-backend--plugincodets`,children:`Backend (Backend / plugin/code.ts)`}),`
`,c.jsx(r.p,{children:`Về phía mã của plugin, cần phải khởi tạo các trình lắng nghe tin nhắn để đồng bộ hóa dữ liệu với giao diện.`}),`
`,c.jsx(r.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { setupStorage, setupClientStorage } from '@dxtmisha/figma-code'

// Kích hoạt trình lắng nghe cho cả hai loại bộ nhớ
setupStorage()
setupClientStorage()
`})}),`
`,c.jsx(r.h3,{id:`sử-dụng-trực-tiếp`,children:`Sử dụng trực tiếp`}),`
`,c.jsx(r.p,{children:`Bạn có thể làm việc với dữ liệu bộ nhớ trực tiếp trong mã backend:`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { FigmaStorage, FigmaClientStorage } from '@dxtmisha/figma-code'

// Bộ nhớ tài liệu dùng chung
const storage = FigmaStorage.getInstance<string>('project-theme')
storage.set('dark')

// Bộ nhớ người dùng cá nhân
const client = FigmaClientStorage.getInstance<boolean>('show-onboarding')
await client.set(true)
`})}),`
`,c.jsx(r.h2,{id:`giao-diện-ui--iframe`,children:`Giao diện (UI / Iframe)`}),`
`,c.jsx(r.p,{children:`Trong giao diện plugin, dữ liệu có thể truy cập được thông qua các hook phản hồi tự động đồng bộ hóa với backend.`}),`
`,c.jsx(r.h3,{id:`sử-dụng-phản-hồi-vue`,children:`Sử dụng phản hồi (Vue)`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { useFigmaStorage, useFigmaClientStorage } from '@dxtmisha/figma-ref'

// Đồng bộ hóa với tài liệu
const { item: theme } = useFigmaStorage('project-theme', 'light')

// Đồng bộ hóa với cài đặt cá nhân của người dùng
const { item: isSeen } = useFigmaClientStorage('show-onboarding', false)

// Khi .value thay đổi, dữ liệu sẽ tự động được gửi đến Figma
theme.value = 'dark'
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};