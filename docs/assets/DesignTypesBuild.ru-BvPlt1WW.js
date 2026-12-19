import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesBuild - Движок компиляции деклараций TypeScript и Vue`}),`
`,c.jsx(n.h1,{id:`класс-designtypesbuild`,children:`Класс DesignTypesBuild`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignTypesBuild`}),` отвечает за предварительную компиляцию исходных файлов TypeScript и компонентов Vue (`,c.jsx(n.code,{children:`.vue`}),`) в файлы деклараций типов (`,c.jsx(n.code,{children:`.d.ts`}),`) во временную директорию перед последующей генерацией файлов документации и справочников типов для ИИ.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка TypeScript и Vue`}),`: Автоматически определяет наличие файлов `,c.jsx(n.code,{children:`.vue`}),` и использует `,c.jsx(n.code,{children:`vue-tsc`}),` для извлечения деклараций компонентов либо TypeScript Compiler API для чистого TypeScript.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальная фильтрация`}),`: Учитывает конфигурации путей (`,c.jsx(n.code,{children:`typesPaths`}),`), шаблонов включения (`,c.jsx(n.code,{children:`typesMatch`}),`) и исключения (`,c.jsx(n.code,{children:`typesExclude`}),`) из `,c.jsx(n.code,{children:`design-ui.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая очистка`}),`: Удаляет временную директорию перед сборкой и отсекает избыточные файлы (тесты, истории Storybook, внутренние входные точки).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`temporaryDirectory: string`}),` — путь к временной директории компиляции. По умолчанию используется значение из `,c.jsx(n.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesBuild } from '@dxtmisha/scripts'

const builder = new DesignTypesBuild()
builder.build()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`is-boolean`,children:c.jsx(n.code,{children:`is(): boolean`})}),`
`,c.jsx(n.p,{children:`Проверяет, существует ли временная директория компиляции.`}),`
`,c.jsx(n.h3,{id:`isvue-boolean`,children:c.jsx(n.code,{children:`isVue(): boolean`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, содержит ли проект компоненты Vue (`,c.jsx(n.code,{children:`.vue`}),`), требующие запуска компилятора `,c.jsx(n.code,{children:`vue-tsc`}),`.`]}),`
`,c.jsx(n.h3,{id:`build-this`,children:c.jsx(n.code,{children:`build(): this`})}),`
`,c.jsxs(n.p,{children:[`Запускает полный цикл компиляции деклараций. Автоматически выбирает сборку через `,c.jsx(n.code,{children:`vue-tsc`}),` при наличии Vue-файлов или встроенный TypeScript-компилятор для остальных файлов.`]}),`
`,c.jsx(n.h3,{id:`clean-this`,children:c.jsx(n.code,{children:`clean(): this`})}),`
`,c.jsx(n.p,{children:`Удаляет временную директорию компиляции со всеми созданными файлами.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};