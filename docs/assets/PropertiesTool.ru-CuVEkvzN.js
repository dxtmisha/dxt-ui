import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesTool - Утилиты свойств`}),`
`,c.jsx(t.h1,{id:`класс-propertiestool`,children:`Класс PropertiesTool`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesTool`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesTool`}),` предоставляет набор статических утилит для работы с именованием компонентов, путями и чтением файлов конфигурации дизайн-системы. Он служит вспомогательным инструментом для других классов, обеспечивая единообразие в формировании имен и доступ к файловым ресурсам.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартизация имен`}),` — формирует единообразные названия компонентов и CSS-классов (camelCase).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Работа с конструктором`}),` — содержит логику для идентификации и загрузки базовых свойств конструктора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с кэшем`}),` — обеспечивает эффективное чтение файлов свойств через систему кэширования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкая конфигурация`}),` — получает список активных дизайнов напрямую из настроек окружения.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Класс предоставляет только статические методы, поэтому создание экземпляра через `,c.jsx(t.code,{children:`new`}),` не требуется.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Прямой вызов статических методов
const isConst = PropertiesTool.isConstructor('basic')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`isconstructor`,children:c.jsx(t.code,{children:`isConstructor`})}),`
`,c.jsx(t.p,{children:`Проверяет, соответствует ли переданное имя дизайна ключу конструктора системы. Это необходимо для отделения базовых мета-свойств от свойств конкретных тем оформления.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`design: string`}),` — проверяемое название дизайна.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если дизайн является конструктором.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = PropertiesTool.isConstructor('dxt.constructor');
// Результат: true
`})}),`
`,c.jsx(t.h3,{id:`getdesigns`,children:c.jsx(t.code,{children:`getDesigns`})}),`
`,c.jsx(t.p,{children:`Возвращает список идентификаторов дизайнов, доступных в текущей среде. Список включает как системный конструктор, так и дизайн, указанный в основных настройках проекта.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string[]`}),` — массив названий дизайнов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const list = PropertiesTool.getDesigns();
// Результат: ['dxt.constructor', 'my-project-design']
`})}),`
`,c.jsx(t.h3,{id:`getcomponentname`,children:c.jsx(t.code,{children:`getComponentName`})}),`
`,c.jsxs(t.p,{children:[`Формирует нормализованную строку имени компонента, объединяя название дизайна и имя самого компонента. Имя компонента автоматически преобразуется в `,c.jsx(t.code,{children:`camelCase`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`design: string`}),` — название дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: string`}),` (опционально) — название компонента.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — сформированное имя (например, `,c.jsx(t.code,{children:`designName-componentName`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const name = PropertiesTool.getComponentName('basic', 'button-primary');
// Результат: "basic-buttonPrimary"
`})}),`
`,c.jsx(t.h3,{id:`getclassname`,children:c.jsx(t.code,{children:`getClassName`})}),`
`,c.jsxs(t.p,{children:[`Аналогичен `,c.jsx(t.code,{children:`getComponentName`}),`, но возвращает строку в формате CSS-селектора класса (с точкой в начале).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`design: string`}),` — название дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: string`}),` (опционально) — название компонента.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — строка CSS-класса.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const selector = PropertiesTool.getClassName('basic', 'button');
// Результат: ".basic-button"
`})}),`
`,c.jsx(t.h3,{id:`readfile`,children:c.jsx(t.code,{children:`readFile`})}),`
`,c.jsxs(t.p,{children:[`Считывает и возвращает список свойств (tokens) из файловой системы. Для конструктора возвращает копию базовых свойств из `,c.jsx(t.code,{children:`properties.json`}),`, для остальных — считывает файл свойств через системный кэш.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`design: string`}),` — название дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string[] | undefined`}),` — путь к директории с файлом.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`PropertyList | undefined`}),` — объект со свойствами или `,c.jsx(t.code,{children:`undefined`}),`, если путь не указан.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const data = PropertiesTool.readFile('basic', ['src', 'theme', 'settings', 'button']);
`})}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`механизм-разрешения-имен`,children:`Механизм разрешения имен`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Трансформация регистра`}),`: Все входные имена компонентов перед объединением проходят через `,c.jsx(t.code,{children:`toCamelCase`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Префиксация`}),`: Публичные методы всегда добавляют имя дизайна в начало, что предотвращает коллизии стилей при использовании нескольких тем одновременно.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное чтение`}),`: При чтении файлов через `,c.jsx(t.code,{children:`readFile`}),` для конструктора используется глубокое копирование (`,c.jsx(t.code,{children:`copyObject`}),`), что исключает случайную мутацию глобальных базовых настроек в процессе работы других инструментов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`формирование-css-класса-для-динамического-компонента`,children:`Формирование CSS-класса для динамического компонента`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const design = 'basic'
const component = 'input-field'

const className = PropertiesTool.getClassName(design, component)
// Результат: .basic-inputField
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};