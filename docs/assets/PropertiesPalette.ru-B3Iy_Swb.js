import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesPalette - Менеджер палитры и оттенков`}),`
`,c.jsx(n.h1,{id:`класс-propertiespalette`,children:`Класс PropertiesPalette`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesPalette`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesPalette`}),` — это специализированный менеджер для работы с токенами дизайна, связанными с цветом. Он фокусируется на двух основных областях: управлении шагами насыщенности цвета (оттенками) и отслеживании фактического использования цветов палитры в функциональных переменных. Анализируя способы использования цветов в системе дизайна, он помогает гарантировать согласованность определений тем и правильность ссылок сгенерированных CSS-переменных на соответствующие записи в палитре.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обнаружение насыщенности`}),` — автоматически извлекает доступные уровни оттенков (например, 50, 100, 200) из дерева свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отслеживание использования`}),` — идентифицирует, какие цвета палитры фактически сопоставлены с переменными компонентов, упрощая удаление неиспользуемого кода или проведение аудита.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сопоставление с учетом темы`}),` — разрешает сложные ссылки на цвета, учитывая специфические для темы переопределения (например, `,c.jsx(n.code,{children:`basic`}),` или `,c.jsx(n.code,{children:`dark`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синтез CSS-переменных`}),` — прозрачно преобразует внутренние ссылки на цвета в стандартизированные имена CSS-переменных (например, `,c.jsx(n.code,{children:`--design-palette-theme-color`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`PropertiesPalette(items)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: PropertiesItems`}),` — экземпляр координационного класса, отвечающего за обход и поиск в дереве свойств.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Подготовка необходимого координатора
const manager = new PropertiesItems(allTokenData)

// 2. Создание менеджера палитры
const palette = new PropertiesPalette(manager)

// 3. Извлечение активных оттенков или используемых цветов
const shades = palette.getShade()
const usedColors = palette.getUsed()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`getshade`,children:c.jsx(n.code,{children:`getShade`})}),`
`,c.jsx(n.p,{children:`Извлекает список доступных уровней насыщенности (оттенков), сгруппированных по дизайну. Метод сканирует все дерево свойств на наличие элементов, классифицированных именно как 'shade' (оттенок), и возвращает их разрешенные структуры. Эти оттенки обычно представляют числовую шкалу насыщенности цвета (например, 50, 100, 200), используемую в дизайн-системе.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`PropertyPaletteList`}),` — специализированный объект, где ключами являются названия дизайнов, а значениями — массивы токенов оттенков цветов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const shades = palette.getShade();
// Результат: { "basic": ["50", "100", ...], "premium": ["50", ...] }
`})}),`
`,c.jsx(n.h3,{id:`getused`,children:c.jsx(n.code,{children:`getUsed`})}),`
`,c.jsx(n.p,{children:`Генерирует исчерпывающий отчет обо всех цветах палитры, используемых в данный момент в функциональных переменных во всей системе дизайна. Он выполняет итерацию по всем токенам, идентифицируя ссылки на CSS-переменные, которые указывают на записи палитры, и сопоставляет их с сгенерированными именами CSS-переменных. Это необходимо для аудита использования цветов и выявления неиспользуемых записей палитры.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`PropertyPaletteUsed[]`}),` — массив объектов, каждый из которых содержит имя функциональной переменной и соответствующее ей имя CSS-переменной, производное от палитры.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const report = palette.getUsed();
/* Результат: 
[
  { "name": "primaryBackground", "value": ["--basic-palette-basic-blue-50"] }
] 
*/
`})}),`
`,c.jsx(n.h3,{id:`getfocusused`,children:c.jsx(n.code,{children:`getFocusUsed`})}),`
`,c.jsx(n.p,{children:`Рекурсивно разрешает конкретное значение свойства для определения его конечного источника в палитре. Этот вспомогательный метод используется для отслеживания ссылок через несколько уровней абстракции (например, переменные компонентов, указывающие на цвета темы, которые, в свою очередь, указывают на оттенки палитры).`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: PropertyItem['value'][]`}),` — список известных значений палитры для проверки в процессе разрешения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`design: string`}),` — название текущей темы дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component: string`}),` — имя контекста компонента, для которого выполняется разрешение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string`}),` — необработанное значение или ссылка (например, `,c.jsx(n.code,{children:`{color.primary}`}),`) для отслеживания до палитры.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — конечная разрешенная строка значения, если она ведет к записи в палитре; в противном случае — `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const source = palette.getFocusUsed(
  paletteList, 
  'basic', 
  'button', 
  '{color.primary}'
);
`})}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`поток-разрешения-использования-цветов`,children:`Поток разрешения использования цветов`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesPalette`}),` выполняет глубокий анализ того, как цвета переходят из палитры к компонентам:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обход дерева`}),`: Используя `,c.jsx(n.code,{children:`PropertiesItems.each()`}),`, класс посещает каждый узел в системе дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Фильтрация переменных`}),`: Он нацелен именно на элементы типа `,c.jsx(n.code,{children:`var`}),`, которые сами не классифицируются как `,c.jsx(n.code,{children:`color`}),`, но содержат строковые значения, похожие на ссылки на цвета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивное разрешение ссылок`}),`: При обнаружении кандидата `,c.jsx(n.code,{children:`getFocusUsed()`}),` разрешает любые промежуточные ссылки (например, `,c.jsx(n.code,{children:`primary`}),` -> `,c.jsx(n.code,{children:`theme.brand.main`}),` -> `,c.jsx(n.code,{children:`palette.blue.50`}),`), пока не достигнет необработанного определения палитры или не подтвердит, что ссылка не относится к палитре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Определение темы`}),`: Он исследует иерархию (`,c.jsx(n.code,{children:`parents`}),`), чтобы определить, принадлежит ли цвет конкретному блоку темы, что позволяет правильно назвать результирующую CSS-переменную (например, добавив имя темы в начало).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Агрегация данных`}),`: Результаты группируются по имени переменной, предоставляя четкую карту того, какие функциональные токены потребляют те или иные цвета палитры.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`извлечение-оттенков-и-использования`,children:`Извлечение оттенков и использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const manager = new PropertiesItems(allTokenData)
const palette = new PropertiesPalette(manager)

// 1. Получение доступных оттенков
const shades = palette.getShade()

// 2. Сканирование используемых цветов в компонентах
const report = palette.getUsed()
`})}),`
`,c.jsx(n.h3,{id:`ручное-разрешение-ссылки`,children:`Ручное разрешение ссылки`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const isPaletteValue = palette.getFocusUsed(
  paletteValueList, 
  'basic', 
  'button', 
  '{color.primary}'
)
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};