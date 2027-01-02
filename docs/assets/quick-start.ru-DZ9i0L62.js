import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/properties/1. Быстрый старт`}),`
`,c.jsx(t.h1,{id:`быстрый-старт`,children:`Быстрый старт`}),`
`,c.jsxs(t.p,{children:[`Данное руководство поможет вам быстро освоить работу с файлом `,c.jsx(t.code,{children:`properties.json`}),` на примере типичного UI-компонента. Файл является `,c.jsx(t.strong,{children:`единым источником истины`}),` — из него генерируются как стили (SCSS), так и программный интерфейс (TypeScript Props).`]}),`
`,c.jsx(t.h2,{id:`1-базовые-свойства-и-токены`,children:`1. Базовые свойства и токены`}),`
`,c.jsxs(t.p,{children:[`Вместо фиксированных значений (HEX, px) всегда используйте систему дизайн-токенов `,c.jsx(t.code,{children:`{sys...}`}),`. Это гарантирует поддержку тем и консистентность.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "padding": "{sys.spacing.md}",
  "background-color": "{sys.palette.surface}",
  "border-radius": "{sys.rounded.md}"
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Результат (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.component {
  padding: var(--sys-spacing-md);
  background-color: var(--sys-palette-surface);
  border-radius: var(--sys-rounded-md);
}
`})}),`
`,c.jsx(t.h2,{id:`2-состояния-states`,children:`2. Состояния (States)`}),`
`,c.jsx(t.p,{children:`Для описания интерактивности (hover, focus, active, disabled) используйте зарезервированные ключи.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "hover": {
    "background-color": "{sys.palette.surfaceVariant}"
  },
  "disabled": {
    "opacity": "{sys.opacity.disabled}",
    "cursor": "not-allowed"
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Результат (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.component {
  &:hover { background-color: var(--sys-palette-surfaceVariant); }
  &:disabled { 
    opacity: var(--sys-opacity-disabled);
    cursor: not-allowed;
  }
}
`})}),`
`,c.jsxs(t.h2,{id:`3-модификаторы-маркер-`,children:[`3. Модификаторы (Маркер `,c.jsx(t.code,{children:`~`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Чтобы создать вариацию компонента (например, `,c.jsx(t.code,{children:`primary`}),` или `,c.jsx(t.code,{children:`secondary`}),`), используйте префикс `,c.jsx(t.code,{children:`~`}),`. Такие ключи автоматически преобразуются в `,c.jsx(t.strong,{children:`Props`}),` во Vue/React и в BEM-модификаторы в CSS.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "~primary": {
    "color": "{sys.palette.onPrimary}",
    "background-color": "{sys.palette.primary}",
    "_default": true
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Результат (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.component {
  &--primary {
    color: var(--sys-palette-onPrimary);
    background-color: var(--sys-palette-primary);
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Результат (TypeScript Props):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`type PropsToken = {
  primary?: boolean // Генерируется автоматически
}
`})}),`
`,c.jsxs(t.h2,{id:`4-кастомные-переменные-_var`,children:[`4. Кастомные переменные (`,c.jsx(t.code,{children:`_var`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Если вам нужно, чтобы свойство было доступно как CSS-переменная для внешнего управления или использования в скриптах, добавьте флаг `,c.jsx(t.code,{children:`_var: true`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "height": {
    "value": "48px",
    "_var": true
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Результат (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.component {
  --component-height: 48px;
  height: var(--component-height);
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};