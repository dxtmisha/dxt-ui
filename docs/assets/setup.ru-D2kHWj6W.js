import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/styles/# Подготовка проекта`}),`
`,c.jsx(n.h1,{id:`подготовка-проекта`,children:`Подготовка проекта`}),`
`,c.jsxs(n.p,{children:[`Библиотека `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` предоставляет централизованный миксин подготовки (`,c.jsx(n.code,{children:`initGlobal`}),`) для настройки базовых сбросов (CSS Resets), системы направлений раскладки, абзацных отступов, трансформаций и цветовых палитр.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.p,{children:[`Миксин `,c.jsx(n.code,{children:`initGlobal`}),` выступает единой точкой входа для подготовки всей системы стилей проекта. Он последовательно подключает и настраивает ключевые низкоуровневые утилиты:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Базовый сброс параметров (Box Sizing & Borders)`}),`: Для всех элементов (`,c.jsx(n.code,{children:`*`}),`, `,c.jsx(n.code,{children:`*::after`}),`, `,c.jsx(n.code,{children:`*::before`}),`) задается режим `,c.jsx(n.code,{children:`box-sizing: border-box`}),`, обнуляется ширина границ (`,c.jsx(n.code,{children:`border-width: 0`}),`), тип границ устанавливается в `,c.jsx(n.code,{children:`solid`}),`, а цвет границ по умолчанию делается прозрачным (`,c.jsx(n.code,{children:`transparent`}),`). Это предотвращает проблемы с нежелательным влиянием рамок на размеры элементов и их позиционирование.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Инициализация направления текста (`,c.jsx(n.code,{children:`initDir`}),`)`]}),`: Подключает систему поддержки направлений LTR и RTL. Она настраивает необходимые CSS-переменные на элементе `,c.jsx(n.code,{children:`html`}),` и дочерних элементах, обеспечивая автоматическое изменение раскладки и отступов при переключении локалей.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Абзацные отступы (`,c.jsx(n.code,{children:`initParagraphSpacing`}),`)`]}),`: Автоматически задает и форматирует отступы между идущими друг за другом абзацами (элементами `,c.jsx(n.code,{children:`p`}),`), обеспечивая визуальную согласованность текстовых блоков.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Палитра цветов (`,c.jsx(n.code,{children:`initPalette`}),`)`]}),`: Регистрирует глобальные CSS-переменные для цветовой схемы проекта.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Трансформации (`,c.jsx(n.code,{children:`initTransform`}),`)`]}),`: Подготавливает систему CSS-переменных для управления трехмерными и двумерными трансформациями элементов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сброс внешних отступов (Margin Reset)`}),`: Сбрасывает внешние отступы до нуля у элементов `,c.jsx(n.code,{children:`body`}),`, заголовков (`,c.jsx(n.code,{children:`h1`}),`-`,c.jsx(n.code,{children:`h6`}),`) и абзацев (`,c.jsx(n.code,{children:`p`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`интеграция-в-проект`,children:`Интеграция в проект`}),`
`,c.jsx(n.h3,{id:`1-создание-главного-файла-стилей`,children:`1. Создание главного файла стилей`}),`
`,c.jsxs(n.p,{children:[`Создайте файл стилей (например, `,c.jsx(n.code,{children:`src/styles/main.scss`}),`), который будет служить точкой входа для стилей вашего приложения.`]}),`
`,c.jsx(n.h3,{id:`2-импорт-библиотеки-стилей`,children:`2. Импорт библиотеки стилей`}),`
`,c.jsxs(n.p,{children:[`Импортируйте библиотеку `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` в начале вашего SCSS-файла:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';
`})}),`
`,c.jsx(n.h3,{id:`3-подготовка-глобальных-стилей`,children:`3. Подготовка глобальных стилей`}),`
`,c.jsxs(n.p,{children:[`Вызовите миксин `,c.jsx(n.code,{children:`initGlobal`}),` на корневом уровне в вашем главном SCSS-файле:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@include styles.initGlobal;
`})}),`
`,c.jsx(n.h3,{id:`4-подключение-стилей-в-точке-входа-приложения`,children:`4. Подключение стилей в точке входа приложения`}),`
`,c.jsxs(n.p,{children:[`Импортируйте ваш главный файл стилей в JavaScript или TypeScript точке входа приложения (например, `,c.jsx(n.code,{children:`src/main.ts`}),` или `,c.jsx(n.code,{children:`src/entry-client.ts`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import './styles/main.scss'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};