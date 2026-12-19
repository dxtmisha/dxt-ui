import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/styles/color/1. Использование свойств`}),`
`,c.jsx(n.h1,{id:`использование-базовых-свойств`,children:`Использование базовых свойств`}),`
`,c.jsxs(n.p,{children:[`Миксины базовых свойств — это ваш основной инструмент для применения цветов к UI-компонентам. Вместо написания обычного CSS-свойства, например `,c.jsx(n.code,{children:`color: black;`}),`, вы вызываете:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.my-text {
  @include styles.color(#000000);
}
`})}),`
`,c.jsx(n.p,{children:`Этот подход гарантирует, что цвет будет корректно разложен на RGB-каналы, а для компонента будут созданы и применены необходимые системные переменные прозрачности.`}),`
`,c.jsx(n.h2,{id:`доступные-базовые-миксины`,children:`Доступные базовые миксины`}),`
`,c.jsx(n.p,{children:`Ключевые миксины, работающие по идентичному принципу. Все эти миксины принимают общие параметры (значение цвета и прозрачность), которые подробно описаны ниже:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`color()`}),` — для цвета текста (`,c.jsx(n.code,{children:`color`}),`). Системная переменная: `,c.jsx(n.code,{children:`--sys-color`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`backgroundColor()`}),` — для цвета фона (`,c.jsx(n.code,{children:`background-color`}),`). Системная переменная: `,c.jsx(n.code,{children:`--sys-background`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`borderColor()`}),` — для обводки границ (`,c.jsx(n.code,{children:`border-color`}),`). Системная переменная: `,c.jsx(n.code,{children:`--sys-border`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outlineColor()`}),` — для цвета внешнего контура (`,c.jsx(n.code,{children:`outline-color`}),`). Системная переменная: `,c.jsx(n.code,{children:`--sys-outline`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fill()`}),` — для заливки векторных элементов (`,c.jsx(n.code,{children:`fill`}),`). Системная переменная: `,c.jsx(n.code,{children:`--sys-fill`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stroke()`}),` — для обводки векторных элементов (`,c.jsx(n.code,{children:`stroke`}),`). Системная переменная: `,c.jsx(n.code,{children:`--sys-stroke`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`gradient()`}),` — для сплошного цвета, применяемого к свойствам, ожидающим изображение (`,c.jsx(n.code,{children:`background-image`}),`). Системная переменная: `,c.jsx(n.code,{children:`--sys-gradient`}),`.`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`параметр-color`,children:[`Параметр `,c.jsx(n.code,{children:`$color`})]}),`
`,c.jsx(n.p,{children:`Все эти миксины принимают цвет в качестве первого параметра, который может быть одним из трех типов:`}),`
`,c.jsx(n.h4,{id:`1-явный-цвет-hex-rgb-или-css-переменная`,children:`1. Явный цвет (HEX, RGB или CSS переменная)`}),`
`,c.jsxs(n.p,{children:[`Чаще всего вы будете передавать цвет из нашей дизайн-системы, используя функцию `,c.jsx(n.code,{children:`styles.getColor('название-цвета')`}),`, базовые HEX-значения или пользовательскую CSS переменную `,c.jsx(n.code,{children:`var(--my-color)`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.card {
  @include styles.backgroundColor(styles.getColor('surface'));
  @include styles.color(#333333);
}
`})}),`
`,c.jsxs(n.h4,{id:`2-специальное-значение-as-color`,children:[`2. Специальное значение `,c.jsx(n.code,{children:`'as-color'`})]}),`
`,c.jsxs(n.p,{children:[`Что делать, если вам нужно, чтобы цвет границы, контура или фона точно совпадал с текущим системным цветом текста (`,c.jsx(n.code,{children:`--sys-color`}),`)? Вы можете передать строку `,c.jsx(n.code,{children:`'as-color'`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.button-outline {
  // Текст становится синим
  @include styles.color(styles.getColor('primary'));
  
  // Рамка автоматически подхватит синий цвет из --sys-color
  @include styles.borderColor('as-color');
}
`})}),`
`,c.jsxs(n.p,{children:[`Это мощный инструмент для создания компонентов, меняющих свой цвет целиком (текст + рамка + иконки) с помощью изменения всего одной переменной `,c.jsx(n.code,{children:`--sys-color`}),`.`]}),`
`,c.jsxs(n.h4,{id:`3-специальное-значение-init`,children:[`3. Специальное значение `,c.jsx(n.code,{children:`'init'`})]}),`
`,c.jsxs(n.p,{children:[`Передача `,c.jsx(n.code,{children:`'init'`}),` применяется при необходимости `,c.jsx(n.strong,{children:`форсированного обновления`}),` свойства без изменения базового цвета. Например, если прозрачность (`,c.jsx(n.code,{children:`--sys-color-opacity`}),`) была изменена напрямую через CSS, и вы хотите, чтобы браузер повторно применил свойство `,c.jsx(n.code,{children:`color`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.text-reset {
  @include styles.color('init');
}
`})}),`
`,c.jsxs(n.h3,{id:`управление-прозрачностью-opacity`,children:[`Управление прозрачностью (`,c.jsx(n.code,{children:`$opacity`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Второй параметр миксинов — `,c.jsx(n.code,{children:`$opacity`}),`. Он позволяет управлять начальной прозрачностью элемента.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.text-faded {
  // Текст с прозрачностью 50%
  @include styles.color(#000000, 0.5);
}
`})}),`
`,c.jsxs(n.p,{children:[`Если передать `,c.jsx(n.code,{children:`null`}),` (или ничего не передавать), прозрачность будет сброшена до стандартной из системной переменной.
Вы также можете передать CSS переменную, если прозрачность должна динамически меняться:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.dynamic-fade {
  @include styles.backgroundColor(#ff0000, var(--custom-opacity));
}
`})}),`
`,c.jsxs(n.h2,{id:`работа-с-локальными-переменными-colorsys`,children:[`Работа с локальными переменными: `,c.jsx(n.code,{children:`colorSys`})]}),`
`,c.jsxs(n.p,{children:[`Иногда вам нужно сохранить цвет в переменной, но не применять его сразу к свойству (например, для передачи цвета дочернему компоненту). Для этого используйте миксин `,c.jsx(n.code,{children:`colorSys`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.parent {
  // Устанавливает --sys-color и --sys-color-opacity: 0.8
  @include styles.colorSys('color', #ff0000, 0.8);
}
`})}),`
`,c.jsxs(n.p,{children:[`Первый параметр — это «имя свойства», которое станет суффиксом в переменной `,c.jsx(n.code,{children:`--sys-[имя]`}),`. Затем этот цвет может быть применен в дочерних узлах через `,c.jsx(n.code,{children:`color('init')`}),` или считан в CSS `,c.jsx(n.code,{children:`rgba(var(--sys-color), 1)`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};