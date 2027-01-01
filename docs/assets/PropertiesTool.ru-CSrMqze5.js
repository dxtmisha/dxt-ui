import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesTool - Утилиты свойств`}),`
`,c.jsx(n.h1,{id:`класс-propertiestool`,children:`Класс PropertiesTool`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesTool`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesTool`}),` предоставляет набор статических утилит для работы с именованием компонентов, путями и чтением файлов конфигурации дизайн-системы. Он служит вспомогательным инструментом для других классов, обеспечивая единообразие в формировании имен и доступ к файловым ресурсам.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартизация имен`}),` — формирует единообразные названия компонентов и CSS-классов (camelCase).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Работа с конструктором`}),` — содержит логику для идентификации и загрузки базовых свойств конструктора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с кэшем`}),` — обеспечивает эффективное чтение файлов свойств через систему кэширования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкая конфигурация`}),` — получает список активных дизайнов напрямую из настроек окружения.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Класс предоставляет только статические методы, поэтому создание экземпляра через `,c.jsx(n.code,{children:`new`}),` не требуется.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Прямой вызов статических методов
const isConst = PropertiesTool.isConstructor('basic')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`isconstructor`,children:c.jsx(n.code,{children:`isConstructor`})}),`
`,c.jsx(n.p,{children:`Проверяет, соответствует ли переданное имя дизайна ключу конструктора системы. Это необходимо для отделения базовых мета-свойств от свойств конкретных тем оформления.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`design: string`}),` — проверяемое название дизайна.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если дизайн является конструктором.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = PropertiesTool.isConstructor('dxt.constructor');
// Результат: true
`})}),`
`,c.jsx(n.h3,{id:`getdesigns`,children:c.jsx(n.code,{children:`getDesigns`})}),`
`,c.jsx(n.p,{children:`Возвращает список идентификаторов дизайнов, доступных в текущей среде. Список включает как системный конструктор, так и дизайн, указанный в основных настройках проекта.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string[]`}),` — массив названий дизайнов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const list = PropertiesTool.getDesigns();
// Результат: ['dxt.constructor', 'my-project-design']
`})}),`
`,c.jsx(n.h3,{id:`getcomponentname`,children:c.jsx(n.code,{children:`getComponentName`})}),`
`,c.jsxs(n.p,{children:[`Формирует нормализованную строку имени компонента, объединяя название дизайна и имя самого компонента. Имя компонента автоматически преобразуется в `,c.jsx(n.code,{children:`camelCase`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`design: string`}),` — название дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component: string`}),` (опционально) — название компонента.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — сформированное имя (например, `,c.jsx(n.code,{children:`designName-componentName`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const name = PropertiesTool.getComponentName('basic', 'button-primary');
// Результат: "basic-buttonPrimary"
`})}),`
`,c.jsx(n.h3,{id:`getclassname`,children:c.jsx(n.code,{children:`getClassName`})}),`
`,c.jsxs(n.p,{children:[`Аналогичен `,c.jsx(n.code,{children:`getComponentName`}),`, но возвращает строку в формате CSS-селектора класса (с точкой в начале).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`design: string`}),` — название дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component: string`}),` (опционально) — название компонента.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — строка CSS-класса.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const selector = PropertiesTool.getClassName('basic', 'button');
// Результат: ".basic-button"
`})}),`
`,c.jsx(n.h3,{id:`readfile`,children:c.jsx(n.code,{children:`readFile`})}),`
`,c.jsxs(n.p,{children:[`Считывает и возвращает список свойств (tokens) из файловой системы. Для конструктора возвращает копию базовых свойств из `,c.jsx(n.code,{children:`properties.json`}),`, для остальных — считывает файл свойств через системный кэш.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`design: string`}),` — название дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string[] | undefined`}),` — путь к директории с файлом.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`PropertyList | undefined`}),` — объект со свойствами или `,c.jsx(n.code,{children:`undefined`}),`, если путь не указан.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const data = PropertiesTool.readFile('basic', ['src', 'theme', 'settings', 'button']);
`})}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`механизм-разрешения-имен`,children:`Механизм разрешения имен`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Трансформация регистра`}),`: Все входные имена компонентов перед объединением проходят через `,c.jsx(n.code,{children:`toCamelCase`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Префиксация`}),`: Публичные методы всегда добавляют имя дизайна в начало, что предотвращает коллизии стилей при использовании нескольких тем одновременно.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное чтение`}),`: При чтении файлов через `,c.jsx(n.code,{children:`readFile`}),` для конструктора используется глубокое копирование (`,c.jsx(n.code,{children:`copyObject`}),`), что исключает случайную мутацию глобальных базовых настроек в процессе работы других инструментов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`формирование-css-класса-для-динамического-компонента`,children:`Формирование CSS-класса для динамического компонента`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const design = 'basic'
const component = 'input-field'

const className = PropertiesTool.getClassName(design, component)
// Результат: .basic-inputField
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};