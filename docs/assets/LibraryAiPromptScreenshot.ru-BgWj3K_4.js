import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryAiPromptScreenshot - Раздел скриншотов AI-промпта`}),`
`,c.jsx(t.h1,{id:`класс-libraryaipromptscreenshot`,children:`Класс LibraryAiPromptScreenshot`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LibraryAiPromptScreenshot`}),` формирует `,c.jsx(t.strong,{children:`раздел визуальных референсов`}),` AI-промпта: перечисляет скриншоты с описаниями из `,c.jsx(t.code,{children:`screenshot.json`}),` и копирует HTML- и CSS-файлы витрины в корневую директорию типов.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new LibraryAiPromptScreenshot(dir?, projectName?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string[]`}),` — сегменты пути директории пакета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`projectName: string`}),` — имя пакета для целевой папки, по умолчанию `,c.jsx(t.code,{children:`'none'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isScreenshot(): boolean`}),` — существует ли директория скриншотов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): string | undefined`}),` — возвращает markdown-раздел и копирует файлы витрины.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiPromptScreenshot } from '@dxtmisha/scripts'

const screenshot = new LibraryAiPromptScreenshot(['packages', 'd1'], '@dxtmisha/d1')

if (screenshot.isScreenshot()) {
  const section = screenshot.make()
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};