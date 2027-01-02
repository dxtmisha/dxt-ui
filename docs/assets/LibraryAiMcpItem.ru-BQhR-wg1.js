import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryAiMcpItem - Обработчик MCP ресурсов для отдельного пакета`}),`
`,c.jsx(t.h1,{id:`класс-libraryaimcpitem`,children:`Класс LibraryAiMcpItem`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LibraryAiMcpItem`}),` представляет отдельный элемент пакета при сборке глобального манифеста MCP и управляет обнаружением и чтением конфигурационных файлов `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка наличия манифеста`}),` — проверяет наличие файла `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),` в целевой директории пакета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное чтение`}),` — считывает и валидирует массив определений ресурсов MCP.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка составных путей`}),` — оперирует сегментами путей для кроссплатформенной совместимости.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string[]`}),` — `,c.jsxs(t.em,{children:[`(опционально, по умолчанию `,c.jsx(t.code,{children:`[]`}),`)`]}),` сегменты пути к директории пакета.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiMcpItem } from '@dxtmisha/scripts'

const item = new LibraryAiMcpItem(['packages', 'core'])
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`ismcp-boolean`,children:c.jsx(t.code,{children:`isMcp(): boolean`})}),`
`,c.jsxs(t.p,{children:[`Возвращает `,c.jsx(t.code,{children:`true`}),`, если в директории пакета присутствует файл `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`,c.jsx(t.h3,{id:`make-recordstring-any--undefined`,children:c.jsx(t.code,{children:`make(): Record<string, any>[] | undefined`})}),`
`,c.jsxs(t.p,{children:[`Читает и возвращает массив определений ресурсов MCP или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiMcpItem } from '@dxtmisha/scripts'

const item = new LibraryAiMcpItem(['packages', 'core'])

if (item.isMcp()) {
  const resources = item.make()
  console.log(resources)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};