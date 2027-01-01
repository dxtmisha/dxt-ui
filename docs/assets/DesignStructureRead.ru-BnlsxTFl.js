import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignStructureRead - Разрешитель зависимостей свойств`}),`
`,c.jsx(n.h1,{id:`класс-designstructureread`,children:`Класс DesignStructureRead`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`DesignStructureRead`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignStructureRead`}),` является основным парсером для разрешения зависимостей и состояний между свойствами компонентов. Он преобразует сырые токены дизайн-системы в структурированный список свойств, определяя, какие элементы должны быть представлены как публичные пропсы, а какие представляют собой внутренние интерактивные состояния или зависимости связанных CSS-классов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обнаружение состояний`}),` — идентифицирует токены свойств, определенные как интерактивные состояния (например, `,c.jsx(n.code,{children:`:hover`}),`, `,c.jsx(n.code,{children:`:active`}),`), и выстраивает цепочки их зависимостей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разрешение связанных классов`}),` — обнаруживает и разрешает ссылки на внешние классы компонентов для сохранения иерархии BEM.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Компиляция значений`}),` — агрегирует все возможные значения для свойства, включая те, что получены из вложенных структур состояний, для генерации точных объединений TypeScript.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Валидация пропсов`}),` — фильтрует и проверяет, какие токены свойств имеют право на экспорт в качестве публичных свойств компонента на основе системных правил.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синтез независимых значений`}),` — автоматически внедряет булевы флаги для свойств, у которых отсутствуют явные токены значений, но требуется отслеживание состояния.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Для инициализации читателя свойств укажите базовое имя компонента. Класс автоматически разрешит метаданные компонента через свою родительскую абстракцию и запустит многоэтапный конвейер парсинга.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component: string`}),` — идентификатор компонента для анализа (например, `,c.jsx(n.code,{children:`'input'`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const reader = new DesignStructureRead('button')
const structureList = reader.get()
const states = reader.getStates()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`информация`,children:`Информация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): DesignStructureList`}),` — возвращает полностью разрешенный линейный список свойств компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStates(): DesignStructureStateList`}),` — возвращает иерархический список состояний и связанных с ними зависимостей свойств.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`конвейер-парсинга`,children:`Конвейер парсинга`}),`
`,c.jsxs(n.p,{children:[`При создании экземпляра `,c.jsx(n.code,{children:`DesignStructureRead`}),` выполняет серию трансформаций для построения финальной модели данных:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Маппинг состояний (`,c.jsx(n.code,{children:`makeState`}),`)`]}),`: рекурсивно обходит дерево свойств для изоляции токенов, помеченных как `,c.jsx(n.code,{children:`state`}),` или `,c.jsx(n.code,{children:`linkClass`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Инициализация основной структуры (`,c.jsx(n.code,{children:`makeMain`}),`)`]}),`: создает базовую запись для каждого идентифицированного пропса, нормализуя имена и метаданные.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Извлечение базовых значений (`,c.jsx(n.code,{children:`makeValue`}),`)`]}),`: разрешает прямые непосредственные значения, назначенные каждому свойству.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Расширение значений (`,c.jsx(n.code,{children:`makeValueAll`}),`)`]}),`: агрегирует значения из всех возможных интерактивных состояний, чтобы API свойств охватывало все логические случаи.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Дедупликация (`,c.jsx(n.code,{children:`makeValueUnique`}),`)`]}),`: нормализует списки значений, удаляя дубликаты и обеспечивая наличие булевых фолбэков там, где это необходимо.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`обработка-связанных-классов`,children:`Обработка связанных классов`}),`
`,c.jsxs(n.p,{children:[`Специальная логика применяется, когда свойство ссылается на класс другого компонента (`,c.jsx(n.code,{children:`linkClass`}),`). Разрешитель:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Идентифицирует ссылку`}),`: находит конкретную ссылку на переменную в глобальных метаданных дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Трансформация имени`}),`: преобразует ссылку в стандартизированное имя класса BEM (например, `,c.jsx(n.code,{children:`theme-button--primary`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивное разрешение`}),`: запускает цикл подпарсинга для связанного компонента, чтобы гарантировать учет его свойств и состояний в дереве зависимостей основного компонента.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};