import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/styles/dir - Направление текста LTR и RTL`}),`
`,c.jsx(n.h1,{id:`система-направления-текста`,children:`Система направления текста`}),`
`,c.jsxs(n.p,{children:[`Библиотека `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` предоставляет мощный механизм для поддержки двунаправленного текста и раскладок (LTR и RTL) с использованием динамических CSS Custom Properties (CSS-переменных). Вместо дублирования CSS-кода или жесткого прописывания статических свойств, эта система автоматически управляет выравниванием, отступами, позиционированием и трансформациями прямо в браузере.`]}),`
`,c.jsx(n.p,{children:`Классический подход к зеркалированию раскладок требует написания отдельных переопределяющих стилей вручную (например, переопределение margin-left и margin-right). Данная утилита решает эту проблему путем привязки физических направлений к CSS-переменным, которые автоматически обновляются при изменении направления.`}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsx(n.p,{children:`Система направления текста построена на динамическом обмене значений переменных:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глобальная инициализация`}),`: По умолчанию (в режиме LTR) библиотека задает переменные на уровне `,c.jsx(n.code,{children:`html`}),` (например, `,c.jsx(n.code,{children:`--d-dir: 1`}),` для смещений, выравнивания вроде `,c.jsx(n.code,{children:`--d-dir-start: flex-start`}),` и флаги стороны `,c.jsx(n.code,{children:`--d-dir-left: 1`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое переключение`}),`: Для каждого дочернего элемента физические отступы привязываются к динамическим переменным (например, `,c.jsx(n.code,{children:`--d-dir-margin-left`}),` считывает `,c.jsx(n.code,{children:`var(--sys-margin-left)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обмен при RTL`}),`: При активации RTL (через `,c.jsx(n.code,{children:`html[dir="rtl"]`}),` или `,c.jsx(n.code,{children:`.dir-rtl`}),`) система меняет значения флагов (`,c.jsx(n.code,{children:`--d-dir`}),` становится `,c.jsx(n.code,{children:`-1`}),`, `,c.jsx(n.code,{children:`--d-dir-start`}),` переключается на `,c.jsx(n.code,{children:`flex-end`}),`) и меняет местами переменные свойств на дочерних элементах (например, `,c.jsx(n.code,{children:`--d-dir-margin-left`}),` считывает `,c.jsx(n.code,{children:`var(--sys-margin-right)`}),`).`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`инициализация-системы-initdir`,children:[`Инициализация системы (`,c.jsx(n.code,{children:`initDir`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Для запуска системы направлений необходимо вызвать миксин `,c.jsx(n.code,{children:`initDir`}),` на глобальном уровне (обычно в файле инициализации глобальных стилей):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

@include styles.initDir;
`})}),`
`,c.jsxs(n.p,{children:[`Этот миксин задает переменные LTR для элемента `,c.jsx(n.code,{children:`html`}),` по умолчанию, настраивает активные свойства направлений для всех дочерних элементов (`,c.jsx(n.code,{children:`*`}),`, `,c.jsx(n.code,{children:`*::before`}),`, `,c.jsx(n.code,{children:`*::after`}),`), а также добавляет триггеры, которые автоматически применяют миксин `,c.jsx(n.code,{children:`dirToRtl`}),` при добавлении к документу атрибута `,c.jsx(n.code,{children:`[dir="rtl"]`}),` или класса `,c.jsx(n.code,{children:`.dir-rtl`}),`.`]}),`
`,c.jsx(n.h2,{id:`функции`,children:`Функции`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDir(): String`}),` — Возвращает множитель направления (`,c.jsx(n.code,{children:`1`}),` для LTR, `,c.jsx(n.code,{children:`-1`}),` для RTL).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDirLeft(): String`}),` — Возвращает `,c.jsx(n.code,{children:`1`}),` для LTR, `,c.jsx(n.code,{children:`0`}),` для RTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDirRight(): String`}),` — Возвращает `,c.jsx(n.code,{children:`0`}),` для LTR, `,c.jsx(n.code,{children:`1`}),` для RTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirLeft(): String`}),` — Возвращает `,c.jsx(n.code,{children:`left`}),` для LTR, `,c.jsx(n.code,{children:`right`}),` для RTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirRight(): String`}),` — Возвращает `,c.jsx(n.code,{children:`right`}),` для LTR, `,c.jsx(n.code,{children:`left`}),` для RTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirLeftAuto(): String`}),` — Возвращает `,c.jsx(n.code,{children:`auto`}),` для LTR, `,c.jsx(n.code,{children:`unset`}),` для RTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirRightAuto(): String`}),` — Возвращает `,c.jsx(n.code,{children:`unset`}),` для LTR, `,c.jsx(n.code,{children:`auto`}),` для RTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirFlexLeft(): String`}),` — Возвращает `,c.jsx(n.code,{children:`flex-start`}),` для LTR, `,c.jsx(n.code,{children:`flex-end`}),` для RTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirFlexRight(): String`}),` — Возвращает `,c.jsx(n.code,{children:`flex-end`}),` для LTR, `,c.jsx(n.code,{children:`flex-start`}),` для RTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirToLeft($left, $right): String`}),` — Возвращает значение перехода из левого положения в правое.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirToRight($left, $right): String`}),` — Возвращает значение перехода из правого положения в левое.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirOrder($value): String`}),` — Вычисляет значение order на основе направления.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`миксины`,children:`Миксины`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initDir()`}),` — Инициализирует систему направлений для поддержки LTR и RTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirToRtl()`}),` — Применяет стили и переменные для RTL направления.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};