import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,d as r,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/wiki/styles/# Карточка demo`}),`
`,l.jsx(t.h1,{id:`карточка-demo`,children:`Карточка demo`}),`
`,l.jsxs(t.p,{children:[`Класс `,l.jsx(t.code,{children:`.wiki-storybook-card`}),` и его внутренние элементы предназначены для создания стандартных демонстрационных карточек компонентов с фиксированной шириной `,l.jsx(t.strong,{children:`320px`}),`.`]}),`
`,l.jsx(t.h2,{id:`структура-карточки`,children:`Структура карточки`}),`
`,l.jsx(t.p,{children:`Карточка состоит из нескольких именованных блоков:`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-card`}),`: Основная обертка с границей, скруглением и скрытием содержимого (`,l.jsx(t.code,{children:`overflow: hidden`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-card__image`}),`: Блок для фонового изображения с фиксированной высотой `,l.jsx(t.strong,{children:`128px`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-card__content`}),`: Область содержимого с вертикальным стеком и внутренними отступами `,l.jsx(t.strong,{children:`16px`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-card__label`}),`: Текст заголовка с размером шрифта `,l.jsx(t.strong,{children:`20px`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-card__information`}),`: Дополнительный текст для краткого описания.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-card__actions`}),`: Горизонтальный стек для кнопок в нижней части.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-card">
  <div class="wiki-storybook-card__image" style="background-image: ..."></div>
  <div class="wiki-storybook-card__content">
    <div class="wiki-storybook-card__label">Title</div>
    <div class="wiki-storybook-card__information">Description...</div>
    <div class="wiki-storybook-card__actions">
      <button class="wiki-storybook-button">Button</button>
    </div>
  </div>
</div>
`})}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-card`,children:[l.jsx(`div`,{class:`wiki-storybook-card__image`,style:{backgroundImage:`url(https://picsum.photos/320/128)`}}),l.jsxs(`div`,{class:`wiki-storybook-card__content`,children:[l.jsx(`div`,{class:`wiki-storybook-card__label`,children:`Заголовок карточки`}),l.jsx(`div`,{class:`wiki-storybook-card__information`,children:l.jsx(t.p,{children:`Описание или дополнительная информация о компоненте, которую нужно показать в этой карточке.`})}),l.jsxs(`div`,{class:`wiki-storybook-card__actions`,children:[l.jsx(`button`,{class:`wiki-storybook-button`,children:`Action 1`}),l.jsx(`button`,{class:`wiki-storybook-button`,children:`Action 2`})]})]})]})})]})}function c(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{c as default};