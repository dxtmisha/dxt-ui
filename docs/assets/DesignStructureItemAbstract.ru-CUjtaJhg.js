import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignStructureItemAbstract - Базовый структурный разрешитель`}),`
`,c.jsx(t.h1,{id:`класс-designstructureitemabstract`,children:`Класс DesignStructureItemAbstract`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`DesignStructureItemAbstract`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignStructureItemAbstract`}),` служит фундаментальным строительным блоком для всех специализированных структурных разрешителей в рамках дизайн-системы. Он управляет низкоуровневой оркестрацией движка `,c.jsx(t.code,{children:`Properties`}),`, гарантируя, что каждый наследующий класс имеет мгновенный доступ к валидированным метаданным компонентов и токенам дизайн-системы.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартизированная инициализация`}),` — автоматически настраивает окружение `,c.jsx(t.code,{children:`Properties`}),` для любого наследуемого разрешителя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Унифицированная генерация ссылок`}),` — централизует логику создания внутренних перекрестных ссылок внутри JSON-метаданных дизайн-системы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Извлечение метаданных`}),` — автоматически извлекает специфический для компонента срез структурных данных во время конструирования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Соблюдение контрактов`}),` — использует абстрактные свойства, чтобы гарантировать реализацию стандартизированного паттерна доступа к данным во всех подклассах.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Являясь абстрактным классом, `,c.jsx(t.code,{children:`DesignStructureItemAbstract`}),` не может быть инстанцирован напрямую. Наследуемые классы должны вызывать `,c.jsx(t.code,{children:`super()`}),` с идентификатором компонента.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: string`}),` — идентификатор компонента, структура которого анализируется (например, `,c.jsx(t.code,{children:`'button'`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Внутреннее состояние:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties`}),`: экземпляр глобального менеджера `,c.jsx(t.code,{children:`Properties`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items`}),`: специфический подмножество структурных данных, разрешенных для данного компонента.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`доступ-к-данным`,children:`Доступ к данным`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): D`}),` — специфичный для реализации метод, который возвращает полностью обработанный объект данных.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`внутренняя-логика-защищенная`,children:`Внутренняя логика (защищенная)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLink(): string`}),` — генерирует отформатированную внутреннюю ссылку (например, `,c.jsx(t.code,{children:`{misha.button}`}),`), используемую для поиска токенов в глобальных метаданных дизайна.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`основа-разрешителя`,children:`Основа разрешителя`}),`
`,c.jsxs(t.p,{children:[`При создании экземпляра подкласса (например, `,c.jsx(t.code,{children:`DesignStructureClasses`}),`), абстрактный родитель координирует следующий жизненный цикл:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Настройка движка`}),`: инициализируется новый экземпляр `,c.jsx(t.code,{children:`Properties`}),` для обеспечения доступа к глобальному состоянию дизайн-системы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Привязка идентификатора`}),`: метод `,c.jsx(t.code,{children:`getLink()`}),` генерирует специализированный строковый идентификатор, который связывает имя компонента с текущей темой дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Локализация данных`}),`: используя сгенерированную ссылку, класс опрашивает глобальное хранилище свойств, чтобы изолировать только релевантные метаданные для текущего компонента, сохраняя их в свойстве `,c.jsx(t.code,{children:`items`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расширение в подклассах`}),`: подкласс затем может получить доступ к `,c.jsx(t.code,{children:`this.items`}),` для выполнения своей специфической логики (например, построения деревьев классов или форматирования стилей), не беспокоясь о механизмах разрешения файлов или кэшировании.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`роль-в-архитектуре`,children:`Роль в архитектуре`}),`
`,c.jsx(t.p,{children:`Этот абстрактный класс гарантирует, что уровни «Read» и «Resolver» библиотеки сценариев следуют единому шаблону. Абстрагируя логику загрузки свойств, он позволяет разработчикам создавать новые типы структурных анализаторов, сосредоточившись исключительно на логике трансформации, а не на механике получения данных.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};