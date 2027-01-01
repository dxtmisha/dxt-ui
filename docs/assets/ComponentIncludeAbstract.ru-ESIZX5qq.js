import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ComponentIncludeAbstract - Базовый класс вложенных компонентов`}),`
`,c.jsx(n.h1,{id:`класс-componentincludeabstract`,children:`Класс ComponentIncludeAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`ComponentIncludeAbstract`}),` — основа для `,c.jsx(n.strong,{children:`встраивания дочернего компонента`}),`: формирует его привязки, проксирует публичный API и рендерит.`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor(props, naming, components?, extra?, index?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props`}),` — свойства компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — формирует имена классов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`components?: DesignComponents`}),` — реестр для рендера дочернего компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extra?`}),` — дополнительные атрибуты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: string`}),` — индекс компонента.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`публичные`,children:`Публичные`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`binds: ComputedRef`}),` — итоговые атрибуты и классы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get expose`}),` — прокси API дочернего компонента; при каждом обращении создаёт новый объект, используйте один раз в `,c.jsx(n.code,{children:`setup`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — нужно ли показывать компонент.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getElement()`}),` — ссылка на элемент или экземпляр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`render(slotsChildren?, attrs?, isShow?, index?): VNode[]`}),` — рендерит дочерний компонент.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`точки-расширения`,children:`Точки расширения`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract readonly name: string`}),` — имя дочернего компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract readonly propsAttrsName?: string`}),` — prop с пользовательскими атрибутами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly exposeItems?`}),` — методы, проксируемые через `,c.jsx(n.code,{children:`expose`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected toBinds()`}),` — формирует привязки.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ComponentIncludeAbstract } from '@dxtmisha/constructor'

class BadgeInclude extends ComponentIncludeAbstract<
  { badgeAttrs?: Record<string, unknown> },
  Record<string, unknown>
> {
  protected readonly name = 'badge'
  protected readonly propsAttrsName = 'badgeAttrs'
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};