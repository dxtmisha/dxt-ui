import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ComponentIncludeAbstract - Базовый класс вложенных компонентов`}),`
`,c.jsx(t.h1,{id:`класс-componentincludeabstract`,children:`Класс ComponentIncludeAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ComponentIncludeAbstract`}),` — основа для `,c.jsx(t.strong,{children:`встраивания дочернего компонента`}),`: формирует его привязки, проксирует публичный API и рендерит.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor(props, naming, components?, extra?, index?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props`}),` — свойства компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — формирует имена классов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`components?: DesignComponents`}),` — реестр для рендера дочернего компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extra?`}),` — дополнительные атрибуты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: string`}),` — индекс компонента.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`публичные`,children:`Публичные`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`binds: ComputedRef`}),` — итоговые атрибуты и классы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get expose`}),` — прокси API дочернего компонента; при каждом обращении создаёт новый объект, используйте один раз в `,c.jsx(t.code,{children:`setup`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — нужно ли показывать компонент.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getElement()`}),` — ссылка на элемент или экземпляр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`render(slotsChildren?, attrs?, isShow?, index?): VNode[]`}),` — рендерит дочерний компонент.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`точки-расширения`,children:`Точки расширения`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract readonly name: string`}),` — имя дочернего компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract readonly propsAttrsName?: string`}),` — prop с пользовательскими атрибутами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly exposeItems?`}),` — методы, проксируемые через `,c.jsx(t.code,{children:`expose`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected toBinds()`}),` — формирует привязки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ComponentIncludeAbstract } from '@dxtmisha/constructor'

class BadgeInclude extends ComponentIncludeAbstract<
  { badgeAttrs?: Record<string, unknown> },
  Record<string, unknown>
> {
  protected readonly name = 'badge'
  protected readonly propsAttrsName = 'badgeAttrs'
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};