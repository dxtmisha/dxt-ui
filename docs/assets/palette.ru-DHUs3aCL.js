import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/styles/color/2. Использование палитр`}),`
`,c.jsx(n.h1,{id:`использование-палитр`,children:`Использование палитр`}),`
`,c.jsxs(n.p,{children:[`Миксины палитр — это основной инструмент для работы с семантическими и системными цветами в DxtUI. Их главное назначение заключается в том, чтобы `,c.jsx(n.strong,{children:`автоматически поддерживать маршрутизацию CSS-переменных`}),`, позволяя динамически менять темы и цветовые палитры компонентов "на лету", не нарушая изначальную контрастность дизайна.`]}),`
`,c.jsxs(n.p,{children:[`Вместо базового свойства `,c.jsx(n.code,{children:`backgroundColor()`}),`, при работе с дизайн-системой вы используете специальный миксин:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.my-button {
  // Применяем системный цвет 'primary'
  @include styles.paletteBackgroundColor('--d1-sys-palette-primary');
}
`})}),`
`,c.jsxs(n.p,{children:[`Тандом использования префикса `,c.jsx(n.code,{children:`palette`}),` гарантирует, что цвет компонента будет правильно реагировать на все изменения цветовой схемы, например, при переключении глобального класса палитры с синей на желтую.`]}),`
`,c.jsx(n.h2,{id:`доступные-миксины-палитр`,children:`Доступные миксины палитр`}),`
`,c.jsxs(n.p,{children:[`Ниже представлены ключевые миксины, работающие по идентичному принципу. В качестве единственного аргумента они принимают `,c.jsx(n.strong,{children:`строковое название системной CSS-переменной`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`paletteColor()`}),` — Устанавливает цвет текста (`,c.jsx(n.code,{children:`color`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`paletteBackgroundColor()`}),` — Устанавливает цвет фона (`,c.jsx(n.code,{children:`background-color`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`paletteBorderColor()`}),` — Устанавливает цвет рамки (`,c.jsx(n.code,{children:`border-color`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`paletteOutlineColor()`}),` — Устанавливает цвет внешнего контура (`,c.jsx(n.code,{children:`outline-color`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`paletteFill()`}),` — Заливает векторные SVG-элементы (`,c.jsx(n.code,{children:`fill`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`paletteStroke()`}),` — Устанавливает цвет обводки SVG-элементов (`,c.jsx(n.code,{children:`stroke`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`пример-использования-нескольких-миксинов`,children:`Пример использования нескольких миксинов:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.card-alert {
  // Текст принимает системный цвет ошибки (красный)
  @include styles.paletteColor('--d1-sys-palette-error');
  
  // Фон принимает цвет поверхности
  @include styles.paletteBackgroundColor('--d1-sys-palette-surface');
  
  // Рамка принимает цвет рамки
  @include styles.paletteBorderColor('--d1-sys-palette-outline');
}
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`как-это-работает-архитектура-маршрутизации`,children:`Как это работает? (Архитектура маршрутизации)`}),`
`,c.jsxs(n.p,{children:[`Чтобы понять всю мощь миксинов `,c.jsx(n.code,{children:`palette`}),`, нужно взглянуть на то, как обрабатываются SCSS-строки во время сборки кода. Архитектура построена так, чтобы вам больше никогда не приходилось писать дополнительный CSS для переопределения цветов.`]}),`
`,c.jsx(n.h3,{id:`шаг-1-системные-переменные-и-базовые-веса`,children:`Шаг 1: Системные переменные и базовые веса`}),`
`,c.jsxs(n.p,{children:[`Для начала, в файле конфигурации(`,c.jsx(n.code,{children:`properties.scss`}),`) задан реестр, который сопоставляет семантическое имя (например, `,c.jsx(n.code,{children:`primary`}),`) с конкретным "базовым весом" контрастности для светлой и темной тем.`]}),`
`,c.jsxs(n.p,{children:[`Например, системный цвет `,c.jsx(n.code,{children:`primary`}),` в светлой теме всегда соответствует уровню плотности `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`600`})}),`. По умолчанию этот уровень привязан к синему цвету (`,c.jsx(n.code,{children:`--d1-ref-palette-blue-600`}),`).`]}),`
`,c.jsx(n.h3,{id:`шаг-2-компиляция-миксина`,children:`Шаг 2: Компиляция миксина`}),`
`,c.jsxs(n.p,{children:[`Когда вы вызываете миксин `,c.jsx(n.code,{children:`paletteBackgroundColor('--d1-sys-palette-primary')`}),`, препроцессор SCSS пропускает вашу строку через этот реестр.`]}),`
`,c.jsxs(n.p,{children:[`Вместо того чтобы просто вернуть синий цвет, он генерирует `,c.jsx(n.strong,{children:`умную каскадную CSS-переменную`}),`, которая жестко привязывает цвет фона к "базовому" уровню `,c.jsx(n.code,{children:`600`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-css`,children:`/* Упрощенный пример сгенерированного CSS: */
background-color: var(--d1-palette-basic600, var(--d1-sys-palette-primary));
`})}),`
`,c.jsx(n.h3,{id:`шаг-3-смена-палитры-через-html-dom`,children:`Шаг 3: Смена палитры через HTML (DOM)`}),`
`,c.jsx(n.p,{children:`Представим, что мы оборачиваем наш компонент в HTML-контейнер и добавляем класс другой палитры:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<div class="d1-palette--yellow">
  <button class="my-button">Нажми меня</button>
</div>
`})}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`.d1-palette--yellow`}),` переопределяет переменную `,c.jsx(n.code,{children:`--d1-palette-basic600`}),` на локальном уровне: теперь она ссылается на желтый цвет плотности `,c.jsx(n.code,{children:`600`}),` (`,c.jsx(n.code,{children:`--d1-ref-palette-yellow-600`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Так как наша кнопка через миксин `,c.jsx(n.code,{children:`paletteBackgroundColor`}),` сгенерировала и привязала себя напрямую к `,c.jsx(n.code,{children:`basic600`}),`, её фон моментально перекрасится в желтый.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Главное преимущество:`}),`
Плотность цвета осталась ровно `,c.jsx(n.code,{children:`600`}),`. Это означает, что контрастность между белым текстом кнопки и её желтым фоном останется математически идеальной и выверенной. Разработчику не нужно писать ни строчки CSS (`,c.jsx(n.code,{children:`.d1-palette--yellow .my-button { ... }`}),`), чтобы перекрасить компонент вручную — всё происходит автоматически с помощью маршрутизации SCSS-переменных.`]}),`
`,c.jsx(n.h2,{id:`различие-между-базовыми-миксинами-и-палитрами`,children:`Различие между базовыми миксинами и палитрами`}),`
`,c.jsx(n.p,{children:`Важно понимать принципиальную разницу в их логике:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsxs(n.strong,{children:[`Базовые миксины (`,c.jsx(n.code,{children:`backgroundColor`}),`, `,c.jsx(n.code,{children:`color`}),` и др.)`]}),`
Они принимают `,c.jsx(n.strong,{children:`конкретное значение`}),` (HEX, RGB или результат функции `,c.jsx(n.code,{children:`getColor`}),`). Эти миксины устанавливают цвет "как есть". Да, они поддерживают системную прозрачность, но сам цвет остается статичным. Если вы передали синий цвет через `,c.jsx(n.code,{children:`getColor('primary')`}),`, он останется синим, даже если вы добавите класс желтой палитры на родителя.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsxs(n.strong,{children:[`Миксины палитр (`,c.jsx(n.code,{children:`paletteBackgroundColor`}),`, `,c.jsx(n.code,{children:`paletteColor`}),` и др.)`]}),`
Они принимают `,c.jsx(n.strong,{children:`строку-ключ`}),` (название системной переменной, например `,c.jsx(n.code,{children:`'--d1-sys-palette-primary'`}),`). Эти миксины не устанавливают цвет напрямую, а создают `,c.jsx(n.strong,{children:`динамический маршрут`}),` к переменным палитры (уровень `,c.jsx(n.code,{children:`basic`}),`). Именно это позволяет компоненту мгновенно "перекрашиваться" при смене класса палитры в DOM, сохраняя при этом нужный уровень контрастности.`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};