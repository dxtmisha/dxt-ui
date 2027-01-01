import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/DesignComponents - Базовый менеджер компонентов`}),`
`,c.jsx(t.h1,{id:`класс-designcomponents`,children:`Класс DesignComponents`}),`
`,c.jsx(t.p,{children:`Типизированный реестр подключённых компонентов Vue. Находит компоненты по имени, кэширует вычисляемые модификации, объединяет свойства и создаёт VNode с согласованными ключами.`}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Реестр`}),` — `,c.jsx(t.code,{children:`COMP`}),` определяет допустимые имена компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Реактивные значения по умолчанию`}),` — карты модификаций и отдельные значения могут быть ссылками.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Объединение свойств`}),` — явные свойства заменяют значения по умолчанию; классы и стили объединяются.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor( components: COMP = {} as COMP, modification?: ConstrComponentMod<P> )`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`components: COMP = {} as COMP`}),` — Реестр подключённых компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modification?: ConstrComponentMod<P>`}),` — Карты свойств по умолчанию по индексам, могут быть реактивными.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`P`}),` описывает свойства компонентов. Для отсутствующего компонента `,c.jsx(t.code,{children:`renderOne()`}),` возвращает `,c.jsx(t.code,{children:`undefined`}),`, а `,c.jsx(t.code,{children:`render()`}),` — пустой массив. Индекс модификации по умолчанию совпадает с именем компонента. Явный ключ VNode сохраняется.`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignComponents } from '@dxtmisha/functional'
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
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`поиск-в-реестре`,children:`Поиск в реестре`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`get<K extends keyof COMP>(name: K): COMP[K]`}),` — Возвращает запись реестра без создания VNode.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`is<K extends keyof COMP>(name: K): name is K`}),` — Проверяет наличие компонента в записи реестра.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`модификация-свойств`,children:`Модификация свойств`}),`
`,c.jsx(t.h4,{id:`getmodification`,children:c.jsx(t.code,{children:`getModification`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getModification<K extends keyof P>( index?: K & string | string, props?: P[K] | ConstrItem ): ConstrItem | undefined`})}),`
`,c.jsxs(t.p,{children:[`Кэширует вычисляемые значения по индексу и объединяет явные свойства через `,c.jsx(t.code,{children:`toBinds`}),`. Без непустого индекса возвращает исходные свойства без изменений.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: K & string | string`}),` — Индекс записи либо модификации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: P[K] | ConstrItem`}),` — Входные свойства.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ConstrItem | undefined`}),` — Объединённая карта свойств либо исходные свойства без индекса.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const props = /*#__PURE__*/ components.getModification('button', { disabled: false })
`})}),`
`,c.jsx(t.h3,{id:`рендеринг`,children:`Рендеринг`}),`
`,c.jsx(t.h4,{id:`renderone`,children:c.jsx(t.code,{children:`renderOne`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`renderOne< K extends keyof COMP, PK extends keyof P >( name: K & string, props?: P[PK] & ConstrItem | ConstrItem, children?: RawChildren | RawSlots, index?: PK & string | string ): VNode | undefined`})}),`
`,c.jsxs(t.p,{children:[`Создаёт один VNode с объединёнными свойствами и дочерними элементами. Возвращает `,c.jsx(t.code,{children:`undefined`}),` для отсутствующего компонента.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: K & string`}),` — Ключ подключённого компонента в реестре.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: P[PK] & ConstrItem | ConstrItem`}),` — Входные свойства.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`children?: RawChildren | RawSlots`}),` — Дочернее содержимое либо необязательный массив VNode.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: PK & string | string`}),` — Индекс записи либо модификации.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`VNode | undefined`}),` — Отрендеренный VNode либо undefined при отсутствии компонента.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const node = /*#__PURE__*/ components.renderOne('button', { title: 'Save' })
`})}),`
`,c.jsx(t.h4,{id:`render`,children:c.jsx(t.code,{children:`render`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`render< K extends keyof COMP, PK extends keyof P >( name: K & string, props?: P[PK] & ConstrItem | ConstrItem, children?: RawChildren | RawSlots, index?: PK & string | string ): VNode[]`})}),`
`,c.jsx(t.p,{children:`Оборачивает VNode в массив; возвращает пустой массив для отсутствующего компонента.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: K & string`}),` — Ключ подключённого компонента в реестре.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: P[PK] & ConstrItem | ConstrItem`}),` — Входные свойства.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`children?: RawChildren | RawSlots`}),` — Дочернее содержимое либо необязательный массив VNode.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: PK & string | string`}),` — Индекс записи либо модификации.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`VNode[]`}),` — Массив из одного VNode либо пустой массив.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nodes = /*#__PURE__*/ components.render('button')
`})}),`
`,c.jsx(t.h4,{id:`renderadd`,children:c.jsx(t.code,{children:`renderAdd`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`renderAdd< K extends keyof COMP, PK extends keyof P >( item: unknown[], name: K & string, props?: P[PK] & ConstrItem | ConstrItem, children?: RawChildren | RawSlots, index?: PK & string | string ): this`})}),`
`,c.jsx(t.p,{children:`Добавляет отрендеренные узлы в существующий массив и возвращает тот же реестр для цепочек вызовов.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: unknown[]`}),` — Существующий массив для добавления отрендеренных узлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: K & string`}),` — Ключ подключённого компонента в реестре.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: P[PK] & ConstrItem | ConstrItem`}),` — Входные свойства.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`children?: RawChildren | RawSlots`}),` — Дочернее содержимое либо необязательный массив VNode.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: PK & string | string`}),` — Индекс записи либо модификации.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр для цепочек вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nodes: unknown[] = []
components.renderAdd(nodes, 'button')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};