import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToClone - Преобразование наследования параметров`}),`
`,c.jsx(n.h1,{id:`класс-propertiestoclone`,children:`Класс PropertiesToClone`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToClone`}),` дублирует параметры и структуры конфигурации из родительских элементов в соответствующие дочерние свойства. Он наследует класс `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Каскадная конфигурация`}),` — Клонирует настройки, помеченные флагом `,c.jsx(n.code,{children:`settingClone`}),`, вниз по дереву свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глубокий обход`}),` — Рекурсивно сканирует и наследует атрибуты для похожих свойств у потомков.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Игнорирование типов`}),` — Автоматически игнорирует типы переменных и свойств при клонировании во избежание перезаписи значений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет состояние обработанных свойств в файл кэша `,c.jsx(n.code,{children:`007-01-clone`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PropertiesToClone, PropertiesItems } from '@dxtmisha/scripts'

const transformer = new PropertiesToClone(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`операции-клонирования`,children:`Операции клонирования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для обхода всех свойств и применения клонирования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findItem(parent: PropertyItem, name: string): PropertyItem[]`}),` — Рекурсивно ищет похожие записи свойств на уровнях потомков родительского элемента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update(original: PropertyItem, properties: PropertyItem[]): void`}),` — Выполняет внедрение атрибутов, объединяя свойства оригинального элемента без перезаписи существующих данных.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};