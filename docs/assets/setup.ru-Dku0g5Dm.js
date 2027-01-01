import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/# Подготовка проекта`}),`
`,c.jsx(t.h1,{id:`подготовка-проекта`,children:`Подготовка проекта`}),`
`,c.jsxs(t.p,{children:[`Библиотека `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` предоставляет централизованный миксин подготовки (`,c.jsx(t.code,{children:`initGlobal`}),`) для настройки базовых сбросов (CSS Resets), системы направлений раскладки, абзацных отступов, трансформаций и цветовых палитр.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.p,{children:[`Миксин `,c.jsx(t.code,{children:`initGlobal`}),` выступает единой точкой входа для подготовки всей системы стилей проекта. Он последовательно подключает и настраивает ключевые низкоуровневые утилиты:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Базовый сброс параметров (Box Sizing & Borders)`}),`: Для всех элементов (`,c.jsx(t.code,{children:`*`}),`, `,c.jsx(t.code,{children:`*::after`}),`, `,c.jsx(t.code,{children:`*::before`}),`) задается режим `,c.jsx(t.code,{children:`box-sizing: border-box`}),`, обнуляется ширина границ (`,c.jsx(t.code,{children:`border-width: 0`}),`), тип границ устанавливается в `,c.jsx(t.code,{children:`solid`}),`, а цвет границ по умолчанию делается прозрачным (`,c.jsx(t.code,{children:`transparent`}),`). Это предотвращает проблемы с нежелательным влиянием рамок на размеры элементов и их позиционирование.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Инициализация направления текста (`,c.jsx(t.code,{children:`initDir`}),`)`]}),`: Подключает систему поддержки направлений LTR и RTL. Она настраивает необходимые CSS-переменные на элементе `,c.jsx(t.code,{children:`html`}),` и дочерних элементах, обеспечивая автоматическое изменение раскладки и отступов при переключении локалей.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Абзацные отступы (`,c.jsx(t.code,{children:`initParagraphSpacing`}),`)`]}),`: Автоматически задает и форматирует отступы между идущими друг за другом абзацами (элементами `,c.jsx(t.code,{children:`p`}),`), обеспечивая визуальную согласованность текстовых блоков.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Палитра цветов (`,c.jsx(t.code,{children:`initPalette`}),`)`]}),`: Регистрирует глобальные CSS-переменные для цветовой схемы проекта.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Трансформации (`,c.jsx(t.code,{children:`initTransform`}),`)`]}),`: Подготавливает систему CSS-переменных для управления трехмерными и двумерными трансформациями элементов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сброс внешних отступов (Margin Reset)`}),`: Сбрасывает внешние отступы до нуля у элементов `,c.jsx(t.code,{children:`body`}),`, заголовков (`,c.jsx(t.code,{children:`h1`}),`-`,c.jsx(t.code,{children:`h6`}),`) и абзацев (`,c.jsx(t.code,{children:`p`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`интеграция-в-проект`,children:`Интеграция в проект`}),`
`,c.jsx(t.h3,{id:`1-создание-главного-файла-стилей`,children:`1. Создание главного файла стилей`}),`
`,c.jsxs(t.p,{children:[`Создайте файл стилей (например, `,c.jsx(t.code,{children:`src/styles/main.scss`}),`), который будет служить точкой входа для стилей вашего приложения.`]}),`
`,c.jsx(t.h3,{id:`2-импорт-библиотеки-стилей`,children:`2. Импорт библиотеки стилей`}),`
`,c.jsxs(t.p,{children:[`Импортируйте библиотеку `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` в начале вашего SCSS-файла:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';
`})}),`
`,c.jsx(t.h3,{id:`3-подготовка-глобальных-стилей`,children:`3. Подготовка глобальных стилей`}),`
`,c.jsxs(t.p,{children:[`Вызовите миксин `,c.jsx(t.code,{children:`initGlobal`}),` на корневом уровне в вашем главном SCSS-файле:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@include styles.initGlobal;
`})}),`
`,c.jsx(t.h3,{id:`4-подключение-стилей-в-точке-входа-приложения`,children:`4. Подключение стилей в точке входа приложения`}),`
`,c.jsxs(t.p,{children:[`Импортируйте ваш главный файл стилей в JavaScript или TypeScript точке входа приложения (например, `,c.jsx(t.code,{children:`src/main.ts`}),` или `,c.jsx(t.code,{children:`src/entry-client.ts`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import './styles/main.scss'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};