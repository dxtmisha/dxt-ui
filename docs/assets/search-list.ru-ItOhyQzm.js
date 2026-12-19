import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/9. Поиск по списку`}),`
`,c.jsx(n.h1,{id:`поиск-по-списку`,children:`Поиск по списку`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`SearchList`}),` — это мощный инструмент для организации реактивного поиска и фильтрации в массивах объектов. Он инкапсулирует логику сопоставителя (matcher), управление состоянием запроса и форматирование результатов, включая подсветку совпадений.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { SearchList } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`управление-данными`,children:`Управление данными`}),`
`,c.jsx(n.p,{children:`Вы можете динамически изменять как сам список данных, так и набор столбцов, по которым производится поиск, без перезапуска всей логики.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Обновление списка данных
search.setList(newData)

// Изменение целевых столбцов
search.setColumns(['Category'])
`})}),`
`,c.jsx(n.h2,{id:`тонкая-настройка`,children:`Тонкая настройка`}),`
`,c.jsxs(n.p,{children:[`Через опции можно управлять поведением поиска, например, заставить систему возвращать все элементы, помечая совпавшие через флаг `,c.jsx(n.code,{children:`selected`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const search = new SearchList(data, ['name'], '', {
  returnEverything: true // Возвращать весь список, а не только совпадения
})

search.setValue('apple')
const list = search.to() 
// list будет содержать все элементы, но у 'Apple' будет selected: true
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};