import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/Properties - Оркестратор токенов дизайна`}),`
`,c.jsx(t.h1,{id:`класс-properties`,children:`Класс Properties`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`Properties`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`Properties`}),` — это основное ядро инфраструктуры токенов дизайн-системы. Он выступает в роли центрального оркестратора, координирующего загрузку, структурное слияние и рекурсивное преобразование необработанных определений свойств в конечное, разрешенное состояние. Абстрагируя сложность десятков специализированных правил трансформации, он предоставляет стабильный «источник истины» для всех компонентов и инструментов сборки.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Многоэтапный конвейер обработки`}),` — выполняет специализированные трансформаторы для замены, клонирования, связывания и перемещения токенов дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Структурное слияние`}),` — интеллектуально разрешает и объединяет настройки, глобальные значения по умолчанию и переопределения для конкретных компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инкрементальное управление кэшем`}),` — использует `,c.jsx(t.code,{children:`PropertiesCache`}),` для сохранения результатов обработки, что значительно повышает производительность сборки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синтез SCSS`}),` — компилирует разрешенные токены в структурированный формат SCSS для прямого использования в слоях стилизации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Оптимизированные для ИИ метаданные`}),` — подготавливает структуры свойств, которые легко потребляются движками документации и генераторами на базе ИИ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Инициализируйте оркестратор, чтобы немедленно запустить обработку токенов, определенных в конфигурации проекта.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const engine = new Properties()
const tokens = engine.get() // Возвращает полностью обработанный PropertiesItems
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`доступ-к-данным`,children:`Доступ к данным`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): PropertiesItems`}),` — Возвращает основной контейнер всех обработанных токенов дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getScss(): string`}),` — Возвращает скомпилированное представление текущего набора токенов в формате SCSS.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`конвейер-обработки-токенов`,children:`Конвейер обработки токенов`}),`
`,c.jsxs(t.p,{children:[`При создании экземпляра `,c.jsx(t.code,{children:`Properties`}),` координирует комплексный многоуровневый поток трансформаций:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Получение источников`}),`: читает и объединяет необработанные данные из `,c.jsx(t.code,{children:`PropertiesSettings`}),`, `,c.jsx(t.code,{children:`PropertiesMain`}),` и внешних JSON-файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Базовая нормализация`}),`: запускает фундаментальные преобразования:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Замена (Replacement)`}),`: разрешает паттерны алиасов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разрешение палитры`}),`: внедряет значения цветовых палитр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Клонирование и синтез подсвойств`}),`: обрабатывает сложные репликации свойств.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Продвинутая трансформация`}),`: выполняет высокоуровневую логику для:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разрешения компонентов`}),`: сопоставляет свойства со структурами конкретных компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Маппинга состояний и классов`}),`: генерирует метаданные для состояний UI (hover, active) и BEM-классов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синтеза медиа и анимаций`}),`: разрешает адаптивные контрольные точки и токены движения.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Оптимизация и очистка`}),`: сортирует свойства, обрабатывает дубликаты и удаляет пустые узлы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение`}),`: финальный результат сохраняется в `,c.jsx(t.code,{children:`PropertiesCache`}),` с использованием уникального хеша на основе текущей конфигурации дизайна.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};