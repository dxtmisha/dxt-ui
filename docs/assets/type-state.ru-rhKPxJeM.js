import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/properties/types/Состояние (state)`}),`
`,c.jsx(t.h1,{id:`состояние-state`,children:`Состояние (state)`}),`
`,c.jsxs(t.p,{children:[`Тип `,c.jsx(t.code,{children:`state`}),` предназначен для описания вариаций, интерактивных режимов или сеток модификаторов (например, размеров). Привязка этого типа предписывает компилятору сгенерировать класс-модификатор по методологии BEM (например, `,c.jsx(t.code,{children:`&--primary`}),` или составной `,c.jsx(t.code,{children:`&--size-sm`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Объявить состояние можно с помощью префикса `,c.jsx(t.code,{children:`~`}),` или явно через `,c.jsx(t.code,{children:`_type: "state"`}),`. В `,c.jsx(t.code,{children:`dxt-ui`}),` каждое объявленное состояние автоматически типизируется в `,c.jsx(t.code,{children:`props.ts`}),` и привязывается к реактивным свойствам Vue.`]}),`
`,c.jsx(t.p,{children:`В системе выделяют два основных подхода к формированию состояний:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Одиночное состояние:`}),` Используется для простых булевых флагов (например, `,c.jsx(t.code,{children:`~primary`}),`). Результирующий класс-модификатор строится напрямую (`,c.jsx(t.code,{children:`&--primary`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сгруппированные состояния:`}),` Используется для многозначных параметров (например, размерной сетки `,c.jsx(t.code,{children:`~size`}),`). Вложенные в него ключи образуют составные модификаторы (`,c.jsx(t.code,{children:`&--size-sm`}),`).`]}),`
`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Ключ `,c.jsx(t.code,{children:`_default`}),` определяет базовое значение свойства при инициализации компонента. Для булевых флагов задается значение `,c.jsx(t.code,{children:`true`}),`, а для сгруппированных параметров — строковой идентификатор активного узла (например, `,c.jsx(t.code,{children:`"md"`}),`). Компилятор автоматически транслирует это значение в файле `,c.jsx(t.code,{children:`props.ts`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Входная конфигурация (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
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
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ожидаемый результат генерации (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  padding: 12px;

  &--primary { background-color: blue; }
  &--disabled { opacity: 0.5; }
  &--size-sm { height: 32px; }
  &--size-md { height: 40px; }
}
`})}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Интеграция с Vue (`,c.jsx(t.code,{children:`props.ts`}),` и `,c.jsx(t.code,{children:`Component.vue`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// --- props.ts ---
primary?: boolean
disabled?: boolean
size?: 'sm' | 'md'

// --- Component.vue (classes) ---
'd1-button--primary': props.primary,
'd1-button--disabled': props.disabled,
[\`d1-button--size--\${props.size}\`]: inArray(propsValues.size, props.size)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};