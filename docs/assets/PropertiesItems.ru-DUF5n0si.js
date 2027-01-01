import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesItems - Координатор дерева свойств`}),`
`,c.jsx(n.h1,{id:`класс-propertiesitems`,children:`Класс PropertiesItems`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesItems`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesItems`}),` выступает в качестве центрального координатора для навигации и поиска по сложным деревьям свойств дизайна. Он предоставляет уровень абстракции, который скрывает сложности обхода дерева, декодирования индексов и фильтрации по конкретным дизайнам. Если вам нужно найти конкретный токен по его пути через точку, выполнить глобальный поиск по категориям или запустить глубокие рекурсивные операции, `,c.jsx(n.code,{children:`PropertiesItems`}),` служит основным движком для обнаружения свойств.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Фокусировка на дизайне`}),` — позволяет фильтровать всю область взаимодействия со свойствами до одной темы дизайна или кластера компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глубокое разрешение метаданных`}),` — преобразует простые строки индексов (например, `,c.jsx(n.code,{children:`theme.colors.primary`}),`) в содержательные объекты информации с полным родительским контекстом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Унифицированный движок обхода`}),` — предоставляет согласованные механизмы `,c.jsx(n.code,{children:`each`}),` и `,c.jsx(n.code,{children:`find`}),` как для поверхностного, так и для глубокого рекурсивного исследования иерархии токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Семантическая трансляция путей`}),` — автоматически обрабатывает нормализацию путей, преобразование kebab-to-camelCase и поддержку специальных символов ссылок, таких как `,c.jsx(n.code,{children:`?`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Фильтрация по категориям и переменным`}),` — включает оптимизированные методы поиска для извлечения подмножеств токенов на основе их функциональной категории или типа переменной.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`PropertiesItems(properties)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties: PropertyList`}),` — полный список свойств (дерево токенов) для управления.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Инициализация менеджера с деревом токенов
const manager = new PropertiesItems(allTokenData)

// 2. (Опционально) Установка фокуса на конкретный дизайн
manager.setFocusDesign('my-theme')

// 3. Получение отфильтрованной структуры
const currentTokens = manager.get()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): PropertyList`}),` — возвращает текущую структуру свойств (поддерживает фильтрацию фокуса).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesigns(): string[]`}),` — возвращает список доступных названий дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(index): PropertyItem`}),` — извлекает конкретную запись свойства по её индексу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInfo(index): PropertyItemsItem`}),` — разрешает полные метаданные и иерархию родителей для данного индекса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getKeys(index): string[]`}),` — декодирует строку пути в нормализованные сегменты ключей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(name, item): string`}),` — возвращает отображаемое имя свойства с учетом переименований.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getReName(name, item): string`}),` — возвращает переименованное имя свойства.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParentsName(parents, variable?): string[]`}),` — возвращает имена родительских категорий.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMedia(): PropertyItemsMedia`}),` — возвращает карту медиа-запросов и точек останова.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLink(design, component, value): string`}),` — разрешает ссылку токена дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLinkToName(design, component, value): void`}),` — связывает токен с именем свойства.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLinkToValue(design, component, value): void`}),` — связывает токен со значением свойства.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLinkForName(design, component, value): void`}),` — разрешает ссылку для имени свойства.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLinkByDesign(design, value): string`}),` — разрешает ссылку с учетом активного дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`each(callback, property?): T[]`}),` — выполняет глубокий рекурсивный обход дерева.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`eachMainOnly(callback, property?): T[]`}),` — итерирует только по основным свойствам токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`find(callback): PropertyItemsItem[]`}),` — ищет записи, соответствующие пользовательским условиям.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findCategory(category): PropertyItemsItem[]`}),` — извлекает токены, относящиеся к специфическим функциональным категориям.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findVariable(variable): PropertyItemsItem[]`}),` — выполняет поиск свойств по CSS-переменной.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFocusDesign(name, design?): boolean`}),` — проверяет, относится ли свойство к активному дизайну.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setFocusDesign(design): this`}),` — ограничивает область операций конкретным дизайном.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`write(name): void`}),` — сохраняет свойства в файл.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`поток-обнаружения-метаданных-и-обхода`,children:`Поток обнаружения метаданных и обхода`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesItems`}),` координирует несколько сложных логических потоков:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Декодирование индекса`}),`: При запросе индекса вида `,c.jsx(n.code,{children:`theme.button-main.color`}),` класс нормализует сегменты в camelCase и сопоставляет их с вложенными объектами `,c.jsx(n.code,{children:`value`}),` в дереве.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление контекстом пути`}),`: Во время обхода (`,c.jsx(n.code,{children:`each`}),`) класс поддерживает стек `,c.jsx(n.code,{children:`parents`}),`, позволяя каждому обнаруженному узлу точно знать свое место в иерархии (критично для генерации CSS-переменных или путей документации).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция дизайна`}),`: Вызывая `,c.jsx(n.code,{children:`setFocusDesign()`}),`, пользователи могут переключать «вид» всего дерева. Последующие вызовы `,c.jsx(n.code,{children:`get()`}),` или `,c.jsx(n.code,{children:`each()`}),` будут автоматически игнорировать дизайны, которые НЕ являются сфокусированным или общим `,c.jsx(n.code,{children:`_constructor`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация ссылок`}),`: Методы типа `,c.jsx(n.code,{children:`getLink()`}),` обрабатывают трансформацию устаревших символов путей (таких как `,c.jsx(n.code,{children:`??`}),` и `,c.jsx(n.code,{children:`?`}),`) в абсолютные, полные индексы свойств, добавляя текущий контекст дизайна и компонента перед ними.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};