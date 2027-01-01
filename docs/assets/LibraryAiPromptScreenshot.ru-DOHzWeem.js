import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryAiPromptScreenshot - Раздел скриншотов AI-промпта`}),`
`,c.jsx(n.h1,{id:`класс-libraryaipromptscreenshot`,children:`Класс LibraryAiPromptScreenshot`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`LibraryAiPromptScreenshot`}),` формирует `,c.jsx(n.strong,{children:`раздел визуальных референсов`}),` AI-промпта: перечисляет скриншоты с описаниями из `,c.jsx(n.code,{children:`screenshot.json`}),` и копирует HTML- и CSS-файлы витрины в корневую директорию типов.`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new LibraryAiPromptScreenshot(dir?, projectName?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string[]`}),` — сегменты пути директории пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`projectName: string`}),` — имя пакета для целевой папки, по умолчанию `,c.jsx(n.code,{children:`'none'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isScreenshot(): boolean`}),` — существует ли директория скриншотов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): string | undefined`}),` — возвращает markdown-раздел и копирует файлы витрины.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiPromptScreenshot } from '@dxtmisha/scripts'

const screenshot = new LibraryAiPromptScreenshot(['packages', 'd1'], '@dxtmisha/d1')

if (screenshot.isScreenshot()) {
  const section = screenshot.make()
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};