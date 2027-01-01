import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Functions/run - Выполнение команды пакета`}),`
`,c.jsx(t.h1,{id:`run`,children:c.jsx(t.code,{children:`run`})}),`
`,c.jsx(t.p,{children:`Асинхронная функция для выполнения терминальной команды внутри рабочей директории указанного пакета.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`packageFile: PackageFile`}),` — объект представления пакета, предоставляющий имя и путь к его рабочей директории.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`command: string`}),` — строка shell-команды для выполнения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`showStdout: boolean`}),` — `,c.jsxs(t.em,{children:[`(опционально, по умолчанию `,c.jsx(t.code,{children:`false`}),`)`]}),` флаг вывода `,c.jsx(t.code,{children:`stdout`}),` в консоль.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`showStderr: boolean`}),` — `,c.jsxs(t.em,{children:[`(опционально, по умолчанию `,c.jsx(t.code,{children:`false`}),`)`]}),` флаг вывода `,c.jsx(t.code,{children:`stderr`}),` в консоль.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Promise<boolean>`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если команда завершилась успешно (exit code 0), или `,c.jsx(t.code,{children:`false`}),` в случае возникновения ошибки.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.p,{children:[`Функция выполняет команду асинхронно через `,c.jsx(t.code,{children:`child_process.exec`}),` внутри директории пакета `,c.jsx(t.code,{children:`packageFile.getDir()`}),`. При наличии ошибок выполнения функция перехватывает исключение, логирует ошибку и возвращает `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PackageFile, run } from '@dxtmisha/scripts'

const packageFile = new PackageFile(['packages', 'core'])
const success = await run(packageFile, 'npm run build', true, true)

if (success) {
  console.log('Сборка пакета прошла успешно')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};