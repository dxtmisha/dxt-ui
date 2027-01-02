import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/dir - Направление текста LTR и RTL`}),`
`,c.jsx(t.h1,{id:`система-направления-текста`,children:`Система направления текста`}),`
`,c.jsxs(t.p,{children:[`Библиотека `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` предоставляет мощный механизм для поддержки двунаправленного текста и раскладок (LTR и RTL) с использованием динамических CSS Custom Properties (CSS-переменных). Вместо дублирования CSS-кода или жесткого прописывания статических свойств, эта система автоматически управляет выравниванием, отступами, позиционированием и трансформациями прямо в браузере.`]}),`
`,c.jsx(t.p,{children:`Классический подход к зеркалированию раскладок требует написания отдельных переопределяющих стилей вручную (например, переопределение margin-left и margin-right). Данная утилита решает эту проблему путем привязки физических направлений к CSS-переменным, которые автоматически обновляются при изменении направления.`}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsx(t.p,{children:`Система направления текста построена на динамическом обмене значений переменных:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глобальная инициализация`}),`: По умолчанию (в режиме LTR) библиотека задает переменные на уровне `,c.jsx(t.code,{children:`html`}),` (например, `,c.jsx(t.code,{children:`--d-dir: 1`}),` для смещений, выравнивания вроде `,c.jsx(t.code,{children:`--d-dir-start: flex-start`}),` и флаги стороны `,c.jsx(t.code,{children:`--d-dir-left: 1`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое переключение`}),`: Для каждого дочернего элемента физические отступы привязываются к динамическим переменным (например, `,c.jsx(t.code,{children:`--d-dir-margin-left`}),` считывает `,c.jsx(t.code,{children:`var(--sys-margin-left)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обмен при RTL`}),`: При активации RTL (через `,c.jsx(t.code,{children:`html[dir="rtl"]`}),` или `,c.jsx(t.code,{children:`.dir-rtl`}),`) система меняет значения флагов (`,c.jsx(t.code,{children:`--d-dir`}),` становится `,c.jsx(t.code,{children:`-1`}),`, `,c.jsx(t.code,{children:`--d-dir-start`}),` переключается на `,c.jsx(t.code,{children:`flex-end`}),`) и меняет местами переменные свойств на дочерних элементах (например, `,c.jsx(t.code,{children:`--d-dir-margin-left`}),` считывает `,c.jsx(t.code,{children:`var(--sys-margin-right)`}),`).`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`инициализация-системы-initdir`,children:[`Инициализация системы (`,c.jsx(t.code,{children:`initDir`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Для запуска системы направлений необходимо вызвать миксин `,c.jsx(t.code,{children:`initDir`}),` на глобальном уровне (обычно в файле инициализации глобальных стилей):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

@include styles.initDir;
`})}),`
`,c.jsxs(t.p,{children:[`Этот миксин задает переменные LTR для элемента `,c.jsx(t.code,{children:`html`}),` по умолчанию, настраивает активные свойства направлений для всех дочерних элементов (`,c.jsx(t.code,{children:`*`}),`, `,c.jsx(t.code,{children:`*::before`}),`, `,c.jsx(t.code,{children:`*::after`}),`), а также добавляет триггеры, которые автоматически применяют миксин `,c.jsx(t.code,{children:`dirToRtl`}),` при добавлении к документу атрибута `,c.jsx(t.code,{children:`[dir="rtl"]`}),` или класса `,c.jsx(t.code,{children:`.dir-rtl`}),`.`]}),`
`,c.jsx(t.h2,{id:`функции`,children:`Функции`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDir(): String`}),` — Возвращает множитель направления (`,c.jsx(t.code,{children:`1`}),` для LTR, `,c.jsx(t.code,{children:`-1`}),` для RTL).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDirLeft(): String`}),` — Возвращает `,c.jsx(t.code,{children:`1`}),` для LTR, `,c.jsx(t.code,{children:`0`}),` для RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDirRight(): String`}),` — Возвращает `,c.jsx(t.code,{children:`0`}),` для LTR, `,c.jsx(t.code,{children:`1`}),` для RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirLeft(): String`}),` — Возвращает `,c.jsx(t.code,{children:`left`}),` для LTR, `,c.jsx(t.code,{children:`right`}),` для RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirRight(): String`}),` — Возвращает `,c.jsx(t.code,{children:`right`}),` для LTR, `,c.jsx(t.code,{children:`left`}),` для RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirLeftAuto(): String`}),` — Возвращает `,c.jsx(t.code,{children:`auto`}),` для LTR, `,c.jsx(t.code,{children:`unset`}),` для RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirRightAuto(): String`}),` — Возвращает `,c.jsx(t.code,{children:`unset`}),` для LTR, `,c.jsx(t.code,{children:`auto`}),` для RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirFlexLeft(): String`}),` — Возвращает `,c.jsx(t.code,{children:`flex-start`}),` для LTR, `,c.jsx(t.code,{children:`flex-end`}),` для RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirFlexRight(): String`}),` — Возвращает `,c.jsx(t.code,{children:`flex-end`}),` для LTR, `,c.jsx(t.code,{children:`flex-start`}),` для RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirToLeft($left, $right): String`}),` — Возвращает значение перехода из левого положения в правое.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirToRight($left, $right): String`}),` — Возвращает значение перехода из правого положения в левое.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirOrder($value): String`}),` — Вычисляет значение order на основе направления.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`миксины`,children:`Миксины`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initDir()`}),` — Инициализирует систему направлений для поддержки LTR и RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirToRtl()`}),` — Применяет стили и переменные для RTL направления.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};