import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesMakeAbstract - Абстрактный генератор типов для ИИ`}),`
`,c.jsx(t.h1,{id:`класс-designtypesmakeabstract`,children:`Класс DesignTypesMakeAbstract`}),`
`,c.jsxs(t.p,{children:[`Абстрактный класс `,c.jsx(t.code,{children:`DesignTypesMakeAbstract`}),` определяет базовый интерфейс и архитектуру для обработки файлов деклараций TypeScript, отслеживания изменений по MD5-хешам и генерации оптимизированных для ИИ определений типов (`,c.jsx(t.code,{children:`ai-types.md`}),`).`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — экземпляр `,c.jsx(t.code,{children:`DesignTypesAi`}),` для обработки и оптимизации через ИИ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — путь к входной директории с файлами деклараций. По умолчанию получается из `,c.jsx(t.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirDist: string`}),` — путь к директории со скомпилированным JavaScript-кодом. По умолчанию получается из `,c.jsx(t.code,{children:`PropertiesConfig.getDistDir()`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesMakeAbstract } from '@dxtmisha/scripts'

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
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`abstract-getfullcontent-string`,children:c.jsx(t.code,{children:`abstract getFullContent(): string`})}),`
`,c.jsx(t.p,{children:`Считывает обработанные файлы деклараций, объединяет их в единую строку и очищает содержимое от лишнего шаблонного кода.`}),`
`,c.jsx(t.h3,{id:`abstract-getfulljscontent-string`,children:c.jsx(t.code,{children:`abstract getFullJsContent(): string`})}),`
`,c.jsx(t.p,{children:`Считывает и объединяет содержимое всех отфильтрованных файлов скомпилированного JavaScript.`}),`
`,c.jsx(t.h3,{id:`abstract-make-promisethis`,children:c.jsx(t.code,{children:`abstract make(): Promise<this>`})}),`
`,c.jsx(t.p,{children:`Выполняет полный цикл генерации определений типов, включая MD5-кэширование, обработку через ИИ и вызов сохранения.`}),`
`,c.jsx(t.h3,{id:`abstract-makesave-this`,children:c.jsx(t.code,{children:`abstract makeSave(): this`})}),`
`,c.jsxs(t.p,{children:[`Генерирует итоговый контент типов и сохраняет его в файл `,c.jsx(t.code,{children:`ai-types.md`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};