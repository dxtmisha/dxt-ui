import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/9. Поиск по списку`}),`
`,c.jsx(t.h1,{id:`поиск-по-списку`,children:`Поиск по списку`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`SearchList`}),` — это мощный инструмент для организации реактивного поиска и фильтрации в массивах объектов. Он инкапсулирует логику сопоставителя (matcher), управление состоянием запроса и форматирование результатов, включая подсветку совпадений.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { SearchList } from '@dxtmisha/functional-basic'

const data = [
  { id: 1, name: 'Apple', Category: 'Fruit' },
  { id: 2, name: 'Banana', Category: 'Fruit' }
]

// 1. Инициализация поиска по полям 'name' и 'Category'
const search = new SearchList(data, ['name', 'Category'])

// 2. Установка значения поиска
search.setValue('app')

// 3. Получение отфильтрованного списка
const results = search.to()
// [{ item: { id: 1, ... }, selected: true, ... }]
`})}),`
`,c.jsx(t.h2,{id:`управление-данными`,children:`Управление данными`}),`
`,c.jsx(t.p,{children:`Вы можете динамически изменять как сам список данных, так и набор столбцов, по которым производится поиск, без перезапуска всей логики.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Обновление списка данных
search.setList(newData)

// Изменение целевых столбцов
search.setColumns(['Category'])
`})}),`
`,c.jsx(t.h2,{id:`тонкая-настройка`,children:`Тонкая настройка`}),`
`,c.jsxs(t.p,{children:[`Через опции можно управлять поведением поиска, например, заставить систему возвращать все элементы, помечая совпавшие через флаг `,c.jsx(t.code,{children:`selected`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const search = new SearchList(data, ['name'], '', {
  returnEverything: true // Возвращать весь список, а не только совпадения
})

search.setValue('apple')
const list = search.to() 
// list будет содержать все элементы, но у 'Apple' будет selected: true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};