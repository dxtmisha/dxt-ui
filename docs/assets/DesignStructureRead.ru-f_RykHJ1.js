import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignStructureRead - Разрешитель зависимостей свойств`}),`
`,c.jsx(t.h1,{id:`класс-designstructureread`,children:`Класс DesignStructureRead`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`DesignStructureRead`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignStructureRead`}),` является основным парсером для разрешения зависимостей и состояний между свойствами компонентов. Он преобразует сырые токены дизайн-системы в структурированный список свойств, определяя, какие элементы должны быть представлены как публичные пропсы, а какие представляют собой внутренние интерактивные состояния или зависимости связанных CSS-классов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обнаружение состояний`}),` — идентифицирует токены свойств, определенные как интерактивные состояния (например, `,c.jsx(t.code,{children:`:hover`}),`, `,c.jsx(t.code,{children:`:active`}),`), и выстраивает цепочки их зависимостей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разрешение связанных классов`}),` — обнаруживает и разрешает ссылки на внешние классы компонентов для сохранения иерархии BEM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Компиляция значений`}),` — агрегирует все возможные значения для свойства, включая те, что получены из вложенных структур состояний, для генерации точных объединений TypeScript.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Валидация пропсов`}),` — фильтрует и проверяет, какие токены свойств имеют право на экспорт в качестве публичных свойств компонента на основе системных правил.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синтез независимых значений`}),` — автоматически внедряет булевы флаги для свойств, у которых отсутствуют явные токены значений, но требуется отслеживание состояния.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Для инициализации читателя свойств укажите базовое имя компонента. Класс автоматически разрешит метаданные компонента через свою родительскую абстракцию и запустит многоэтапный конвейер парсинга.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: string`}),` — идентификатор компонента для анализа (например, `,c.jsx(t.code,{children:`'input'`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const reader = new DesignStructureRead('button')
const structureList = reader.get()
const states = reader.getStates()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`информация`,children:`Информация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): DesignStructureList`}),` — возвращает полностью разрешенный линейный список свойств компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStates(): DesignStructureStateList`}),` — возвращает иерархический список состояний и связанных с ними зависимостей свойств.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`конвейер-парсинга`,children:`Конвейер парсинга`}),`
`,c.jsxs(t.p,{children:[`При создании экземпляра `,c.jsx(t.code,{children:`DesignStructureRead`}),` выполняет серию трансформаций для построения финальной модели данных:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Маппинг состояний (`,c.jsx(t.code,{children:`makeState`}),`)`]}),`: рекурсивно обходит дерево свойств для изоляции токенов, помеченных как `,c.jsx(t.code,{children:`state`}),` или `,c.jsx(t.code,{children:`linkClass`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Инициализация основной структуры (`,c.jsx(t.code,{children:`makeMain`}),`)`]}),`: создает базовую запись для каждого идентифицированного пропса, нормализуя имена и метаданные.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Извлечение базовых значений (`,c.jsx(t.code,{children:`makeValue`}),`)`]}),`: разрешает прямые непосредственные значения, назначенные каждому свойству.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Расширение значений (`,c.jsx(t.code,{children:`makeValueAll`}),`)`]}),`: агрегирует значения из всех возможных интерактивных состояний, чтобы API свойств охватывало все логические случаи.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Дедупликация (`,c.jsx(t.code,{children:`makeValueUnique`}),`)`]}),`: нормализует списки значений, удаляя дубликаты и обеспечивая наличие булевых фолбэков там, где это необходимо.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`обработка-связанных-классов`,children:`Обработка связанных классов`}),`
`,c.jsxs(t.p,{children:[`Специальная логика применяется, когда свойство ссылается на класс другого компонента (`,c.jsx(t.code,{children:`linkClass`}),`). Разрешитель:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Идентифицирует ссылку`}),`: находит конкретную ссылку на переменную в глобальных метаданных дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Трансформация имени`}),`: преобразует ссылку в стандартизированное имя класса BEM (например, `,c.jsx(t.code,{children:`theme-button--primary`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивное разрешение`}),`: запускает цикл подпарсинга для связанного компонента, чтобы гарантировать учет его свойств и состояний в дереве зависимостей основного компонента.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};