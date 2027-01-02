import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/properties/types/Свойство (property)`}),`
`,c.jsx(t.h1,{id:`свойство-property`,children:`Свойство (property)`}),`
`,c.jsxs(t.p,{children:[`Тип `,c.jsx(t.code,{children:`property`}),` — это базовый, фундаментальный тип генератора. Он предписывает компилятору собрать узел в стандартное CSS-свойство с его значением.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Автоопределение:`}),` Если вы не указываете `,c.jsx(t.code,{children:`_type`}),` явно и парсер не находит никаких алиасов-префиксов в имени узла, система `,c.jsx(t.strong,{children:`автоматически (по умолчанию)`}),` назначает узлу тип `,c.jsx(t.code,{children:`property`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`стандартное-объявление-неявное`,children:`Стандартное объявление (Неявное)`}),`
`,c.jsxs(t.p,{children:[`В 90% случаев тип `,c.jsx(t.code,{children:`property`}),` не нужно указывать руками. Если вы передаете простую пару ключ-значение (строку или число), движок самостоятельно сгенерирует CSS-свойство.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Входная конфигурация (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "padding": "12px 16px",
    "border-radius": "8px"
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ожидаемый результат генерации (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  padding: 12px 16px;
  border-radius: 8px;
}
`})}),`
`,c.jsxs(t.h2,{id:`развернутое-объявление-явный-тип-property`,children:[`Развернутое объявление (Явный тип `,c.jsx(t.code,{children:`property`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Явное указание типа требуется тогда, когда значение свойства — это сложный объект, и вам нужно использовать конфигурационные флаги компилятора (например, `,c.jsx(t.code,{children:`_var: true`}),` для создания переменной или `,c.jsx(t.code,{children:`_rename`}),` для подмены имени на выходе), но при этом вы хотите сохранить логику обычного CSS-свойства.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Входная конфигурация (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "custom-offset": {
      "_type": "property",
      "value": "24px",
      "_rename": "margin-bottom"
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ожидаемый результат генерации (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  margin-bottom: 24px;
}
`})}),`
`,c.jsxs(t.p,{children:[`Именно тип `,c.jsx(t.code,{children:`property`}),` лежит в основе всех стилей `,c.jsx(t.code,{children:`dxt-ui`}),`, формируя каркас CSS-выборок до применения продвинутой логики BEM, медиа-запросов и переменных.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};