import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Classes/ComponentStorage - Глобальное хранилище компонентов`}),`
`,c.jsx(n.h1,{id:`класс-componentstorage`,children:`Класс ComponentStorage`}),`
`,c.jsxs(n.p,{children:[`Статический фасад для хранения и получения компонентов Vue со свойствами по умолчанию. Использует единый общий экземпляр `,c.jsx(n.code,{children:`ComponentStorageInstance`}),` для всего процесса (включая SSR).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Статический интерфейс`}),` — регистрация и получение компонентов без необходимости ручного создания экземпляра.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивая инициализация`}),` — единый экземпляр `,c.jsx(n.code,{children:`ComponentStorageInstance`}),` создаётся только при первом обращении через `,c.jsx(n.code,{children:`getItem()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Интеграция с `,c.jsx(n.code,{children:`dxtFunctionalPlugin`})]}),` — автоматически наполняется при передаче опции `,c.jsx(n.code,{children:`components`}),` в плагин инициализации приложения.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ComponentStorage } from '@dxtmisha/functional'
import { defineComponent, h } from 'vue'

const MyButton = /*#__PURE__*/ defineComponent({
  name: 'MyButton',
  render: () => h('button')
})

ComponentStorage.add('button', MyButton, { class: 'btn-base' })
const resolved = /*#__PURE__*/ ComponentStorage.get('button', { class: 'btn-primary' })
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`получение-и-проверка`,children:`Получение и проверка`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`static get< C extends Component = Component, P extends ItemList = ItemList >( name: string, props?: P ): ComponentStorageReturn<C, P> | undefined`})}),`
`,c.jsx(n.p,{children:`Получает зарегистрированный компонент по имени и объединяет его свойства по умолчанию с переданными свойствами.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Название компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P`}),` — Дополнительные свойства для объединения со свойствами по умолчанию.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComponentStorageReturn<C, P> | undefined`}),` — Компонент с объединёнными свойствами или `,c.jsx(n.code,{children:`undefined`}),`, если не найден.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const item = /*#__PURE__*/ ComponentStorage.get('button', { disabled: true })
`})}),`
`,c.jsx(n.h4,{id:`has`,children:c.jsx(n.code,{children:`has`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`static has(name: string): boolean`})}),`
`,c.jsx(n.p,{children:`Проверяет, зарегистрирован ли в хранилище компонент с указанным именем.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Название компонента.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если компонент существует.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const exists = /*#__PURE__*/ ComponentStorage.has('button')
`})}),`
`,c.jsx(n.h4,{id:`getitem`,children:c.jsx(n.code,{children:`getItem`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`static getItem(): ComponentStorageInstance`})}),`
`,c.jsxs(n.p,{children:[`Возвращает общий экземпляр `,c.jsx(n.code,{children:`ComponentStorageInstance`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComponentStorageInstance`}),` — Общий экземпляр `,c.jsx(n.code,{children:`ComponentStorageInstance`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const instance = /*#__PURE__*/ ComponentStorage.getItem()
`})}),`
`,c.jsx(n.h3,{id:`регистрация`,children:`Регистрация`}),`
`,c.jsx(n.h4,{id:`add`,children:c.jsx(n.code,{children:`add`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`static add< C extends Component = Component, P extends ItemList = ItemList >( name: string, component: C, props?: P ): void`})}),`
`,c.jsx(n.p,{children:`Регистрирует Vue компонент с необязательными свойствами по умолчанию в хранилище.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Название компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component: C`}),` — Vue компонент.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P`}),` — Свойства по умолчанию для компонента.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`}),` — Нет возвращаемого значения.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ComponentStorage.add('button', MyButton, { type: 'button' })
`})}),`
`,c.jsx(n.h4,{id:`addlist`,children:c.jsx(n.code,{children:`addList`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`static addList(list: ComponentStorageList): void`})}),`
`,c.jsx(n.p,{children:`Регистрирует список Vue компонентов с их свойствами по умолчанию в хранилище.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: ComponentStorageList`}),` — Список элементов регистрации компонентов.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`}),` — Нет возвращаемого значения.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ComponentStorage.addList([
  { name: 'button', component: MyButton, props: { type: 'button' } }
])
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};