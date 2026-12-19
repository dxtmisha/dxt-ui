import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesBuildAbstract - Абстрактный компилятор деклараций TypeScript`}),`
`,c.jsx(n.h1,{id:`класс-designtypesbuildabstract`,children:`Класс DesignTypesBuildAbstract`}),`
`,c.jsxs(n.p,{children:[`Абстрактный базовый класс `,c.jsx(n.code,{children:`DesignTypesBuildAbstract`}),` определяет интерфейс и общую архитектуру для компиляции исходных файлов TypeScript и Vue в файлы деклараций типов (`,c.jsx(n.code,{children:`.d.ts`}),`) во временную директорию перед их обработкой и оптимизацией для ИИ.`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`temporaryDirectory: string`}),` — путь к временной директории для хранения скомпилированных файлов деклараций. По умолчанию получается из `,c.jsx(n.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesBuildAbstract } from '@dxtmisha/scripts'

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
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`abstract-is-boolean`,children:c.jsx(n.code,{children:`abstract is(): boolean`})}),`
`,c.jsx(n.p,{children:`Проверяет, существует ли временная директория компиляции на диске.`}),`
`,c.jsx(n.h3,{id:`abstract-clean-this`,children:c.jsx(n.code,{children:`abstract clean(): this`})}),`
`,c.jsx(n.p,{children:`Очищает или удаляет временную директорию компиляции со всеми сгенерированными декларациями.`}),`
`,c.jsx(n.h3,{id:`abstract-build-this`,children:c.jsx(n.code,{children:`abstract build(): this`})}),`
`,c.jsx(n.p,{children:`Выполняет компиляцию деклараций типов из исходных файлов во временную директорию.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};