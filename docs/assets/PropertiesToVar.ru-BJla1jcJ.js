import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToVar - Преобразование значений переменных CSS`}),`
`,c.jsx(n.h1,{id:`класс-propertiestovar`,children:`Класс PropertiesToVar`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToVar`}),` преобразует токены дизайна, представляющие переменные, в стандартные пользовательские свойства CSS (`,c.jsx(n.code,{children:`--var-name: values`}),`). Он наследует класс `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синтез переменных CSS`}),` — Преобразует имена токенов переменных в пользовательские свойства с префиксом из двух дефисов (`,c.jsx(n.code,{children:`--prefix-name`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Математические выражения`}),` — Автоматически оборачивает стандартные математические выражения (`,c.jsx(n.code,{children:`+`}),`, `,c.jsx(n.code,{children:`-`}),`, `,c.jsx(n.code,{children:`*`}),`, `,c.jsx(n.code,{children:`/`}),`) внутри блоков `,c.jsx(n.code,{children:`calc(...)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Развертывание ссылок`}),` — Разрешает ссылки в фигурных скобках в вложенные форматы CSS `,c.jsx(n.code,{children:`var(...)`}),` с поддержкой резервных значений по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разрешение прозрачности`}),` — Безопасно обнаруживает переменные цветов, содержащие атрибуты прозрачности, помечая их метаданными прозрачности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет разрешенные определения переменных в файл кэша `,c.jsx(n.code,{children:`020-var`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PropertiesToVar, PropertiesItems } from '@dxtmisha/scripts'

const transformer = new PropertiesToVar(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`операции-разрешения`,children:`Операции разрешения`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для получения узлов типов переменных, синтезирования имен переменных, форматирования их значений CSS и разрешения прозрачности цветов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(property: PropertyItemsItem): string`}),` — Создает стандартные ключи именования свойств CSS (например, `,c.jsx(n.code,{children:`--sys-color-primary`}),`), ограниченные родительскими пространствами имен.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toCalculator(value: string, full?: boolean): string`}),` — Оборачивает математические выражения в инструкции `,c.jsx(n.code,{children:`calc()`}),`, если они еще не отформатированы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toLink(value: string): string`}),` — Нормализует ключи индексов ссылок в стандартные сегменты имен переменных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toValue(value: string, defaultValue?: PropertyItem['_default']): string`}),` — Рекурсивно разрешает вложенные ссылки в фигурных скобках в стандартные значения CSS `,c.jsx(n.code,{children:`var(--name, fallback)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isNone(parents: PropertyItemsParent[]): boolean`}),` — Возвращает true, если какой-либо родительский элемент имеет тип `,c.jsx(n.code,{children:`PropertyType.none`}),`, представляющий скрытое свойство.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isColorWithOpacity(property: PropertyItemsItem): boolean`}),` — Безопасно обходит ссылки на цвета для проверки активности свойств прозрачности.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};