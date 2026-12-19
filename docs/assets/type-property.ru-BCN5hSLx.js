import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/properties/types/Свойство (property)`}),`
`,c.jsx(n.h1,{id:`свойство-property`,children:`Свойство (property)`}),`
`,c.jsxs(n.p,{children:[`Тип `,c.jsx(n.code,{children:`property`}),` — это базовый, фундаментальный тип генератора. Он предписывает компилятору собрать узел в стандартное CSS-свойство с его значением.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Автоопределение:`}),` Если вы не указываете `,c.jsx(n.code,{children:`_type`}),` явно и парсер не находит никаких алиасов-префиксов в имени узла, система `,c.jsx(n.strong,{children:`автоматически (по умолчанию)`}),` назначает узлу тип `,c.jsx(n.code,{children:`property`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`стандартное-объявление-неявное`,children:`Стандартное объявление (Неявное)`}),`
`,c.jsxs(n.p,{children:[`В 90% случаев тип `,c.jsx(n.code,{children:`property`}),` не нужно указывать руками. Если вы передаете простую пару ключ-значение (строку или число), движок самостоятельно сгенерирует CSS-свойство.`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Входная конфигурация (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "padding": "12px 16px",
    "border-radius": "8px"
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ожидаемый результат генерации (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.button {
  padding: 12px 16px;
  border-radius: 8px;
}
`})}),`
`,c.jsxs(n.h2,{id:`развернутое-объявление-явный-тип-property`,children:[`Развернутое объявление (Явный тип `,c.jsx(n.code,{children:`property`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Явное указание типа требуется тогда, когда значение свойства — это сложный объект, и вам нужно использовать конфигурационные флаги компилятора (например, `,c.jsx(n.code,{children:`_var: true`}),` для создания переменной или `,c.jsx(n.code,{children:`_rename`}),` для подмены имени на выходе), но при этом вы хотите сохранить логику обычного CSS-свойства.`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Входная конфигурация (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "custom-offset": {
      "_type": "property",
      "value": "24px",
      "_rename": "margin-bottom"
    }
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ожидаемый результат генерации (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.button {
  margin-bottom: 24px;
}
`})}),`
`,c.jsxs(n.p,{children:[`Именно тип `,c.jsx(n.code,{children:`property`}),` лежит в основе всех стилей `,c.jsx(n.code,{children:`dxt-ui`}),`, формируя каркас CSS-выборок до применения продвинутой логики BEM, медиа-запросов и переменных.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};