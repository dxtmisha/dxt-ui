import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Медиа и бинарные данные/resizeImageByMax - Изменение размера изображения по максимальной стороне`}),`
`,c.jsx(n.h1,{id:`resizeimagebymax`,children:c.jsx(n.code,{children:`resizeImageByMax`})}),`
`,c.jsx(n.p,{children:`Изменяет размер изображения пропорционально, чтобы оно вписывалось в заданные ограничения максимального размера (по ширине, высоте или автоматически по большей стороне). Возвращает Data URL с уменьшенным изображением в формате Base64.`}),`
`,c.jsx(n.p,{children:`Функция полезна для сжатия изображений на лету перед их отправкой на сервер.`}),`
`,c.jsxs(n.p,{children:[`Операция синхронна и требует загруженного изображения с известными естественными размерами. Она не ожидает загрузки строкового URL; незагруженные и неподдерживаемые входные значения дают `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image?: unknown`}),` — Загруженный элемент изображения или строковый источник; для неподдерживаемых значений возвращается `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxSize: number = 0`}),` — Максимальный допустимый размер в пикселях (для ширины или высоты). Неположительное значение отключает изменение размера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: ResizeImageByMaxType = 'auto'`}),` — Стратегия масштабирования: `,c.jsx(n.code,{children:`'auto'`}),`, `,c.jsx(n.code,{children:`'width'`}),`, или `,c.jsx(n.code,{children:`'height'`}),`. По умолчанию `,c.jsx(n.code,{children:`'auto'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`typeData?: string`}),` — Опциональный MIME-тип для результирующего Data URL (например, `,c.jsx(n.code,{children:`'image/jpeg'`}),`). По умолчанию `,c.jsx(n.code,{children:`'image/png'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`quality?: number`}),` — Опциональный коэффициент качества от 0 до 1 для форматов сжатия с потерями (`,c.jsx(n.code,{children:`'image/jpeg'`}),`, `,c.jsx(n.code,{children:`'image/webp'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string | undefined`}),` — Строка Data URL с изображением нового размера, или `,c.jsx(n.code,{children:`undefined`}),`, если изображение невозможно обработать или оно меньше/равно `,c.jsx(n.code,{children:`maxSize`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { resizeImageByMax } from '@dxtmisha/functional-basic'

const imgElement = document.querySelector('img')
if (imgElement) {
  const resizedDataUrl = resizeImageByMax(imgElement, 800)

  console.log(resizedDataUrl)
  // 'data:image/png;base64,iVBORw0KGgo...'
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};