import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Functions/run - Выполнение команды пакета`}),`
`,c.jsx(n.h1,{id:`run`,children:c.jsx(n.code,{children:`run`})}),`
`,c.jsx(n.p,{children:`Асинхронная функция для выполнения терминальной команды внутри рабочей директории указанного пакета.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`packageFile: PackageFile`}),` — объект представления пакета, предоставляющий имя и путь к его рабочей директории.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`command: string`}),` — строка shell-команды для выполнения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`showStdout: boolean`}),` — `,c.jsxs(n.em,{children:[`(опционально, по умолчанию `,c.jsx(n.code,{children:`false`}),`)`]}),` флаг вывода `,c.jsx(n.code,{children:`stdout`}),` в консоль.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`showStderr: boolean`}),` — `,c.jsxs(n.em,{children:[`(опционально, по умолчанию `,c.jsx(n.code,{children:`false`}),`)`]}),` флаг вывода `,c.jsx(n.code,{children:`stderr`}),` в консоль.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`Promise<boolean>`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если команда завершилась успешно (exit code 0), или `,c.jsx(n.code,{children:`false`}),` в случае возникновения ошибки.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.p,{children:[`Функция выполняет команду асинхронно через `,c.jsx(n.code,{children:`child_process.exec`}),` внутри директории пакета `,c.jsx(n.code,{children:`packageFile.getDir()`}),`. При наличии ошибок выполнения функция перехватывает исключение, логирует ошибку и возвращает `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PackageFile, run } from '@dxtmisha/scripts'

const packageFile = new PackageFile(['packages', 'core'])
const success = await run(packageFile, 'npm run build', true, true)

if (success) {
  console.log('Сборка пакета прошла успешно')
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};