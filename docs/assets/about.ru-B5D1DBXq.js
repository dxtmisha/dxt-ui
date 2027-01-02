import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/color/# О системе цветов`}),`
`,c.jsx(t.h1,{id:`о-системе-цветов-color-system`,children:`О системе цветов (Color System)`}),`
`,c.jsxs(t.p,{children:[`Библиотека `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` предоставляет мощный и гибкий механизм для управления цветами в приложениях. В отличие от стандартного подхода с жестким кодированием HEX-цветов, эта система полностью построена на динамических CSS-переменных. Тем самым она обеспечивает мгновенное переключение тем (светлая/тёмная) и плавные переходы (transitions) без дублирования CSS-кода.`]}),`
`,c.jsxs(t.p,{children:[`Она решает главную проблему комплексной стилизации: `,c.jsx(t.strong,{children:`как применять прозрачность к цветам, поступающим из переменных, не ломая при этом CSS-анимации?`})]}),`
`,c.jsx(t.h2,{id:`основная-концепция-разделение-rgb-и-прозрачности`,children:`Основная концепция: Разделение RGB и Прозрачности`}),`
`,c.jsxs(t.p,{children:[`Если вы сохраните цвет как обычную переменную (например, `,c.jsx(t.code,{children:`--primary: #ff0000;`}),`), вы не сможете применять к ней прозрачность «на лету» средствами CSS (без использования новых, пока еще не везде поддерживаемых функций вроде `,c.jsx(t.code,{children:`color-mix`}),`). Старая попытка сделать `,c.jsx(t.code,{children:`rgba(var(--primary), 0.5)`}),` просто не сработает с HEX-значениями.`]}),`
`,c.jsx(t.p,{children:`Чтобы решить эту проблему, наша дизайн-система автоматически конвертирует все базовые цвета в список каналов RGB:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`// Как это происходит под капотом:
--sys-primary: 255, 0, 0; // Вместо #ff0000
`})}),`
`,c.jsx(t.p,{children:`Это позволяет нам динамически «собирать» цвет в момент его применения:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-css`,children:`color: rgba(var(--sys-primary), 1);
background-color: rgba(var(--sys-primary), 0.5);
`})}),`
`,c.jsx(t.h3,{id:`независимая-прозрачность`,children:`Независимая прозрачность`}),`
`,c.jsxs(t.p,{children:[`Чтобы дать вам еще больше контроля и обеспечить `,c.jsx(t.strong,{children:`реактивные переходы (transitions)`}),` для прозрачности (когда меняется только уровень прозрачности, а не сам цвет), для каждого свойства генерируется собственная System-переменная прозрачности:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`--sys-color: 255, 0, 0;
--sys-color-opacity: 1;

--sys-background: 0, 255, 0;
--sys-background-opacity: 0.5;
`})}),`
`,c.jsxs(t.p,{children:[`Финальная верстка в браузере выглядит так:
`,c.jsx(t.code,{children:`color: rgba(var(--sys-color), var(--sys-color-opacity));`})]}),`
`,c.jsxs(t.p,{children:[`Вам `,c.jsx(t.strong,{children:`не нужно`}),` писать это вручную — библиотека предоставляет удобные миксины, которые сами генерируют этот код.`]}),`
`,c.jsx(t.h2,{id:`структура-библиотеки`,children:`Структура библиотеки`}),`
`,c.jsxs(t.p,{children:[`Библиотека `,c.jsx(t.code,{children:`color.scss`}),` концептуально разделена на три слоя абстракции:`]}),`
`,c.jsx(t.h3,{id:`1-системные-функции-генерации-утилиты`,children:`1. Системные функции генерации (Утилиты)`}),`
`,c.jsxs(t.p,{children:[`Функции вроде `,c.jsx(t.code,{children:`getColor`}),`, `,c.jsx(t.code,{children:`toColorRbg`}),` или `,c.jsx(t.code,{children:`toCustomVarRgb`}),`. Они служат низкоуровневым двигателем, который переводит обычные HEX-цвета в строковый RGB-формат и наоборот. Вы редко будете вызывать их напрямую в повседневной разработке, но они нужны для регистрации новых цветов на уровне дизайн-токенов (`,c.jsx(t.code,{children:`@dxtmisha/theme`}),`).`]}),`
`,c.jsx(t.h3,{id:`2-базовые-миксины-свойств-base-mixins`,children:`2. Базовые миксины свойств (Base Mixins)`}),`
`,c.jsxs(t.p,{children:[`Это основные инструменты для применения цветов к UI-компонентам: `,c.jsx(t.code,{children:`@include color(...)`}),`, `,c.jsx(t.code,{children:`@include backgroundColor(...)`}),`, `,c.jsx(t.code,{children:`@include borderColor(...)`}),`, `,c.jsx(t.code,{children:`@include stroke(...)`}),` и т.д.
Они принимают цвет, обновляют системную переменную компонента и применяют CSS-свойство. Это ваш каждодневный инструмент стилизации компонентов.`]}),`
`,c.jsx(t.h3,{id:`3-миксины-палитр-и-тем-palette-mixins`,children:`3. Миксины палитр и тем (Palette Mixins)`}),`
`,c.jsxs(t.p,{children:[`Продвинутый уровень стилизации, предназначенный для компонентов, которые должны моментально адаптироваться к локальному контексту (например, кнопка, которая становится красной, если она находится внутри «опасного» блока). Используются миксины вроде `,c.jsx(t.code,{children:`@include paletteColor()`}),` и функция `,c.jsx(t.code,{children:`getPaletteItem()`}),`. Они выстраивают «цепочку поиска» переменных (найти `,c.jsx(t.code,{children:`--theme-primary`}),`, если нет — найти `,c.jsx(t.code,{children:`--sys-primary`}),`, если нет — использовать резервный HEX).`]}),`
`,c.jsxs(t.h2,{id:`почему-нельзя-просто-использовать-color-ff0000`,children:[`Почему нельзя просто использовать `,c.jsx(t.code,{children:`color: #ff0000;`}),`?`]}),`
`,c.jsx(t.p,{children:`Вы можете это сделать, однако это нарушит целостность дизайн-системы:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Жесткая привязка:`}),` При смене темы (например, на тёмную), ваш жестко прописанный цвет останется прежним.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отсутствие гибкости:`}),` Если вы захотите сделать текст полупрозрачным при наведении, вам придется заново переопределять `,c.jsx(t.code,{children:`color: rgba(...)`}),`, вместо того чтобы просто изменить переменную прозрачности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ошибки анимаций:`}),` Переход от полного цвета к полупрозрачному будет плавнее, если браузер анимирует независимую переменную `,c.jsx(t.code,{children:`--sys-color-opacity`}),`, а не пытается интерполировать сложные `,c.jsx(t.code,{children:`rgba`}),` или HEX-значения.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Воспользуйтесь миксинами, описанными в разделах `,c.jsx(t.strong,{children:`Базовые свойства`}),` и `,c.jsx(t.strong,{children:`Работа с палитрами`}),`, чтобы ваш интерфейс был масштабируемым и легко поддерживаемым.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};