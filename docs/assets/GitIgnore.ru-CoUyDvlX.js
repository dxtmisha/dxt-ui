import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/GitIgnore - Управление .gitignore`}),`
`,c.jsx(n.h1,{id:`класс-gitignore`,children:`Класс GitIgnore`}),`
`,c.jsxs(n.p,{children:[`Класс для автоматического управления и добавления записей в файл `,c.jsx(n.code,{children:`.gitignore`}),`. Позволяет гибко настраивать пути и комментарии через цепочку методов и безопасно записывать данные через вызов метода `,c.jsx(n.code,{children:`make()`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация путей`}),` — автоматическая очистка пробелов, удаление пустых значений и устранение дубликатов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная вставка`}),` — проверка существующих записей в `,c.jsx(n.code,{children:`.gitignore`}),` с учетом концевых и начальных слешей для предотвращения повторного добавления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Заголовки секций`}),` — поддержка добавления комментариев `,c.jsx(n.code,{children:`# <comment>`}),` перед списком путей без дублирования уже существующих заголовков.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Мутабельный API`}),` — управление списком путей (`,c.jsx(n.code,{children:`addPaths`}),`, `,c.jsx(n.code,{children:`setPaths`}),`), комментарием (`,c.jsx(n.code,{children:`setComment`}),`) и путем к файлу (`,c.jsx(n.code,{children:`setGitignorePath`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`основные-методы`,children:`Основные методы`}),`
`,c.jsx(n.h3,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsxs(n.p,{children:[`Генерирует и записывает пути в файл `,c.jsx(n.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если файл был дополнен новыми записями, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GitIgnore } from '@dxtmisha/scripts'

new GitIgnore([
  'ai-prompt.md',
  'ai-packages-types'
], 'AI Resources').make()
`})}),`
`,c.jsx(n.h3,{id:`методы-изменения-состояния`,children:`Методы изменения состояния`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPaths(paths: string | string[]): this`}),` — добавляет пути к текущему списку путей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setPaths(paths: string | string[]): this`}),` — заменяет текущий список путей новым набором.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPaths(): string[]`}),` — возвращает текущий массив путей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setComment(comment?: string): this`}),` — устанавливает заголовок-комментарий для секции.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComment(): string | undefined`}),` — возвращает текущий заголовок-комментарий.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setGitignorePath(path: PropertiesFilePath): this`}),` — устанавливает целевой путь к `,c.jsx(n.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getGitignorePath(): PropertiesFilePath`}),` — возвращает текущий путь к `,c.jsx(n.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getContent(): string`}),` — считывает и кэширует содержимое файла `,c.jsx(n.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContent(): this`}),` — сбрасывает кэшированное содержимое.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример цепочки вызовов:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GitIgnore } from '@dxtmisha/scripts'

new GitIgnore()
  .addPaths(['dist', 'temp'])
  .addPaths('coverage')
  .setComment('Build Outputs')
  .make()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};