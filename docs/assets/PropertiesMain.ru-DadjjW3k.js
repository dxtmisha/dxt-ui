import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesMain - Оркестратор глобальных токенов`}),`
`,c.jsx(n.h1,{id:`класс-propertiesmain`,children:`Класс PropertiesMain`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesMain`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesMain`}),` — это высокоуровневый оркестратор, отвечающий за синтез глобального дерева токенов дизайна. Он управляет всем жизненным циклом «основных» (main) токенов — от обнаружения в файловой системе и необработанного чтения до многоэтапной семантической трансформации и иерархического слияния. Абстрагируя сложности модульной загрузки свойств, он предоставляет единую точку входа для получения полностью разрешенных и стандартизированных конфигураций дизайна.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматизированная оркестровка конвейера`}),` — объединяет несколько утилит (`,c.jsx(n.code,{children:`Import`}),`, `,c.jsx(n.code,{children:`Standard`}),`, `,c.jsx(n.code,{children:`Convector`}),`) в единую последовательность загрузки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Дизайн-центричное обнаружение`}),` — использует `,c.jsx(n.code,{children:`PropertiesPath`}),` для автоматического поиска и обработки токенов для всех активных тем дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамическое слияние конфигураций`}),` — поддерживает «горячую» замену или наслоение настроек на глобальное дерево через глубокую рекурсивную синхронизацию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обеспечение структурной целостности`}),` — автоматически применяет структурную обертку и разделители, чтобы гарантировать правильную категоризацию и доступность токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронизация внутреннего состояния`}),` — сохраняет внутренние флаги движка (свойства, начинающиеся с `,c.jsx(n.code,{children:`_`}),`) во время обновления конфигурации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`PropertiesMain(path)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesPath`}),` — экземпляр класса, отвечающего за обнаружение в файловой системе и разрешение путей.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Инициализация необходимого менеджера путей
const pathManager = new PropertiesPath(['packages', 'tokens'])

// 2. Создание оркестратора основных токенов
const main = new PropertiesMain(pathManager)

// 3. Разрешение полного глобального дерева свойств
const globalTokens = main.get()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): PropertyList`}),` — выполняет полный конвейер трансформации и возвращает все разрешенные основные токены.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBySettings(list): PropertyList`}),` — объединяет кастомный кластер настроек с глобальным деревом токенов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`глобальный-конвейер-трансформации`,children:`Глобальный конвейер трансформации`}),`
`,c.jsxs(n.p,{children:[`При вызове `,c.jsx(n.code,{children:`get()`}),` класс `,c.jsx(n.code,{children:`PropertiesMain`}),` выполняет следующую последовательность для каждого обнаруженного дизайна:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Чтение`}),`: Получает необработанные данные из файловой системы с помощью `,c.jsx(n.code,{children:`PropertiesTool`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Семантическая конвертация`}),`: Пропускает данные через `,c.jsx(n.code,{children:`PropertiesConvector`}),` для преобразования сырых значений в токены.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартизация`}),`: Нормализует структуры через `,c.jsx(n.code,{children:`PropertiesStandard`}),` для обеспечения единообразия объектов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разрешение ссылок`}),`: Использует `,c.jsx(n.code,{children:`PropertiesImport`}),` для рекурсивного получения и слияния любых ссылок на внешние файлы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Структурное завершение`}),`: При необходимости разделяет ключи через `,c.jsx(n.code,{children:`PropertiesSeparator`}),` и применяет `,c.jsx(n.code,{children:`PropertiesWrap`}),` для организации токенов в итоговые иерархические контейнеры.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Унифицированный синтез`}),`: Объединяет обработанные данные всех дизайнов в единый `,c.jsx(n.code,{children:`PropertyList`}),`, где ключами являются названия дизайнов верхнего уровня.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};