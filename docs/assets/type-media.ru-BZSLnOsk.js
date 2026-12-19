import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/properties/types/Адаптивность (media, container)`}),`
`,c.jsx(n.h1,{id:`адаптивность-media-container`,children:`Адаптивность (media, container)`}),`
`,c.jsxs(n.p,{children:[`Типы `,c.jsx(n.code,{children:`media`}),` и `,c.jsx(n.code,{children:`container`}),` управляют генерацией адаптивных правил (`,c.jsx(n.code,{children:`@media`}),` и `,c.jsx(n.code,{children:`@container`}),`). Они позволяют масштабировать интерфейс в зависимости от размеров вьюпорта или родительского блока.`]}),`
`,c.jsx(n.p,{children:`В системе выделяют четыре основных типа адаптивности, которые тесно интегрированы с точками останова (breakpoints) дизайна:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`media`}),`: Генерирует условие `,c.jsx(n.code,{children:`min-width`}),` (от указанной точки и выше). Если передать два значения через запятую (например, `,c.jsx(n.code,{children:`sm,md`}),`), будет сформирован диапазон `,c.jsx(n.code,{children:`(min-width: ...) and (max-width: ...)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`media-max`}),`: Генерирует условие `,c.jsx(n.code,{children:`max-width`}),`. Система автоматически вычитает `,c.jsx(n.code,{children:`1px`}),` из значения точки останова, чтобы исключить наложение стилей на границе.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`container`}),` / `,c.jsx(n.strong,{children:`container-max`}),`: Работают идентично медиа-запросам, но генерируют правила `,c.jsx(n.code,{children:`@container`}),`, позволяя элементу адаптироваться к размеру родителя. Требуют наличия `,c.jsx(n.code,{children:`container-type`}),` у родительского элемента.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Объявить адаптивный запрос можно через шорткат с разделителем `,c.jsx(n.code,{children:`|`}),` (например, `,c.jsx(n.code,{children:`media-max|md`}),`) или явно через свойство `,c.jsx(n.code,{children:`_type`}),`. В качестве значения (`,c.jsx(n.code,{children:`value`}),`) принимаются как ключи дизайна (sm, md, lg), так и конкретные значения (768px).`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Входная конфигурация (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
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
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ожидаемый результат генерации (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.card {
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
`,c.jsx(n.h3,{id:`групповое-формирование-media-group`,children:`Групповое формирование (Media Group)`}),`
`,c.jsxs(n.p,{children:[`Специальные типы `,c.jsx(n.code,{children:`media-group`}),`, `,c.jsx(n.code,{children:`media-max-group`}),`, `,c.jsx(n.code,{children:`container-group`}),` и `,c.jsx(n.code,{children:`container-max-group`}),` позволяют автоматически генерировать набор адаптивных правил для всех доступных точек останова (breakpoints), определенных в системе.`]}),`
`,c.jsx(n.p,{children:`Это избавляет от необходимости вручную прописывать каждый медиа-запрос, если логика адаптации одинакова для разных размеров, но должна быть инкапсулирована в отдельные селекторы.`}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Пример конфигурации (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "group|icon": {
      "_type": "media-group",
      "padding": "8px"
    }
  }
}
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Результат генерации (SCSS):`}),`
При использовании `,c.jsx(n.code,{children:`media-group`}),` система создаст вложенные классы для каждого брейкпоинта, добавляя суффикс (например, `,c.jsx(n.code,{children:`iconSm`}),`, `,c.jsx(n.code,{children:`iconMd`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.button {
  &--iconSm { @media (min-width: 640px) { padding: 8px; } }
  &--iconMd { @media (min-width: 768px) { padding: 8px; } }
  &--iconLg { @media (min-width: 1024px) { padding: 8px; } }
  // и так далее для всех точек останова...
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};