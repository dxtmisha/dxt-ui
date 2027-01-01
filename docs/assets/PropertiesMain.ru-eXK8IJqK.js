import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesMain - Оркестратор глобальных токенов`}),`
`,c.jsx(t.h1,{id:`класс-propertiesmain`,children:`Класс PropertiesMain`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesMain`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesMain`}),` — это высокоуровневый оркестратор, отвечающий за синтез глобального дерева токенов дизайна. Он управляет всем жизненным циклом «основных» (main) токенов — от обнаружения в файловой системе и необработанного чтения до многоэтапной семантической трансформации и иерархического слияния. Абстрагируя сложности модульной загрузки свойств, он предоставляет единую точку входа для получения полностью разрешенных и стандартизированных конфигураций дизайна.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматизированная оркестровка конвейера`}),` — объединяет несколько утилит (`,c.jsx(t.code,{children:`Import`}),`, `,c.jsx(t.code,{children:`Standard`}),`, `,c.jsx(t.code,{children:`Convector`}),`) в единую последовательность загрузки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Дизайн-центричное обнаружение`}),` — использует `,c.jsx(t.code,{children:`PropertiesPath`}),` для автоматического поиска и обработки токенов для всех активных тем дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамическое слияние конфигураций`}),` — поддерживает «горячую» замену или наслоение настроек на глобальное дерево через глубокую рекурсивную синхронизацию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обеспечение структурной целостности`}),` — автоматически применяет структурную обертку и разделители, чтобы гарантировать правильную категоризацию и доступность токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронизация внутреннего состояния`}),` — сохраняет внутренние флаги движка (свойства, начинающиеся с `,c.jsx(t.code,{children:`_`}),`) во время обновления конфигурации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`PropertiesMain(path)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: PropertiesPath`}),` — экземпляр класса, отвечающего за обнаружение в файловой системе и разрешение путей.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Инициализация необходимого менеджера путей
const pathManager = new PropertiesPath(['packages', 'tokens'])

// 2. Создание оркестратора основных токенов
const main = new PropertiesMain(pathManager)

// 3. Разрешение полного глобального дерева свойств
const globalTokens = main.get()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): PropertyList`}),` — выполняет полный конвейер трансформации и возвращает все разрешенные основные токены.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBySettings(list): PropertyList`}),` — объединяет кастомный кластер настроек с глобальным деревом токенов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`глобальный-конвейер-трансформации`,children:`Глобальный конвейер трансформации`}),`
`,c.jsxs(t.p,{children:[`При вызове `,c.jsx(t.code,{children:`get()`}),` класс `,c.jsx(t.code,{children:`PropertiesMain`}),` выполняет следующую последовательность для каждого обнаруженного дизайна:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Чтение`}),`: Получает необработанные данные из файловой системы с помощью `,c.jsx(t.code,{children:`PropertiesTool`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Семантическая конвертация`}),`: Пропускает данные через `,c.jsx(t.code,{children:`PropertiesConvector`}),` для преобразования сырых значений в токены.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартизация`}),`: Нормализует структуры через `,c.jsx(t.code,{children:`PropertiesStandard`}),` для обеспечения единообразия объектов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разрешение ссылок`}),`: Использует `,c.jsx(t.code,{children:`PropertiesImport`}),` для рекурсивного получения и слияния любых ссылок на внешние файлы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Структурное завершение`}),`: При необходимости разделяет ключи через `,c.jsx(t.code,{children:`PropertiesSeparator`}),` и применяет `,c.jsx(t.code,{children:`PropertiesWrap`}),` для организации токенов в итоговые иерархические контейнеры.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Унифицированный синтез`}),`: Объединяет обработанные данные всех дизайнов в единый `,c.jsx(t.code,{children:`PropertyList`}),`, где ключами являются названия дизайнов верхнего уровня.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};