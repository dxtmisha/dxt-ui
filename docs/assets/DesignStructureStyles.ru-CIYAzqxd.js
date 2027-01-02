import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignStructureStyles - Компилятор стилей компонента`}),`
`,c.jsx(t.h1,{id:`класс-designstructurestyles`,children:`Класс DesignStructureStyles`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`DesignStructureStyles`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignStructureStyles`}),` отвечает за преобразование структурных дизайн-токенов компонента в стандартизированный массив строк свойств CSS. Используя движок `,c.jsx(t.code,{children:`StylesProperties`}),`, он гарантирует, что каждый компонент наследует свою базовую визуальную идентичность напрямую из центральной конфигурации темы дизайн-системы.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Трансформация токенов в CSS`}),` — автоматически сопоставляет абстрактные токены дизайна с конкретными свойствами CSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоляция селекторов (BEM)`}),` — оборачивает сгенерированные стили в селектор уровня компонента (`,c.jsx(t.code,{children:`& { ... }`}),`) для обеспечения изоляции стилей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Иерархическое наследование`}),` — использует родительские структурные метаданные для точного разрешения вложенных переменных свойств.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартизированное форматирование`}),` — применяет согласованные отступы и переносы строк, гарантируя читаемость сгенерированных файлов стилей.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Для инициализации компилятора стилей укажите идентификатор компонента, стили которого необходимо сгенерировать. Класс автоматически загрузит релевантные структурные метаданные.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: string`}),` — идентификатор компонента (например, `,c.jsx(t.code,{children:`'button'`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const compiler = new DesignStructureStyles('button')
const stylesArray = compiler.get()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): string[]`}),` — запускает процесс трансформации и возвращает массив строк свойств CSS.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`рабочий-процесс-компиляции-стилей`,children:`Рабочий процесс компиляции стилей`}),`
`,c.jsx(t.p,{children:`При инициализации компилятор следует структурированному конвейеру:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Загрузка метаданных`}),`: использует логику родительского `,c.jsx(t.code,{children:`DesignStructureItemAbstract`}),` для получения специфического `,c.jsx(t.code,{children:`PropertyItemsItem`}),`, связанного с компонентом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Контекстный селектор`}),`: движок оборачивает все выходные свойства в самоссылающийся CSS-селектор (`,c.jsx(t.code,{children:`& { ... }`}),`) для поддержания совместимости с CSS-in-JS и препроцессорами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разрешение свойств`}),`: создается экземпляр `,c.jsx(t.code,{children:`StylesProperties`}),`, которому передаются собранные метаданные. Этот суб-движок обходит каждый токен, разрешая переменные темы, юниты и фолбэки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Буферизация вывода`}),`: финальный список свойств объединяется в плоский массив строк, готовый к внедрению в CSS-файл или тег стиля.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`интеграция-с-движком-тем`,children:`Интеграция с движком тем`}),`
`,c.jsx(t.p,{children:`Этот класс выступает в качестве моста между необработанными данными дизайна и финальным визуальным представлением. Централизуя логику компиляции стилей, система гарантирует, что изменения в основной архитектуре темы (такие как соглашения об именовании переменных или логика единиц измерения) автоматически распространяются на все компоненты во время следующего цикла сборки.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};