import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-nitro/Classes/CmsNitroBasePathAbstract - Абстрактный класс базового пути`}),`
`,c.jsx(n.h1,{id:`класс-cmsnitrobasepathabstract`,children:`Класс CmsNitroBasePathAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsNitroBasePathAbstract`}),` является `,c.jsx(n.strong,{children:`абстрактным базовым классом`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro`}),`, который централизует нормализацию и хранение `,c.jsx(n.code,{children:`basePath`}),` и `,c.jsx(n.code,{children:`displayBasePath`}),` для конструкторов роутера и Vite-плагинов CMS (таких как `,c.jsx(n.code,{children:`CmsNitroRouter`}),` и `,c.jsx(n.code,{children:`CmsUiNitroVitePlugin`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единая точка нормализации`}),` — делегирует очистку `,c.jsx(n.code,{children:`basePath`}),` (`,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),`, пробельные строки, дублирующиеся и завершающие слэши) в `,c.jsx(n.code,{children:`resolveCmsBasePath`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разделение маршрута и отображения`}),` — хранит `,c.jsx(n.code,{children:`basePath`}),` (`,c.jsx(n.code,{children:`''`}),` для корня `,c.jsx(n.code,{children:`'/'`}),`, чтобы шаблон `,c.jsx(n.code,{children:"`${basePath}/**`"}),` не создавал двойной слэш) и `,c.jsx(n.code,{children:`displayBasePath`}),` (`,c.jsx(n.code,{children:`'/'`}),` для корня `,c.jsx(n.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Неизменяемое состояние экземпляра`}),` — предоставляет `,c.jsx(n.code,{children:`protected readonly`}),` поля для наследников и геттеры только для чтения без мутации переданных опций.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new Subclass(options?: CmsNitroBasePathConfig)
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroBasePathConfig`}),` — объект конфигурации с необязательным префиксом `,c.jsx(n.code,{children:`basePath`}),` (`,c.jsx(n.code,{children:`basePath?: string | null`}),`, по умолчанию `,c.jsx(n.code,{children:`'/api/cms'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBasePath(): string`}),` — возвращает нормализованный базовый префикс URL для регистрации и монтирования маршрутов (`,c.jsx(n.code,{children:`''`}),`, если задан корень `,c.jsx(n.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDisplayBasePath(): string`}),` — возвращает отображаемый базовый путь URL (`,c.jsx(n.code,{children:`'/'`}),`, если задан корень `,c.jsx(n.code,{children:`'/'`}),`, иначе совпадает с `,c.jsx(n.code,{children:`getBasePath()`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsNitroBasePathAbstract } from '@dxtmisha/cms-nitro'

class CustomCmsPlugin extends CmsNitroBasePathAbstract {
  getCatchAllRoute(): string {
    return \`\${this.basePath}/**\`
  }
}

const plugin = new CustomCmsPlugin({ basePath: 'v1/cms/' })
plugin.getBasePath() // '/v1/cms'
plugin.getDisplayBasePath() // '/v1/cms'
plugin.getCatchAllRoute() // '/v1/cms/**'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};