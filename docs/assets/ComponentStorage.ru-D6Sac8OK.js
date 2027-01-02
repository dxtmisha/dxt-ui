import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/ComponentStorage - Глобальное хранилище компонентов`}),`
`,c.jsx(t.h1,{id:`класс-componentstorage`,children:`Класс ComponentStorage`}),`
`,c.jsxs(t.p,{children:[`Статический фасад для хранения и получения компонентов Vue со свойствами по умолчанию. Использует единый общий экземпляр `,c.jsx(t.code,{children:`ComponentStorageInstance`}),` для всего процесса (включая SSR).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Статический интерфейс`}),` — регистрация и получение компонентов без необходимости ручного создания экземпляра.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивая инициализация`}),` — единый экземпляр `,c.jsx(t.code,{children:`ComponentStorageInstance`}),` создаётся только при первом обращении через `,c.jsx(t.code,{children:`getItem()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Интеграция с `,c.jsx(t.code,{children:`dxtFunctionalPlugin`})]}),` — автоматически наполняется при передаче опции `,c.jsx(t.code,{children:`components`}),` в плагин инициализации приложения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Декларативный рендеринг`}),` — отображение зарегистрированных компонентов прямо в шаблонах Vue через `,c.jsx(t.code,{children:`ComponentStorageOutlet`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ComponentStorage } from '@dxtmisha/functional'
import { defineComponent, h } from 'vue'

const MyButton = /*#__PURE__*/ defineComponent({
  name: 'MyButton',
  render: () => h('button')
})

ComponentStorage.add('button', MyButton, { class: 'btn-base' })
const resolved = /*#__PURE__*/ ComponentStorage.get('button', { class: 'btn-primary' })
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`получение-и-проверка`,children:`Получение и проверка`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`static get< C extends Component = Component, P extends ItemList = ItemList >( name: string, props?: P ): ComponentStorageReturn<C, P> | undefined`})}),`
`,c.jsx(t.p,{children:`Получает зарегистрированный компонент по имени и объединяет его свойства по умолчанию с переданными свойствами.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Название компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: P`}),` — Дополнительные свойства для объединения со свойствами по умолчанию.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ComponentStorageReturn<C, P> | undefined`}),` — Компонент с объединёнными свойствами или `,c.jsx(t.code,{children:`undefined`}),`, если не найден.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const item = /*#__PURE__*/ ComponentStorage.get('button', { disabled: true })
`})}),`
`,c.jsx(t.h4,{id:`getcomponent`,children:c.jsx(t.code,{children:`getComponent`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`static getComponent< C extends Component = Component >( name: string ): C | undefined`})}),`
`,c.jsx(t.p,{children:`Возвращает только разрешённый Vue компонент, зарегистрированный под указанным именем.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Название компонента.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`C | undefined`}),` — Разрешённый Vue компонент или `,c.jsx(t.code,{children:`undefined`}),`, если не найден.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const component = /*#__PURE__*/ ComponentStorage.getComponent('button')
`})}),`
`,c.jsx(t.h4,{id:`has`,children:c.jsx(t.code,{children:`has`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`static has(name: string): boolean`})}),`
`,c.jsx(t.p,{children:`Проверяет, зарегистрирован ли в хранилище компонент с указанным именем.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Название компонента.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если компонент существует.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const exists = /*#__PURE__*/ ComponentStorage.has('button')
`})}),`
`,c.jsx(t.h4,{id:`getitem`,children:c.jsx(t.code,{children:`getItem`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`static getItem(): ComponentStorageInstance`})}),`
`,c.jsxs(t.p,{children:[`Возвращает общий экземпляр `,c.jsx(t.code,{children:`ComponentStorageInstance`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ComponentStorageInstance`}),` — Общий экземпляр `,c.jsx(t.code,{children:`ComponentStorageInstance`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const instance = /*#__PURE__*/ ComponentStorage.getItem()
`})}),`
`,c.jsx(t.h3,{id:`регистрация`,children:`Регистрация`}),`
`,c.jsx(t.h4,{id:`add`,children:c.jsx(t.code,{children:`add`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`static add< C extends Component = Component, P extends ItemList = ItemList >( name: string, component: ComponentStorageComponent<C>, props?: P ): void`})}),`
`,c.jsx(t.p,{children:`Регистрирует Vue компонент или функцию ленивого получения с необязательными свойствами по умолчанию в хранилище.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Название компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: ComponentStorageComponent<C>`}),` — Vue компонент или функция ленивого получения `,c.jsx(t.code,{children:`() => C | undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: P`}),` — Свойства по умолчанию для компонента.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`}),` — Нет возвращаемого значения.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ComponentStorage.add('button', MyButton, { type: 'button' })
ComponentStorage.add('button-outline', () => ComponentStorage.getComponent('button'), { outline: true })
`})}),`
`,c.jsx(t.h4,{id:`addlist`,children:c.jsx(t.code,{children:`addList`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`static addList(list: ComponentStorageList): void`})}),`
`,c.jsx(t.p,{children:`Регистрирует список Vue компонентов с их свойствами по умолчанию в хранилище.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: ComponentStorageList`}),` — Список элементов регистрации компонентов.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`}),` — Нет возвращаемого значения.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ComponentStorage.addList([
  { name: 'button', component: MyButton, props: { type: 'button' } }
])
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};