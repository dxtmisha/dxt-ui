import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/GitIgnore - Управление .gitignore`}),`
`,c.jsx(t.h1,{id:`класс-gitignore`,children:`Класс GitIgnore`}),`
`,c.jsxs(t.p,{children:[`Класс для автоматического управления и добавления записей в файл `,c.jsx(t.code,{children:`.gitignore`}),`. Позволяет гибко настраивать пути и комментарии через цепочку методов и безопасно записывать данные через вызов метода `,c.jsx(t.code,{children:`make()`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация путей`}),` — автоматическая очистка пробелов, удаление пустых значений и устранение дубликатов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная вставка`}),` — проверка существующих записей в `,c.jsx(t.code,{children:`.gitignore`}),` с учетом концевых и начальных слешей для предотвращения повторного добавления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Заголовки секций`}),` — поддержка добавления комментариев `,c.jsx(t.code,{children:`# <comment>`}),` перед списком путей без дублирования уже существующих заголовков.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Мутабельный API`}),` — управление списком путей (`,c.jsx(t.code,{children:`addPaths`}),`, `,c.jsx(t.code,{children:`setPaths`}),`), комментарием (`,c.jsx(t.code,{children:`setComment`}),`) и путем к файлу (`,c.jsx(t.code,{children:`setGitignorePath`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`основные-методы`,children:`Основные методы`}),`
`,c.jsx(t.h3,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsxs(t.p,{children:[`Генерирует и записывает пути в файл `,c.jsx(t.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если файл был дополнен новыми записями, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GitIgnore } from '@dxtmisha/scripts'

new GitIgnore([
  'ai-prompt.md',
  'ai-packages-types'
], 'AI Resources').make()
`})}),`
`,c.jsx(t.h3,{id:`методы-изменения-состояния`,children:`Методы изменения состояния`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPaths(paths: string | string[]): this`}),` — добавляет пути к текущему списку путей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setPaths(paths: string | string[]): this`}),` — заменяет текущий список путей новым набором.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPaths(): string[]`}),` — возвращает текущий массив путей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setComment(comment?: string): this`}),` — устанавливает заголовок-комментарий для секции.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComment(): string | undefined`}),` — возвращает текущий заголовок-комментарий.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setGitignorePath(path: PropertiesFilePath): this`}),` — устанавливает целевой путь к `,c.jsx(t.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getGitignorePath(): PropertiesFilePath`}),` — возвращает текущий путь к `,c.jsx(t.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getContent(): string`}),` — считывает и кэширует содержимое файла `,c.jsx(t.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContent(): this`}),` — сбрасывает кэшированное содержимое.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример цепочки вызовов:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GitIgnore } from '@dxtmisha/scripts'

new GitIgnore()
  .addPaths(['dist', 'temp'])
  .addPaths('coverage')
  .setComment('Build Outputs')
  .make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};