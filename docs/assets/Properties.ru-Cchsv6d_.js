import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/Properties - Оркестратор токенов дизайна`}),`
`,c.jsx(n.h1,{id:`класс-properties`,children:`Класс Properties`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`Properties`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`Properties`}),` — это основное ядро инфраструктуры токенов дизайн-системы. Он выступает в роли центрального оркестратора, координирующего загрузку, структурное слияние и рекурсивное преобразование необработанных определений свойств в конечное, разрешенное состояние. Абстрагируя сложность десятков специализированных правил трансформации, он предоставляет стабильный «источник истины» для всех компонентов и инструментов сборки.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Многоэтапный конвейер обработки`}),` — выполняет специализированные трансформаторы для замены, клонирования, связывания и перемещения токенов дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Структурное слияние`}),` — интеллектуально разрешает и объединяет настройки, глобальные значения по умолчанию и переопределения для конкретных компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инкрементальное управление кэшем`}),` — использует `,c.jsx(n.code,{children:`PropertiesCache`}),` для сохранения результатов обработки, что значительно повышает производительность сборки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синтез SCSS`}),` — компилирует разрешенные токены в структурированный формат SCSS для прямого использования в слоях стилизации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Оптимизированные для ИИ метаданные`}),` — подготавливает структуры свойств, которые легко потребляются движками документации и генераторами на базе ИИ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Инициализируйте оркестратор, чтобы немедленно запустить обработку токенов, определенных в конфигурации проекта.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const engine = new Properties()
const tokens = engine.get() // Возвращает полностью обработанный PropertiesItems
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`доступ-к-данным`,children:`Доступ к данным`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): PropertiesItems`}),` — Возвращает основной контейнер всех обработанных токенов дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getScss(): string`}),` — Возвращает скомпилированное представление текущего набора токенов в формате SCSS.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`конвейер-обработки-токенов`,children:`Конвейер обработки токенов`}),`
`,c.jsxs(n.p,{children:[`При создании экземпляра `,c.jsx(n.code,{children:`Properties`}),` координирует комплексный многоуровневый поток трансформаций:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Получение источников`}),`: читает и объединяет необработанные данные из `,c.jsx(n.code,{children:`PropertiesSettings`}),`, `,c.jsx(n.code,{children:`PropertiesMain`}),` и внешних JSON-файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Базовая нормализация`}),`: запускает фундаментальные преобразования:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Замена (Replacement)`}),`: разрешает паттерны алиасов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разрешение палитры`}),`: внедряет значения цветовых палитр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Клонирование и синтез подсвойств`}),`: обрабатывает сложные репликации свойств.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Продвинутая трансформация`}),`: выполняет высокоуровневую логику для:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разрешения компонентов`}),`: сопоставляет свойства со структурами конкретных компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Маппинга состояний и классов`}),`: генерирует метаданные для состояний UI (hover, active) и BEM-классов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синтеза медиа и анимаций`}),`: разрешает адаптивные контрольные точки и токены движения.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Оптимизация и очистка`}),`: сортирует свойства, обрабатывает дубликаты и удаляет пустые узлы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение`}),`: финальный результат сохраняется в `,c.jsx(n.code,{children:`PropertiesCache`}),` с использованием уникального хеша на основе текущей конфигурации дизайна.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};