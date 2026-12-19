import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Classes/DesignComponents - Базовый менеджер компонентов`}),`
`,c.jsx(n.h1,{id:`класс-designcomponents`,children:`Класс DesignComponents`}),`
`,c.jsx(n.p,{children:`Типизированный реестр подключённых компонентов Vue. Находит компоненты по имени, кэширует вычисляемые модификации, объединяет свойства и создаёт VNode с согласованными ключами.`}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Реестр`}),` — `,c.jsx(n.code,{children:`COMP`}),` определяет допустимые имена компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Реактивные значения по умолчанию`}),` — карты модификаций и отдельные значения могут быть ссылками.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Объединение свойств`}),` — явные свойства заменяют значения по умолчанию; классы и стили объединяются.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( components: COMP = {} as COMP, modification?: ConstrComponentMod<P> )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`components: COMP = {} as COMP`}),` — Реестр подключённых компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modification?: ConstrComponentMod<P>`}),` — Карты свойств по умолчанию по индексам, могут быть реактивными.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`P`}),` описывает свойства компонентов. Для отсутствующего компонента `,c.jsx(n.code,{children:`renderOne()`}),` возвращает `,c.jsx(n.code,{children:`undefined`}),`, а `,c.jsx(n.code,{children:`render()`}),` — пустой массив. Индекс модификации по умолчанию совпадает с именем компонента. Явный ключ VNode сохраняется.`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignComponents } from '@dxtmisha/functional'
import { ref } from 'vue'

const disabled = /*#__PURE__*/ ref(false)
const components = /*#__PURE__*/ new DesignComponents(
  { button: 'button' },
  { button: { disabled, class: 'base' } }
)
const node = /*#__PURE__*/ components.renderOne('button', { title: 'Save' })
disabled.value = true
const updatedNode = /*#__PURE__*/ components.renderOne('button')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`поиск-в-реестре`,children:`Поиск в реестре`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`get<K extends keyof COMP>(name: K): COMP[K]`}),` — Возвращает запись реестра без создания VNode.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`is<K extends keyof COMP>(name: K): name is K`}),` — Проверяет наличие компонента в записи реестра.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`модификация-свойств`,children:`Модификация свойств`}),`
`,c.jsx(n.h4,{id:`getmodification`,children:c.jsx(n.code,{children:`getModification`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getModification<K extends keyof P>( index?: K & string | string, props?: P[K] | ConstrItem ): ConstrItem | undefined`})}),`
`,c.jsxs(n.p,{children:[`Кэширует вычисляемые значения по индексу и объединяет явные свойства через `,c.jsx(n.code,{children:`toBinds`}),`. Без непустого индекса возвращает исходные свойства без изменений.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: K & string | string`}),` — Индекс записи либо модификации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P[K] | ConstrItem`}),` — Входные свойства.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ConstrItem | undefined`}),` — Объединённая карта свойств либо исходные свойства без индекса.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const props = /*#__PURE__*/ components.getModification('button', { disabled: false })
`})}),`
`,c.jsx(n.h3,{id:`рендеринг`,children:`Рендеринг`}),`
`,c.jsx(n.h4,{id:`renderone`,children:c.jsx(n.code,{children:`renderOne`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`renderOne< K extends keyof COMP, PK extends keyof P >( name: K & string, props?: P[PK] & ConstrItem | ConstrItem, children?: RawChildren | RawSlots, index?: PK & string | string ): VNode | undefined`})}),`
`,c.jsxs(n.p,{children:[`Создаёт один VNode с объединёнными свойствами и дочерними элементами. Возвращает `,c.jsx(n.code,{children:`undefined`}),` для отсутствующего компонента.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: K & string`}),` — Ключ подключённого компонента в реестре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P[PK] & ConstrItem | ConstrItem`}),` — Входные свойства.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`children?: RawChildren | RawSlots`}),` — Дочернее содержимое либо необязательный массив VNode.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: PK & string | string`}),` — Индекс записи либо модификации.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`VNode | undefined`}),` — Отрендеренный VNode либо undefined при отсутствии компонента.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const node = /*#__PURE__*/ components.renderOne('button', { title: 'Save' })
`})}),`
`,c.jsx(n.h4,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`render< K extends keyof COMP, PK extends keyof P >( name: K & string, props?: P[PK] & ConstrItem | ConstrItem, children?: RawChildren | RawSlots, index?: PK & string | string ): VNode[]`})}),`
`,c.jsx(n.p,{children:`Оборачивает VNode в массив; возвращает пустой массив для отсутствующего компонента.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: K & string`}),` — Ключ подключённого компонента в реестре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P[PK] & ConstrItem | ConstrItem`}),` — Входные свойства.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`children?: RawChildren | RawSlots`}),` — Дочернее содержимое либо необязательный массив VNode.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: PK & string | string`}),` — Индекс записи либо модификации.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`VNode[]`}),` — Массив из одного VNode либо пустой массив.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes = /*#__PURE__*/ components.render('button')
`})}),`
`,c.jsx(n.h4,{id:`renderadd`,children:c.jsx(n.code,{children:`renderAdd`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`renderAdd< K extends keyof COMP, PK extends keyof P >( item: unknown[], name: K & string, props?: P[PK] & ConstrItem | ConstrItem, children?: RawChildren | RawSlots, index?: PK & string | string ): this`})}),`
`,c.jsx(n.p,{children:`Добавляет отрендеренные узлы в существующий массив и возвращает тот же реестр для цепочек вызовов.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: unknown[]`}),` — Существующий массив для добавления отрендеренных узлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: K & string`}),` — Ключ подключённого компонента в реестре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P[PK] & ConstrItem | ConstrItem`}),` — Входные свойства.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`children?: RawChildren | RawSlots`}),` — Дочернее содержимое либо необязательный массив VNode.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: PK & string | string`}),` — Индекс записи либо модификации.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр для цепочек вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes: unknown[] = []
components.renderAdd(nodes, 'button')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};