import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/properties/types/Псевдоклассы и псевдоэлементы (selector, virtual)`}),`
`,c.jsx(t.h1,{id:`псевдоклассы-и-псевдоэлементы-selector-virtual`,children:`Псевдоклассы и псевдоэлементы (selector, virtual)`}),`
`,c.jsxs(t.p,{children:[`Структурные типы `,c.jsx(t.code,{children:`selector`}),` и `,c.jsx(t.code,{children:`virtual`}),` предназначены для стилизации нативных состояний и элементов в браузере (соответственно, псевдоклассов `,c.jsx(t.code,{children:`:hover`}),`, `,c.jsx(t.code,{children:`:focus`}),` и псевдоэлементов `,c.jsx(t.code,{children:`::before`}),`, `,c.jsx(t.code,{children:`::after`}),`). Компилятор привязывает эти стили к родительскому блоку с использованием базового синтаксиса SCSS (`,c.jsx(t.code,{children:`&:`}),` и `,c.jsx(t.code,{children:`&::`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Объявить эти типы можно с помощью шорткатов `,c.jsx(t.code,{children:`:`}),` (для псевдоклассов) и `,c.jsx(t.code,{children:`::`}),` (для псевдоэлементов). Большинство стандартных браузерных ключей (таких как `,c.jsx(t.code,{children:`hover`}),`, `,c.jsx(t.code,{children:`active`}),`, `,c.jsx(t.code,{children:`before`}),`) также распознаются компилятором автоматически без явных префиксов.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Входная конфигурация (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Для псевдоэлементов (`,c.jsx(t.code,{children:`virtual`}),`) компилятор автоматически генерирует базовое свойство `,c.jsx(t.code,{children:`content: ""`}),`, поэтому вручную прописывать его в конфигурации не нужно.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "padding": "12px",
    
    ":hover": {                  // Явный псевдокласс (selector, префикс :)
      "opacity": "0.8"
    },
    
    "::after": {                 // Явный псевдоэлемент (virtual, префикс ::)
      "position": "absolute",
      "inset": "0"
    },
    
    "active": {                  // Неявное объявление (определяется автоматически)
      "transform": "scale(0.95)"
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ожидаемый результат генерации (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  padding: 12px;

  &:hover { opacity: 0.8; }
  
  &::after {
    content: "";
    position: absolute;
    inset: 0;
  }
  
  &:active { transform: scale(0.95); }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};