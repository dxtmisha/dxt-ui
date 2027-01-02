import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Functions/getPackageJson - Получение содержимого package.json`}),`
`,c.jsx(t.h1,{id:`getpackagejson`,children:c.jsx(t.code,{children:`getPackageJson`})}),`
`,c.jsxs(t.p,{children:[`Функция возвращает содержимое файла `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: PropertiesFilePath`}),` — опциональный путь к директории или файлу `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Record<string, any> | undefined`}),` — содержимое файла `,c.jsx(t.code,{children:`package.json`}),` или `,c.jsx(t.code,{children:`undefined`}),`, если файл не удалось прочитать.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.p,{children:[`Функция использует метод `,c.jsx(t.code,{children:`PropertiesFile.readFile`}),` для загрузки содержимого файла `,c.jsx(t.code,{children:`package.json`}),`. Если передан параметр `,c.jsx(t.code,{children:`path`}),`, то файл считывается по указанному пути, иначе считывается стандартный `,c.jsx(t.code,{children:`package.json`}),`, указанный в конфигурации.`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getPackageJson } from '@dxtmisha/scripts'

const packageJson = getPackageJson()
if (packageJson) {
  console.log(\`Package Name: \${packageJson.name}\`)
}

const customPackageJson = getPackageJson(['packages', 'functional'])
if (customPackageJson) {
  console.log(\`Custom Package Name: \${customPackageJson.name}\`)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};