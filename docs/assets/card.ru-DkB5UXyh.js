import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{d as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/wiki/styles/# Карточка demo`}),`
`,l.jsx(n.h1,{id:`карточка-demo`,children:`Карточка demo`}),`
`,l.jsxs(n.p,{children:[`Класс `,l.jsx(n.code,{children:`.wiki-storybook-card`}),` и его внутренние элементы предназначены для создания стандартных демонстрационных карточек компонентов с фиксированной шириной `,l.jsx(n.strong,{children:`320px`}),`.`]}),`
`,l.jsx(n.h2,{id:`структура-карточки`,children:`Структура карточки`}),`
`,l.jsx(n.p,{children:`Карточка состоит из нескольких именованных блоков:`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-card`}),`: Основная обертка с границей, скруглением и скрытием содержимого (`,l.jsx(n.code,{children:`overflow: hidden`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-card__image`}),`: Блок для фонового изображения с фиксированной высотой `,l.jsx(n.strong,{children:`128px`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-card__content`}),`: Область содержимого с вертикальным стеком и внутренними отступами `,l.jsx(n.strong,{children:`16px`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-card__label`}),`: Текст заголовка с размером шрифта `,l.jsx(n.strong,{children:`20px`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-card__information`}),`: Дополнительный текст для краткого описания.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-card__actions`}),`: Горизонтальный стек для кнопок в нижней части.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-card">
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
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-card`,children:[l.jsx(`div`,{class:`wiki-storybook-card__image`,style:{backgroundImage:`url(https://picsum.photos/320/128)`}}),l.jsxs(`div`,{class:`wiki-storybook-card__content`,children:[l.jsx(`div`,{class:`wiki-storybook-card__label`,children:`Заголовок карточки`}),l.jsx(`div`,{class:`wiki-storybook-card__information`,children:l.jsx(n.p,{children:`Описание или дополнительная информация о компоненте, которую нужно показать в этой карточке.`})}),l.jsxs(`div`,{class:`wiki-storybook-card__actions`,children:[l.jsx(`button`,{class:`wiki-storybook-button`,children:`Action 1`}),l.jsx(`button`,{class:`wiki-storybook-button`,children:`Action 2`})]})]})]})})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};