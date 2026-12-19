import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesMakeAbstract - Абстрактный генератор типов для ИИ`}),`
`,c.jsx(n.h1,{id:`класс-designtypesmakeabstract`,children:`Класс DesignTypesMakeAbstract`}),`
`,c.jsxs(n.p,{children:[`Абстрактный класс `,c.jsx(n.code,{children:`DesignTypesMakeAbstract`}),` определяет базовый интерфейс и архитектуру для обработки файлов деклараций TypeScript, отслеживания изменений по MD5-хешам и генерации оптимизированных для ИИ определений типов (`,c.jsx(n.code,{children:`ai-types.md`}),`).`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — экземпляр `,c.jsx(n.code,{children:`DesignTypesAi`}),` для обработки и оптимизации через ИИ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — путь к входной директории с файлами деклараций. По умолчанию получается из `,c.jsx(n.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirDist: string`}),` — путь к директории со скомпилированным JavaScript-кодом. По умолчанию получается из `,c.jsx(n.code,{children:`PropertiesConfig.getDistDir()`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesMakeAbstract } from '@dxtmisha/scripts'

class CustomTypesMake extends DesignTypesMakeAbstract {
  getFullContent(): string {
    return ''
  }

  getFullJsContent(): string {
    return ''
  }

  async make(): Promise<this> {
    return this
  }

  makeSave(): this {
    return this
  }
}
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`abstract-getfullcontent-string`,children:c.jsx(n.code,{children:`abstract getFullContent(): string`})}),`
`,c.jsx(n.p,{children:`Считывает обработанные файлы деклараций, объединяет их в единую строку и очищает содержимое от лишнего шаблонного кода.`}),`
`,c.jsx(n.h3,{id:`abstract-getfulljscontent-string`,children:c.jsx(n.code,{children:`abstract getFullJsContent(): string`})}),`
`,c.jsx(n.p,{children:`Считывает и объединяет содержимое всех отфильтрованных файлов скомпилированного JavaScript.`}),`
`,c.jsx(n.h3,{id:`abstract-make-promisethis`,children:c.jsx(n.code,{children:`abstract make(): Promise<this>`})}),`
`,c.jsx(n.p,{children:`Выполняет полный цикл генерации определений типов, включая MD5-кэширование, обработку через ИИ и вызов сохранения.`}),`
`,c.jsx(n.h3,{id:`abstract-makesave-this`,children:c.jsx(n.code,{children:`abstract makeSave(): this`})}),`
`,c.jsxs(n.p,{children:[`Генерирует итоговый контент типов и сохраняет его в файл `,c.jsx(n.code,{children:`ai-types.md`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};