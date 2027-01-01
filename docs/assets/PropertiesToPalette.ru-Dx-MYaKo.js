import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToPalette - Компилятор цветовых палитр и тем`}),`
`,c.jsx(t.h1,{id:`класс-propertiestopalette`,children:`Класс PropertiesToPalette`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesToPalette`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesToPalette`}),` обрабатывает токены дизайна, относящиеся к категории `,c.jsx(t.code,{children:`palette`}),`, и компилирует их в конкретные цветовые переменные и классы, сопоставленные с темами. Он наследует класс `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Компиляция тем`}),` — Сопоставляет цвета палитры с вариациями тем (такими как тема по умолчанию `,c.jsx(t.code,{children:`basic`}),`) и пользовательскими макетами дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамические свойства CSS`}),` — Преобразует необработанные оттенки в переменные CSS (типа `,c.jsx(t.code,{children:`PropertyType.var`}),` и категории `,c.jsx(t.code,{children:`PropertyCategory.color`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синтез темы по умолчанию`}),` — Генерирует сопоставления значений переменных темы по умолчанию (`,c.jsx(t.code,{children:`sys-palette`}),`), используя конфигурации резервных вариантов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование результатов`}),` — Сохраняет результаты компиляции в файл кэша `,c.jsx(t.code,{children:`002-palette`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToPalette(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`операции-жизненного-цикла-и-компиляции`,children:`Операции жизненного цикла и компиляции`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для запуска правил компиляции стандартных цветов и пользовательских тем.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParent(category: PropertyCategory.colors | PropertyCategory.class, parent: PropertyList): PropertyList`}),` — Безопасно извлекает или создает новый контейнер под ключом `,c.jsx(t.code,{children:`palette`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getClass(items: PropertyList, name: string): PropertyList`}),` — Извлекает или инициализирует объект класса в списке свойств для заданного цвета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(theme: string, name: string): string`}),` — Объединяет имя темы и имя оттенка цвета (например, `,c.jsx(t.code,{children:`basic-primary`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValue(link: string, name: string): string`}),` — Конструирует строку представления переменной в фигурных скобках.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValueDefault(item: PropertyItem, theme: string): string`}),` — Разрешает имя оттенка цвета по умолчанию, настроенное для палитры.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read(root?: PropertyList, theme?: string, designParent?: string): void`}),` — Обходит свойства палитры, добавляя оттенки тем и индикаторы по умолчанию к классам.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addItem(parent: PropertyList, link: string, theme: string, palette: PropertyList): void`}),` — Заполняет список свойств токенами цветов и ссылками.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addDefault(parent: PropertyList, theme: string, palette: PropertyItem): void`}),` — Настраивает резервный индикатор основной палитры `,c.jsx(t.code,{children:`sys-palette`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};