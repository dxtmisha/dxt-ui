import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/properties/types/Псевдоклассы и псевдоэлементы (selector, virtual)`}),`
`,c.jsx(n.h1,{id:`псевдоклассы-и-псевдоэлементы-selector-virtual`,children:`Псевдоклассы и псевдоэлементы (selector, virtual)`}),`
`,c.jsxs(n.p,{children:[`Структурные типы `,c.jsx(n.code,{children:`selector`}),` и `,c.jsx(n.code,{children:`virtual`}),` предназначены для стилизации нативных состояний и элементов в браузере (соответственно, псевдоклассов `,c.jsx(n.code,{children:`:hover`}),`, `,c.jsx(n.code,{children:`:focus`}),` и псевдоэлементов `,c.jsx(n.code,{children:`::before`}),`, `,c.jsx(n.code,{children:`::after`}),`). Компилятор привязывает эти стили к родительскому блоку с использованием базового синтаксиса SCSS (`,c.jsx(n.code,{children:`&:`}),` и `,c.jsx(n.code,{children:`&::`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Объявить эти типы можно с помощью шорткатов `,c.jsx(n.code,{children:`:`}),` (для псевдоклассов) и `,c.jsx(n.code,{children:`::`}),` (для псевдоэлементов). Большинство стандартных браузерных ключей (таких как `,c.jsx(n.code,{children:`hover`}),`, `,c.jsx(n.code,{children:`active`}),`, `,c.jsx(n.code,{children:`before`}),`) также распознаются компилятором автоматически без явных префиксов.`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Входная конфигурация (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Для псевдоэлементов (`,c.jsx(n.code,{children:`virtual`}),`) компилятор автоматически генерирует базовое свойство `,c.jsx(n.code,{children:`content: ""`}),`, поэтому вручную прописывать его в конфигурации не нужно.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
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
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ожидаемый результат генерации (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.button {
  padding: 12px;

  &:hover { opacity: 0.8; }
  
  &::after {
    content: "";
    position: absolute;
    inset: 0;
  }
  
  &:active { transform: scale(0.95); }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};