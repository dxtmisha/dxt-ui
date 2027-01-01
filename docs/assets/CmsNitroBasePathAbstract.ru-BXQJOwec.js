import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-nitro/Classes/CmsNitroBasePathAbstract - Абстрактный класс базового пути`}),`
`,c.jsx(t.h1,{id:`класс-cmsnitrobasepathabstract`,children:`Класс CmsNitroBasePathAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsNitroBasePathAbstract`}),` является `,c.jsx(t.strong,{children:`абстрактным базовым классом`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro`}),`, который централизует нормализацию и хранение `,c.jsx(t.code,{children:`basePath`}),` и `,c.jsx(t.code,{children:`displayBasePath`}),` для конструкторов роутера и Vite-плагинов CMS (таких как `,c.jsx(t.code,{children:`CmsNitroRouter`}),` и `,c.jsx(t.code,{children:`CmsUiNitroVitePlugin`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единая точка нормализации`}),` — делегирует очистку `,c.jsx(t.code,{children:`basePath`}),` (`,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),`, пробельные строки, дублирующиеся и завершающие слэши) в `,c.jsx(t.code,{children:`resolveCmsBasePath`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разделение маршрута и отображения`}),` — хранит `,c.jsx(t.code,{children:`basePath`}),` (`,c.jsx(t.code,{children:`''`}),` для корня `,c.jsx(t.code,{children:`'/'`}),`, чтобы шаблон `,c.jsx(t.code,{children:"`${basePath}/**`"}),` не создавал двойной слэш) и `,c.jsx(t.code,{children:`displayBasePath`}),` (`,c.jsx(t.code,{children:`'/'`}),` для корня `,c.jsx(t.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Неизменяемое состояние экземпляра`}),` — предоставляет `,c.jsx(t.code,{children:`protected readonly`}),` поля для наследников и геттеры только для чтения без мутации переданных опций.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new Subclass(options?: CmsNitroBasePathConfig)
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroBasePathConfig`}),` — объект конфигурации с необязательным префиксом `,c.jsx(t.code,{children:`basePath`}),` (`,c.jsx(t.code,{children:`basePath?: string | null`}),`, по умолчанию `,c.jsx(t.code,{children:`'/api/cms'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBasePath(): string`}),` — возвращает нормализованный базовый префикс URL для регистрации и монтирования маршрутов (`,c.jsx(t.code,{children:`''`}),`, если задан корень `,c.jsx(t.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDisplayBasePath(): string`}),` — возвращает отображаемый базовый путь URL (`,c.jsx(t.code,{children:`'/'`}),`, если задан корень `,c.jsx(t.code,{children:`'/'`}),`, иначе совпадает с `,c.jsx(t.code,{children:`getBasePath()`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsNitroBasePathAbstract } from '@dxtmisha/cms-nitro'

class CustomCmsPlugin extends CmsNitroBasePathAbstract {
  getCatchAllRoute(): string {
    return \`\${this.basePath}/**\`
  }
}

const plugin = new CustomCmsPlugin({ basePath: 'v1/cms/' })
plugin.getBasePath() // '/v1/cms'
plugin.getDisplayBasePath() // '/v1/cms'
plugin.getCatchAllRoute() // '/v1/cms/**'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};