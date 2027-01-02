import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesBuildAbstract - Абстрактный компилятор деклараций TypeScript`}),`
`,c.jsx(t.h1,{id:`класс-designtypesbuildabstract`,children:`Класс DesignTypesBuildAbstract`}),`
`,c.jsxs(t.p,{children:[`Абстрактный базовый класс `,c.jsx(t.code,{children:`DesignTypesBuildAbstract`}),` определяет интерфейс и общую архитектуру для компиляции исходных файлов TypeScript и Vue в файлы деклараций типов (`,c.jsx(t.code,{children:`.d.ts`}),`) во временную директорию перед их обработкой и оптимизацией для ИИ.`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`temporaryDirectory: string`}),` — путь к временной директории для хранения скомпилированных файлов деклараций. По умолчанию получается из `,c.jsx(t.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesBuildAbstract } from '@dxtmisha/scripts'

class CustomTypesBuild extends DesignTypesBuildAbstract {
  is(): boolean {
    // Проверка существования директории
    return false
  }

  clean(): this {
    // Очистка временной директории
    return this
  }

  build(): this {
    // Сборка деклараций типов
    return this
  }
}
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`abstract-is-boolean`,children:c.jsx(t.code,{children:`abstract is(): boolean`})}),`
`,c.jsx(t.p,{children:`Проверяет, существует ли временная директория компиляции на диске.`}),`
`,c.jsx(t.h3,{id:`abstract-clean-this`,children:c.jsx(t.code,{children:`abstract clean(): this`})}),`
`,c.jsx(t.p,{children:`Очищает или удаляет временную директорию компиляции со всеми сгенерированными декларациями.`}),`
`,c.jsx(t.h3,{id:`abstract-build-this`,children:c.jsx(t.code,{children:`abstract build(): this`})}),`
`,c.jsx(t.p,{children:`Выполняет компиляцию деклараций типов из исходных файлов во временную директорию.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};