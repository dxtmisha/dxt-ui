import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Functions/getPackageJson - Получение содержимого package.json`}),`
`,c.jsx(n.h1,{id:`getpackagejson`,children:c.jsx(n.code,{children:`getPackageJson`})}),`
`,c.jsxs(n.p,{children:[`Функция возвращает содержимое файла `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: PropertiesFilePath`}),` — опциональный путь к директории или файлу `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`Record<string, any> | undefined`}),` — содержимое файла `,c.jsx(n.code,{children:`package.json`}),` или `,c.jsx(n.code,{children:`undefined`}),`, если файл не удалось прочитать.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.p,{children:[`Функция использует метод `,c.jsx(n.code,{children:`PropertiesFile.readFile`}),` для загрузки содержимого файла `,c.jsx(n.code,{children:`package.json`}),`. Если передан параметр `,c.jsx(n.code,{children:`path`}),`, то файл считывается по указанному пути, иначе считывается стандартный `,c.jsx(n.code,{children:`package.json`}),`, указанный в конфигурации.`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getPackageJson } from '@dxtmisha/scripts'

const packageJson = getPackageJson()
if (packageJson) {
  console.log(\`Package Name: \${packageJson.name}\`)
}

const customPackageJson = getPackageJson(['packages', 'functional'])
if (customPackageJson) {
  console.log(\`Custom Package Name: \${customPackageJson.name}\`)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};