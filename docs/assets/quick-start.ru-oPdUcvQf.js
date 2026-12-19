import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/properties/1. Быстрый старт`}),`
`,c.jsx(n.h1,{id:`быстрый-старт`,children:`Быстрый старт`}),`
`,c.jsxs(n.p,{children:[`Данное руководство поможет вам быстро освоить работу с файлом `,c.jsx(n.code,{children:`properties.json`}),` на примере типичного UI-компонента. Файл является `,c.jsx(n.strong,{children:`единым источником истины`}),` — из него генерируются как стили (SCSS), так и программный интерфейс (TypeScript Props).`]}),`
`,c.jsx(n.h2,{id:`1-базовые-свойства-и-токены`,children:`1. Базовые свойства и токены`}),`
`,c.jsxs(n.p,{children:[`Вместо фиксированных значений (HEX, px) всегда используйте систему дизайн-токенов `,c.jsx(n.code,{children:`{sys...}`}),`. Это гарантирует поддержку тем и консистентность.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "padding": "{sys.spacing.md}",
  "background-color": "{sys.palette.surface}",
  "border-radius": "{sys.rounded.md}"
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Результат (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.component {
  padding: var(--sys-spacing-md);
  background-color: var(--sys-palette-surface);
  border-radius: var(--sys-rounded-md);
}
`})}),`
`,c.jsx(n.h2,{id:`2-состояния-states`,children:`2. Состояния (States)`}),`
`,c.jsx(n.p,{children:`Для описания интерактивности (hover, focus, active, disabled) используйте зарезервированные ключи.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "hover": {
    "background-color": "{sys.palette.surfaceVariant}"
  },
  "disabled": {
    "opacity": "{sys.opacity.disabled}",
    "cursor": "not-allowed"
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Результат (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.component {
  &:hover { background-color: var(--sys-palette-surfaceVariant); }
  &:disabled { 
    opacity: var(--sys-opacity-disabled);
    cursor: not-allowed;
  }
}
`})}),`
`,c.jsxs(n.h2,{id:`3-модификаторы-маркер-`,children:[`3. Модификаторы (Маркер `,c.jsx(n.code,{children:`~`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Чтобы создать вариацию компонента (например, `,c.jsx(n.code,{children:`primary`}),` или `,c.jsx(n.code,{children:`secondary`}),`), используйте префикс `,c.jsx(n.code,{children:`~`}),`. Такие ключи автоматически преобразуются в `,c.jsx(n.strong,{children:`Props`}),` во Vue/React и в BEM-модификаторы в CSS.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "~primary": {
    "color": "{sys.palette.onPrimary}",
    "background-color": "{sys.palette.primary}",
    "_default": true
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Результат (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.component {
  &--primary {
    color: var(--sys-palette-onPrimary);
    background-color: var(--sys-palette-primary);
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Результат (TypeScript Props):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`type PropsToken = {
  primary?: boolean // Генерируется автоматически
}
`})}),`
`,c.jsxs(n.h2,{id:`4-кастомные-переменные-_var`,children:[`4. Кастомные переменные (`,c.jsx(n.code,{children:`_var`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Если вам нужно, чтобы свойство было доступно как CSS-переменная для внешнего управления или использования в скриптах, добавьте флаг `,c.jsx(n.code,{children:`_var: true`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "height": {
    "value": "48px",
    "_var": true
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Результат (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.component {
  --component-height: 48px;
  height: var(--component-height);
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};