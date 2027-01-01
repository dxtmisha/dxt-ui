import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignStructureItemAbstract - Базовый структурный разрешитель`}),`
`,c.jsx(n.h1,{id:`класс-designstructureitemabstract`,children:`Класс DesignStructureItemAbstract`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`DesignStructureItemAbstract`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignStructureItemAbstract`}),` служит фундаментальным строительным блоком для всех специализированных структурных разрешителей в рамках дизайн-системы. Он управляет низкоуровневой оркестрацией движка `,c.jsx(n.code,{children:`Properties`}),`, гарантируя, что каждый наследующий класс имеет мгновенный доступ к валидированным метаданным компонентов и токенам дизайн-системы.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартизированная инициализация`}),` — автоматически настраивает окружение `,c.jsx(n.code,{children:`Properties`}),` для любого наследуемого разрешителя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Унифицированная генерация ссылок`}),` — централизует логику создания внутренних перекрестных ссылок внутри JSON-метаданных дизайн-системы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Извлечение метаданных`}),` — автоматически извлекает специфический для компонента срез структурных данных во время конструирования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Соблюдение контрактов`}),` — использует абстрактные свойства, чтобы гарантировать реализацию стандартизированного паттерна доступа к данным во всех подклассах.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Являясь абстрактным классом, `,c.jsx(n.code,{children:`DesignStructureItemAbstract`}),` не может быть инстанцирован напрямую. Наследуемые классы должны вызывать `,c.jsx(n.code,{children:`super()`}),` с идентификатором компонента.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component: string`}),` — идентификатор компонента, структура которого анализируется (например, `,c.jsx(n.code,{children:`'button'`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Внутреннее состояние:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties`}),`: экземпляр глобального менеджера `,c.jsx(n.code,{children:`Properties`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items`}),`: специфический подмножество структурных данных, разрешенных для данного компонента.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`доступ-к-данным`,children:`Доступ к данным`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): D`}),` — специфичный для реализации метод, который возвращает полностью обработанный объект данных.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`внутренняя-логика-защищенная`,children:`Внутренняя логика (защищенная)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLink(): string`}),` — генерирует отформатированную внутреннюю ссылку (например, `,c.jsx(n.code,{children:`{misha.button}`}),`), используемую для поиска токенов в глобальных метаданных дизайна.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`основа-разрешителя`,children:`Основа разрешителя`}),`
`,c.jsxs(n.p,{children:[`При создании экземпляра подкласса (например, `,c.jsx(n.code,{children:`DesignStructureClasses`}),`), абстрактный родитель координирует следующий жизненный цикл:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Настройка движка`}),`: инициализируется новый экземпляр `,c.jsx(n.code,{children:`Properties`}),` для обеспечения доступа к глобальному состоянию дизайн-системы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Привязка идентификатора`}),`: метод `,c.jsx(n.code,{children:`getLink()`}),` генерирует специализированный строковый идентификатор, который связывает имя компонента с текущей темой дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Локализация данных`}),`: используя сгенерированную ссылку, класс опрашивает глобальное хранилище свойств, чтобы изолировать только релевантные метаданные для текущего компонента, сохраняя их в свойстве `,c.jsx(n.code,{children:`items`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расширение в подклассах`}),`: подкласс затем может получить доступ к `,c.jsx(n.code,{children:`this.items`}),` для выполнения своей специфической логики (например, построения деревьев классов или форматирования стилей), не беспокоясь о механизмах разрешения файлов или кэшировании.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`роль-в-архитектуре`,children:`Роль в архитектуре`}),`
`,c.jsx(n.p,{children:`Этот абстрактный класс гарантирует, что уровни «Read» и «Resolver» библиотеки сценариев следуют единому шаблону. Абстрагируя логику загрузки свойств, он позволяет разработчикам создавать новые типы структурных анализаторов, сосредоточившись исключительно на логике трансформации, а не на механике получения данных.`})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};