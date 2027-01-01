import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesBuild - Движок компиляции деклараций TypeScript и Vue`}),`
`,c.jsx(t.h1,{id:`класс-designtypesbuild`,children:`Класс DesignTypesBuild`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignTypesBuild`}),` отвечает за предварительную компиляцию исходных файлов TypeScript и компонентов Vue (`,c.jsx(t.code,{children:`.vue`}),`) в файлы деклараций типов (`,c.jsx(t.code,{children:`.d.ts`}),`) во временную директорию перед последующей генерацией файлов документации и справочников типов для ИИ.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка TypeScript и Vue`}),`: Автоматически определяет наличие файлов `,c.jsx(t.code,{children:`.vue`}),` и использует `,c.jsx(t.code,{children:`vue-tsc`}),` для извлечения деклараций компонентов либо TypeScript Compiler API для чистого TypeScript.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальная фильтрация`}),`: Учитывает конфигурации путей (`,c.jsx(t.code,{children:`typesPaths`}),`), шаблонов включения (`,c.jsx(t.code,{children:`typesMatch`}),`) и исключения (`,c.jsx(t.code,{children:`typesExclude`}),`) из `,c.jsx(t.code,{children:`design-ui.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая очистка`}),`: Удаляет временную директорию перед сборкой и отсекает избыточные файлы (тесты, истории Storybook, внутренние входные точки).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`temporaryDirectory: string`}),` — путь к временной директории компиляции. По умолчанию используется значение из `,c.jsx(t.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesBuild } from '@dxtmisha/scripts'

const builder = new DesignTypesBuild()
builder.build()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`is-boolean`,children:c.jsx(t.code,{children:`is(): boolean`})}),`
`,c.jsx(t.p,{children:`Проверяет, существует ли временная директория компиляции.`}),`
`,c.jsx(t.h3,{id:`isvue-boolean`,children:c.jsx(t.code,{children:`isVue(): boolean`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, содержит ли проект компоненты Vue (`,c.jsx(t.code,{children:`.vue`}),`), требующие запуска компилятора `,c.jsx(t.code,{children:`vue-tsc`}),`.`]}),`
`,c.jsx(t.h3,{id:`build-this`,children:c.jsx(t.code,{children:`build(): this`})}),`
`,c.jsxs(t.p,{children:[`Запускает полный цикл компиляции деклараций. Автоматически выбирает сборку через `,c.jsx(t.code,{children:`vue-tsc`}),` при наличии Vue-файлов или встроенный TypeScript-компилятор для остальных файлов.`]}),`
`,c.jsx(t.h3,{id:`clean-this`,children:c.jsx(t.code,{children:`clean(): this`})}),`
`,c.jsx(t.p,{children:`Удаляет временную директорию компиляции со всеми созданными файлами.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};