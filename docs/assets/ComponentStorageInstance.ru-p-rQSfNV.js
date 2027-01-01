import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/ComponentStorageInstance - Экземплярное хранилище компонентов`}),`
`,c.jsx(n.h1,{id:`класс-componentstorageinstance`,children:`Класс ComponentStorageInstance`}),`
`,c.jsxs(n.p,{children:[`Экземплярный класс для хранения и разрешения компонентов Vue со свойствами по умолчанию. При получении компонента по имени объединяет зарегистрированные свойства по умолчанию с переданными свойствами через `,c.jsx(n.code,{children:`toBind`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изолированный реестр`}),` — хранит записи компонентов в нативной карте `,c.jsx(n.code,{children:`Map<string, ComponentStorageData>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Объединение свойств`}),` — при вызове `,c.jsx(n.code,{children:`get()`}),` сливает базовые и пользовательские свойства через `,c.jsx(n.code,{children:`toBind`}),`, объединяя `,c.jsx(n.code,{children:`class`}),` и `,c.jsx(n.code,{children:`style`}),` в массивы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Цепочки вызовов`}),` — методы `,c.jsx(n.code,{children:`add()`}),` и `,c.jsx(n.code,{children:`addList()`}),` возвращают текущий экземпляр `,c.jsx(n.code,{children:`this`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( list?: ComponentStorageList )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: ComponentStorageList`}),` — Начальный список компонентов для регистрации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ComponentStorageInstance } from '@dxtmisha/functional'
import { defineComponent, h } from 'vue'

const MyButton = /*#__PURE__*/ defineComponent({
  name: 'MyButton',
  render: () => h('button')
})

const storage = /*#__PURE__*/ new ComponentStorageInstance([
  { name: 'button', component: MyButton, props: { class: 'btn-base', type: 'button' } }
])

const resolved = /*#__PURE__*/ storage.get('button', { class: 'btn-primary' })
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`получение-и-проверка`,children:`Получение и проверка`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`get< C extends Component = Component, P extends ItemList = ItemList >( name: string, props?: P ): ComponentStorageReturn<C, P> | undefined`})}),`
`,c.jsx(n.p,{children:`Получает зарегистрированный компонент по имени и объединяет его свойства по умолчанию с переданными свойствами.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Название компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P`}),` — Дополнительные свойства для объединения со свойствами по умолчанию.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComponentStorageReturn<C, P> | undefined`}),` — Компонент с объединёнными свойствами или `,c.jsx(n.code,{children:`undefined`}),`, если не найден.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const item = /*#__PURE__*/ storage.get('button', { disabled: true })
`})}),`
`,c.jsx(n.h4,{id:`getcomponent`,children:c.jsx(n.code,{children:`getComponent`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getComponent< C extends Component = Component >( name: string ): C | undefined`})}),`
`,c.jsx(n.p,{children:`Возвращает только разрешённый Vue компонент, зарегистрированный под указанным именем.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Название компонента.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`C | undefined`}),` — Разрешённый Vue компонент или `,c.jsx(n.code,{children:`undefined`}),`, если не найден.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const component = /*#__PURE__*/ storage.getComponent('button')
`})}),`
`,c.jsx(n.h4,{id:`has`,children:c.jsx(n.code,{children:`has`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`has(name: string): boolean`})}),`
`,c.jsx(n.p,{children:`Проверяет, зарегистрирован ли в хранилище компонент с указанным именем.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Название компонента.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если компонент существует.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const exists = /*#__PURE__*/ storage.has('button')
`})}),`
`,c.jsx(n.h3,{id:`регистрация`,children:`Регистрация`}),`
`,c.jsx(n.h4,{id:`add`,children:c.jsx(n.code,{children:`add`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`add< C extends Component = Component, P extends ItemList = ItemList >( name: string, component: ComponentStorageComponent<C>, props?: P ): this`})}),`
`,c.jsx(n.p,{children:`Регистрирует Vue компонент или функцию ленивого получения с необязательными свойствами по умолчанию в хранилище.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Название компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component: ComponentStorageComponent<C>`}),` — Vue компонент или функция ленивого получения `,c.jsx(n.code,{children:`() => C | undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P`}),` — Свойства по умолчанию для компонента.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`storage.add('button', MyButton, { type: 'button' })
storage.add('button-outline', () => storage.getComponent('button'), { outline: true })
`})}),`
`,c.jsx(n.h4,{id:`addlist`,children:c.jsx(n.code,{children:`addList`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`addList(list: ComponentStorageList): this`})}),`
`,c.jsx(n.p,{children:`Регистрирует список Vue компонентов с их свойствами по умолчанию в хранилище.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: ComponentStorageList`}),` — Список элементов регистрации компонентов.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`storage.addList([
  { name: 'button', component: MyButton, props: { type: 'button' } }
])
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};