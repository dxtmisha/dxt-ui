import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/LibraryAiMcpItem - Обработчик MCP ресурсов для отдельного пакета`}),`
`,c.jsx(n.h1,{id:`класс-libraryaimcpitem`,children:`Класс LibraryAiMcpItem`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`LibraryAiMcpItem`}),` представляет отдельный элемент пакета при сборке глобального манифеста MCP и управляет обнаружением и чтением конфигурационных файлов `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка наличия манифеста`}),` — проверяет наличие файла `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),` в целевой директории пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное чтение`}),` — считывает и валидирует массив определений ресурсов MCP.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка составных путей`}),` — оперирует сегментами путей для кроссплатформенной совместимости.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string[]`}),` — `,c.jsxs(n.em,{children:[`(опционально, по умолчанию `,c.jsx(n.code,{children:`[]`}),`)`]}),` сегменты пути к директории пакета.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiMcpItem } from '@dxtmisha/scripts'

const item = new LibraryAiMcpItem(['packages', 'core'])
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`ismcp-boolean`,children:c.jsx(n.code,{children:`isMcp(): boolean`})}),`
`,c.jsxs(n.p,{children:[`Возвращает `,c.jsx(n.code,{children:`true`}),`, если в директории пакета присутствует файл `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`,c.jsx(n.h3,{id:`make-recordstring-any--undefined`,children:c.jsx(n.code,{children:`make(): Record<string, any>[] | undefined`})}),`
`,c.jsxs(n.p,{children:[`Читает и возвращает массив определений ресурсов MCP или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiMcpItem } from '@dxtmisha/scripts'

const item = new LibraryAiMcpItem(['packages', 'core'])

if (item.isMcp()) {
  const resources = item.make()
  console.log(resources)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};