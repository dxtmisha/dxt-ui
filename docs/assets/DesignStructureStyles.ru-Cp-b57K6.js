import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/DesignStructureStyles - Компилятор стилей компонента`}),`
`,c.jsx(n.h1,{id:`класс-designstructurestyles`,children:`Класс DesignStructureStyles`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignStructureStyles`}),` отвечает за преобразование структурных дизайн-токенов компонента в стандартизированный массив строк свойств CSS. Используя движок `,c.jsx(n.code,{children:`StylesProperties`}),`, он гарантирует, что каждый компонент наследует свою базовую визуальную идентичность напрямую из центральной конфигурации темы дизайн-системы.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Трансформация токенов в CSS`}),` — автоматически сопоставляет абстрактные токены дизайна с конкретными свойствами CSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция селекторов (BEM)`}),` — оборачивает сгенерированные стили в селектор уровня компонента (`,c.jsx(n.code,{children:`& { ... }`}),`) для обеспечения изоляции стилей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Иерархическое наследование`}),` — использует родительские структурные метаданные для точного разрешения вложенных переменных свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартизированное форматирование`}),` — применяет согласованные отступы и переносы строк, гарантируя читаемость сгенерированных файлов стилей.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Для инициализации компилятора стилей укажите идентификатор компонента, стили которого необходимо сгенерировать. Класс автоматически загрузит релевантные структурные метаданные.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component: string`}),` — идентификатор компонента (например, `,c.jsx(n.code,{children:`'button'`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignStructureStyles } from '@dxtmisha/scripts'

const compiler = new DesignStructureStyles('button')
const stylesArray = compiler.get()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): string[]`}),` — запускает процесс трансформации и возвращает массив строк свойств CSS.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`рабочий-процесс-компиляции-стилей`,children:`Рабочий процесс компиляции стилей`}),`
`,c.jsx(n.p,{children:`При инициализации компилятор следует структурированному конвейеру:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Загрузка метаданных`}),`: использует логику родительского `,c.jsx(n.code,{children:`DesignStructureItemAbstract`}),` для получения специфического `,c.jsx(n.code,{children:`PropertyItemsItem`}),`, связанного с компонентом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Контекстный селектор`}),`: движок оборачивает все выходные свойства в самоссылающийся CSS-селектор (`,c.jsx(n.code,{children:`& { ... }`}),`) для поддержания совместимости с CSS-in-JS и препроцессорами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разрешение свойств`}),`: создается экземпляр `,c.jsx(n.code,{children:`StylesProperties`}),`, которому передаются собранные метаданные. Этот суб-движок обходит каждый токен, разрешая переменные темы, юниты и фолбэки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Буферизация вывода`}),`: финальный список свойств объединяется в плоский массив строк, готовый к внедрению в CSS-файл или тег стиля.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`интеграция-с-движком-тем`,children:`Интеграция с движком тем`}),`
`,c.jsx(n.p,{children:`Этот класс выступает в качестве моста между необработанными данными дизайна и финальным визуальным представлением. Централизуя логику компиляции стилей, система гарантирует, что изменения в основной архитектуре темы (такие как соглашения об именовании переменных или логика единиц измерения) автоматически распространяются на все компоненты во время следующего цикла сборки.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};