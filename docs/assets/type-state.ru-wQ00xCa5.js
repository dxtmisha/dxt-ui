import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/properties/types/Состояние (state)`}),`
`,c.jsx(n.h1,{id:`состояние-state`,children:`Состояние (state)`}),`
`,c.jsxs(n.p,{children:[`Тип `,c.jsx(n.code,{children:`state`}),` предназначен для описания вариаций, интерактивных режимов или сеток модификаторов (например, размеров). Привязка этого типа предписывает компилятору сгенерировать класс-модификатор по методологии BEM (например, `,c.jsx(n.code,{children:`&--primary`}),` или составной `,c.jsx(n.code,{children:`&--size-sm`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Объявить состояние можно с помощью префикса `,c.jsx(n.code,{children:`~`}),` или явно через `,c.jsx(n.code,{children:`_type: "state"`}),`. В `,c.jsx(n.code,{children:`dxt-ui`}),` каждое объявленное состояние автоматически типизируется в `,c.jsx(n.code,{children:`props.ts`}),` и привязывается к реактивным свойствам Vue.`]}),`
`,c.jsx(n.p,{children:`В системе выделяют два основных подхода к формированию состояний:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Одиночное состояние:`}),` Используется для простых булевых флагов (например, `,c.jsx(n.code,{children:`~primary`}),`). Результирующий класс-модификатор строится напрямую (`,c.jsx(n.code,{children:`&--primary`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сгруппированные состояния:`}),` Используется для многозначных параметров (например, размерной сетки `,c.jsx(n.code,{children:`~size`}),`). Вложенные в него ключи образуют составные модификаторы (`,c.jsx(n.code,{children:`&--size-sm`}),`).`]}),`
`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Ключ `,c.jsx(n.code,{children:`_default`}),` определяет базовое значение свойства при инициализации компонента. Для булевых флагов задается значение `,c.jsx(n.code,{children:`true`}),`, а для сгруппированных параметров — строковой идентификатор активного узла (например, `,c.jsx(n.code,{children:`"md"`}),`). Компилятор автоматически транслирует это значение в файле `,c.jsx(n.code,{children:`props.ts`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Входная конфигурация (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "padding": "12px",
    
    "~primary": {                // Одиночное состояние (алиас ~)
      "background-color": "blue",
      "_default": true           // Булево значение по умолчанию
    },
    
    "disabled": {                // Явное объявление типа (state)
      "_type": "state",
      "opacity": "0.5"
    },
    
    "~size": {                   // Сгруппированные состояния
      "sm": { "height": "32px" },
      "md": { "height": "40px" },
      "_default": "md"           // Строковое значение по умолчанию
    }
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ожидаемый результат генерации (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.button {
  padding: 12px;

  &--primary { background-color: blue; }
  &--disabled { opacity: 0.5; }
  &--size-sm { height: 32px; }
  &--size-md { height: 40px; }
}
`})}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Интеграция с Vue (`,c.jsx(n.code,{children:`props.ts`}),` и `,c.jsx(n.code,{children:`Component.vue`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// --- props.ts ---
primary?: boolean
disabled?: boolean
size?: 'sm' | 'md'

// --- Component.vue (classes) ---
'd1-button--primary': props.primary,
'd1-button--disabled': props.disabled,
[\`d1-button--size--\${props.size}\`]: inArray(propsValues.size, props.size)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};