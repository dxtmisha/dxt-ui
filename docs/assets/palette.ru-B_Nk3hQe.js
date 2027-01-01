import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/color/2. Использование палитр`}),`
`,c.jsx(t.h1,{id:`использование-палитр`,children:`Использование палитр`}),`
`,c.jsxs(t.p,{children:[`Миксины палитр — это основной инструмент для работы с семантическими и системными цветами в DxtUI. Их главное назначение заключается в том, чтобы `,c.jsx(t.strong,{children:`автоматически поддерживать маршрутизацию CSS-переменных`}),`, позволяя динамически менять темы и цветовые палитры компонентов "на лету", не нарушая изначальную контрастность дизайна.`]}),`
`,c.jsxs(t.p,{children:[`Вместо базового свойства `,c.jsx(t.code,{children:`backgroundColor()`}),`, при работе с дизайн-системой вы используете специальный миксин:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.my-button {
  // Применяем системный цвет 'primary'
  @include styles.paletteBackground('--d1-sys-palette-primary');
}
`})}),`
`,c.jsxs(t.p,{children:[`Тандом использования префикса `,c.jsx(t.code,{children:`palette`}),` гарантирует, что цвет компонента будет правильно реагировать на все изменения цветовой схемы, например, при переключении глобального класса палитры с синей на желтую.`]}),`
`,c.jsx(t.h2,{id:`доступные-миксины-палитр`,children:`Доступные миксины палитр`}),`
`,c.jsxs(t.p,{children:[`Ниже представлены ключевые миксины, работающие по идентичному принципу. В качестве единственного аргумента они принимают `,c.jsx(t.strong,{children:`строковое название системной CSS-переменной`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paletteColor()`}),` — Устанавливает цвет текста (`,c.jsx(t.code,{children:`color`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paletteBackground()`}),` — Устанавливает цвет фона (`,c.jsx(t.code,{children:`background-color`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paletteBorder()`}),` — Устанавливает цвет рамки (`,c.jsx(t.code,{children:`border-color`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paletteOutline()`}),` — Устанавливает цвет внешнего контура (`,c.jsx(t.code,{children:`outline-color`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paletteFill()`}),` — Заливает векторные SVG-элементы (`,c.jsx(t.code,{children:`fill`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paletteStroke()`}),` — Устанавливает цвет обводки SVG-элементов (`,c.jsx(t.code,{children:`stroke`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`пример-использования-нескольких-миксинов`,children:`Пример использования нескольких миксинов:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.card-alert {
  // Текст принимает системный цвет ошибки (красный)
  @include styles.paletteColor('--d1-sys-palette-error');
  
  // Фон принимает цвет поверхности
  @include styles.paletteBackground('--d1-sys-palette-surface');
  
  // Рамка принимает цвет рамки
  @include styles.paletteBorder('--d1-sys-palette-outline');
}
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`как-это-работает-архитектура-маршрутизации`,children:`Как это работает? (Архитектура маршрутизации)`}),`
`,c.jsxs(t.p,{children:[`Чтобы понять всю мощь миксинов `,c.jsx(t.code,{children:`palette`}),`, нужно взглянуть на то, как обрабатываются SCSS-строки во время сборки кода. Архитектура построена так, чтобы вам больше никогда не приходилось писать дополнительный CSS для переопределения цветов.`]}),`
`,c.jsx(t.h3,{id:`шаг-1-системные-переменные-и-базовые-веса`,children:`Шаг 1: Системные переменные и базовые веса`}),`
`,c.jsxs(t.p,{children:[`Для начала, в файле конфигурации(`,c.jsx(t.code,{children:`properties.scss`}),`) задан реестр, который сопоставляет семантическое имя (например, `,c.jsx(t.code,{children:`primary`}),`) с конкретным "базовым весом" контрастности для светлой и темной тем.`]}),`
`,c.jsxs(t.p,{children:[`Например, системный цвет `,c.jsx(t.code,{children:`primary`}),` в светлой теме всегда соответствует уровню плотности `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`600`})}),`. По умолчанию этот уровень привязан к синему цвету (`,c.jsx(t.code,{children:`--d1-ref-palette-blue-600`}),`).`]}),`
`,c.jsx(t.h3,{id:`шаг-2-компиляция-миксина`,children:`Шаг 2: Компиляция миксина`}),`
`,c.jsxs(t.p,{children:[`Когда вы вызываете миксин `,c.jsx(t.code,{children:`paletteBackground('--d1-sys-palette-primary')`}),`, препроцессор SCSS пропускает вашу строку через этот реестр.`]}),`
`,c.jsxs(t.p,{children:[`Вместо того чтобы просто вернуть синий цвет, он генерирует `,c.jsx(t.strong,{children:`умную каскадную CSS-переменную`}),`, которая жестко привязывает цвет фона к "базовому" уровню `,c.jsx(t.code,{children:`600`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-css`,children:`/* Упрощенный пример сгенерированного CSS: */
background-color: var(--d1-palette-basic600, var(--d1-sys-palette-primary));
`})}),`
`,c.jsx(t.h3,{id:`шаг-3-смена-палитры-через-html-dom`,children:`Шаг 3: Смена палитры через HTML (DOM)`}),`
`,c.jsx(t.p,{children:`Представим, что мы оборачиваем наш компонент в HTML-контейнер и добавляем класс другой палитры:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<div class="d1-palette--yellow">
  <button class="my-button">Нажми меня</button>
</div>
`})}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`.d1-palette--yellow`}),` переопределяет переменную `,c.jsx(t.code,{children:`--d1-palette-basic600`}),` на локальном уровне: теперь она ссылается на желтый цвет плотности `,c.jsx(t.code,{children:`600`}),` (`,c.jsx(t.code,{children:`--d1-ref-palette-yellow-600`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Так как наша кнопка через миксин `,c.jsx(t.code,{children:`paletteBackgroundColor`}),` сгенерировала и привязала себя напрямую к `,c.jsx(t.code,{children:`basic600`}),`, её фон моментально перекрасится в желтый.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Главное преимущество:`}),`
Плотность цвета осталась ровно `,c.jsx(t.code,{children:`600`}),`. Это означает, что контрастность между белым текстом кнопки и её желтым фоном останется математически идеальной и выверенной. Разработчику не нужно писать ни строчки CSS (`,c.jsx(t.code,{children:`.d1-palette--yellow .my-button { ... }`}),`), чтобы перекрасить компонент вручную — всё происходит автоматически с помощью маршрутизации SCSS-переменных.`]}),`
`,c.jsx(t.h2,{id:`различие-между-базовыми-миксинами-и-палитрами`,children:`Различие между базовыми миксинами и палитрами`}),`
`,c.jsx(t.p,{children:`Важно понимать принципиальную разницу в их логике:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[`Базовые миксины (`,c.jsx(t.code,{children:`backgroundColor`}),`, `,c.jsx(t.code,{children:`color`}),` и др.)`]}),`
Они принимают `,c.jsx(t.strong,{children:`конкретное значение`}),` (HEX, RGB или результат функции `,c.jsx(t.code,{children:`getColor`}),`). Эти миксины устанавливают цвет "как есть". Да, они поддерживают системную прозрачность, но сам цвет остается статичным. Если вы передали синий цвет через `,c.jsx(t.code,{children:`getColor('primary')`}),`, он останется синим, даже если вы добавите класс желтой палитры на родителя.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[`Миксины палитр (`,c.jsx(t.code,{children:`paletteBackgroundColor`}),`, `,c.jsx(t.code,{children:`paletteColor`}),` и др.)`]}),`
Они принимают `,c.jsx(t.strong,{children:`строку-ключ`}),` (название системной переменной, например `,c.jsx(t.code,{children:`'--d1-sys-palette-primary'`}),`). Эти миксины не устанавливают цвет напрямую, а создают `,c.jsx(t.strong,{children:`динамический маршрут`}),` к переменным палитры (уровень `,c.jsx(t.code,{children:`basic`}),`). Именно это позволяет компоненту мгновенно "перекрашиваться" при смене класса палитры в DOM, сохраняя при этом нужный уровень контрастности.`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};