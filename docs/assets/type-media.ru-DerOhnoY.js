import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/properties/types/Адаптивность (media, container)`}),`
`,c.jsx(t.h1,{id:`адаптивность-media-container`,children:`Адаптивность (media, container)`}),`
`,c.jsxs(t.p,{children:[`Типы `,c.jsx(t.code,{children:`media`}),` и `,c.jsx(t.code,{children:`container`}),` управляют генерацией адаптивных правил (`,c.jsx(t.code,{children:`@media`}),` и `,c.jsx(t.code,{children:`@container`}),`). Они позволяют масштабировать интерфейс в зависимости от размеров вьюпорта или родительского блока.`]}),`
`,c.jsx(t.p,{children:`В системе выделяют четыре основных типа адаптивности, которые тесно интегрированы с точками останова (breakpoints) дизайна:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`media`}),`: Генерирует условие `,c.jsx(t.code,{children:`min-width`}),` (от указанной точки и выше). Если передать два значения через запятую (например, `,c.jsx(t.code,{children:`sm,md`}),`), будет сформирован диапазон `,c.jsx(t.code,{children:`(min-width: ...) and (max-width: ...)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`media-max`}),`: Генерирует условие `,c.jsx(t.code,{children:`max-width`}),`. Система автоматически вычитает `,c.jsx(t.code,{children:`1px`}),` из значения точки останова, чтобы исключить наложение стилей на границе.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`container`}),` / `,c.jsx(t.strong,{children:`container-max`}),`: Работают идентично медиа-запросам, но генерируют правила `,c.jsx(t.code,{children:`@container`}),`, позволяя элементу адаптироваться к размеру родителя. Требуют наличия `,c.jsx(t.code,{children:`container-type`}),` у родительского элемента.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Объявить адаптивный запрос можно через шорткат с разделителем `,c.jsx(t.code,{children:`|`}),` (например, `,c.jsx(t.code,{children:`media-max|md`}),`) или явно через свойство `,c.jsx(t.code,{children:`_type`}),`. В качестве значения (`,c.jsx(t.code,{children:`value`}),`) принимаются как ключи дизайна (sm, md, lg), так и конкретные значения (768px).`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Входная конфигурация (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "card": {
    "padding": "24px",
    
    "media-max|md": {            // Query по ширине экрана (media-max)
      "padding": "16px"
    },
    
    "mobile": {                  // Явное объявление типа (explicit)
      "_type": "container-max",  // Query по ширине родителя (container-max)
      "value": "400px",
      "padding": "8px"
    },
    
    "container-max|lg": {        // Шорткат для контейнера
       "padding": "20px"
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ожидаемый результат генерации (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.card {
  padding: 24px;

  @media (max-width: 960px) {    // media-max|md
    padding: 16px;
  }

  @container (max-width: 400px) { // _type: container-max
    padding: 8px;
  }
  
  @container (max-width: 1200px) { // container-max|lg
    padding: 20px;
  }
}
`})}),`
`,c.jsx(t.h3,{id:`групповое-формирование-media-group`,children:`Групповое формирование (Media Group)`}),`
`,c.jsxs(t.p,{children:[`Специальные типы `,c.jsx(t.code,{children:`media-group`}),`, `,c.jsx(t.code,{children:`media-max-group`}),`, `,c.jsx(t.code,{children:`container-group`}),` и `,c.jsx(t.code,{children:`container-max-group`}),` позволяют автоматически генерировать набор адаптивных правил для всех доступных точек останова (breakpoints), определенных в системе.`]}),`
`,c.jsx(t.p,{children:`Это избавляет от необходимости вручную прописывать каждый медиа-запрос, если логика адаптации одинакова для разных размеров, но должна быть инкапсулирована в отдельные селекторы.`}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Пример конфигурации (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "group|icon": {
      "_type": "media-group",
      "padding": "8px"
    }
  }
}
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Результат генерации (SCSS):`}),`
При использовании `,c.jsx(t.code,{children:`media-group`}),` система создаст вложенные классы для каждого брейкпоинта, добавляя суффикс (например, `,c.jsx(t.code,{children:`iconSm`}),`, `,c.jsx(t.code,{children:`iconMd`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  &--iconSm { @media (min-width: 640px) { padding: 8px; } }
  &--iconMd { @media (min-width: 768px) { padding: 8px; } }
  &--iconLg { @media (min-width: 1024px) { padding: 8px; } }
  // и так далее для всех точек останова...
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};