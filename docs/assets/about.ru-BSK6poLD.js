import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/styles/color/# О системе цветов`}),`
`,c.jsx(n.h1,{id:`о-системе-цветов-color-system`,children:`О системе цветов (Color System)`}),`
`,c.jsxs(n.p,{children:[`Библиотека `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` предоставляет мощный и гибкий механизм для управления цветами в приложениях. В отличие от стандартного подхода с жестким кодированием HEX-цветов, эта система полностью построена на динамических CSS-переменных. Тем самым она обеспечивает мгновенное переключение тем (светлая/тёмная) и плавные переходы (transitions) без дублирования CSS-кода.`]}),`
`,c.jsxs(n.p,{children:[`Она решает главную проблему комплексной стилизации: `,c.jsx(n.strong,{children:`как применять прозрачность к цветам, поступающим из переменных, не ломая при этом CSS-анимации?`})]}),`
`,c.jsx(n.h2,{id:`основная-концепция-разделение-rgb-и-прозрачности`,children:`Основная концепция: Разделение RGB и Прозрачности`}),`
`,c.jsxs(n.p,{children:[`Если вы сохраните цвет как обычную переменную (например, `,c.jsx(n.code,{children:`--primary: #ff0000;`}),`), вы не сможете применять к ней прозрачность «на лету» средствами CSS (без использования новых, пока еще не везде поддерживаемых функций вроде `,c.jsx(n.code,{children:`color-mix`}),`). Старая попытка сделать `,c.jsx(n.code,{children:`rgba(var(--primary), 0.5)`}),` просто не сработает с HEX-значениями.`]}),`
`,c.jsx(n.p,{children:`Чтобы решить эту проблему, наша дизайн-система автоматически конвертирует все базовые цвета в список каналов RGB:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`// Как это происходит под капотом:
--sys-primary: 255, 0, 0; // Вместо #ff0000
`})}),`
`,c.jsx(n.p,{children:`Это позволяет нам динамически «собирать» цвет в момент его применения:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-css`,children:`color: rgba(var(--sys-primary), 1);
background-color: rgba(var(--sys-primary), 0.5);
`})}),`
`,c.jsx(n.h3,{id:`независимая-прозрачность`,children:`Независимая прозрачность`}),`
`,c.jsxs(n.p,{children:[`Чтобы дать вам еще больше контроля и обеспечить `,c.jsx(n.strong,{children:`реактивные переходы (transitions)`}),` для прозрачности (когда меняется только уровень прозрачности, а не сам цвет), для каждого свойства генерируется собственная System-переменная прозрачности:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`--sys-color: 255, 0, 0;
--sys-color-opacity: 1;

--sys-background: 0, 255, 0;
--sys-background-opacity: 0.5;
`})}),`
`,c.jsxs(n.p,{children:[`Финальная верстка в браузере выглядит так:
`,c.jsx(n.code,{children:`color: rgba(var(--sys-color), var(--sys-color-opacity));`})]}),`
`,c.jsxs(n.p,{children:[`Вам `,c.jsx(n.strong,{children:`не нужно`}),` писать это вручную — библиотека предоставляет удобные миксины, которые сами генерируют этот код.`]}),`
`,c.jsx(n.h2,{id:`структура-библиотеки`,children:`Структура библиотеки`}),`
`,c.jsxs(n.p,{children:[`Библиотека `,c.jsx(n.code,{children:`color.scss`}),` концептуально разделена на три слоя абстракции:`]}),`
`,c.jsx(n.h3,{id:`1-системные-функции-генерации-утилиты`,children:`1. Системные функции генерации (Утилиты)`}),`
`,c.jsxs(n.p,{children:[`Функции вроде `,c.jsx(n.code,{children:`getColor`}),`, `,c.jsx(n.code,{children:`toColorRbg`}),` или `,c.jsx(n.code,{children:`toCustomVarRgb`}),`. Они служат низкоуровневым двигателем, который переводит обычные HEX-цвета в строковый RGB-формат и наоборот. Вы редко будете вызывать их напрямую в повседневной разработке, но они нужны для регистрации новых цветов на уровне дизайн-токенов (`,c.jsx(n.code,{children:`@dxtmisha/theme`}),`).`]}),`
`,c.jsx(n.h3,{id:`2-базовые-миксины-свойств-base-mixins`,children:`2. Базовые миксины свойств (Base Mixins)`}),`
`,c.jsxs(n.p,{children:[`Это основные инструменты для применения цветов к UI-компонентам: `,c.jsx(n.code,{children:`@include color(...)`}),`, `,c.jsx(n.code,{children:`@include backgroundColor(...)`}),`, `,c.jsx(n.code,{children:`@include borderColor(...)`}),`, `,c.jsx(n.code,{children:`@include stroke(...)`}),` и т.д.
Они принимают цвет, обновляют системную переменную компонента и применяют CSS-свойство. Это ваш каждодневный инструмент стилизации компонентов.`]}),`
`,c.jsx(n.h3,{id:`3-миксины-палитр-и-тем-palette-mixins`,children:`3. Миксины палитр и тем (Palette Mixins)`}),`
`,c.jsxs(n.p,{children:[`Продвинутый уровень стилизации, предназначенный для компонентов, которые должны моментально адаптироваться к локальному контексту (например, кнопка, которая становится красной, если она находится внутри «опасного» блока). Используются миксины вроде `,c.jsx(n.code,{children:`@include paletteColor()`}),` и функция `,c.jsx(n.code,{children:`getPaletteItem()`}),`. Они выстраивают «цепочку поиска» переменных (найти `,c.jsx(n.code,{children:`--theme-primary`}),`, если нет — найти `,c.jsx(n.code,{children:`--sys-primary`}),`, если нет — использовать резервный HEX).`]}),`
`,c.jsxs(n.h2,{id:`почему-нельзя-просто-использовать-color-ff0000`,children:[`Почему нельзя просто использовать `,c.jsx(n.code,{children:`color: #ff0000;`}),`?`]}),`
`,c.jsx(n.p,{children:`Вы можете это сделать, однако это нарушит целостность дизайн-системы:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Жесткая привязка:`}),` При смене темы (например, на тёмную), ваш жестко прописанный цвет останется прежним.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отсутствие гибкости:`}),` Если вы захотите сделать текст полупрозрачным при наведении, вам придется заново переопределять `,c.jsx(n.code,{children:`color: rgba(...)`}),`, вместо того чтобы просто изменить переменную прозрачности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ошибки анимаций:`}),` Переход от полного цвета к полупрозрачному будет плавнее, если браузер анимирует независимую переменную `,c.jsx(n.code,{children:`--sys-color-opacity`}),`, а не пытается интерполировать сложные `,c.jsx(n.code,{children:`rgba`}),` или HEX-значения.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Воспользуйтесь миксинами, описанными в разделах `,c.jsx(n.strong,{children:`Базовые свойства`}),` и `,c.jsx(n.strong,{children:`Работа с палитрами`}),`, чтобы ваш интерфейс был масштабируемым и легко поддерживаемым.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};