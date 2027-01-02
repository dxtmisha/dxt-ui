import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Медиа и бинарные данные/resizeImageByMax - Изменение размера изображения по максимальной стороне`}),`
`,c.jsx(t.h1,{id:`resizeimagebymax`,children:c.jsx(t.code,{children:`resizeImageByMax`})}),`
`,c.jsx(t.p,{children:`Изменяет размер изображения пропорционально, чтобы оно вписывалось в заданные ограничения максимального размера (по ширине, высоте или автоматически по большей стороне). Возвращает Data URL с уменьшенным изображением в формате Base64.`}),`
`,c.jsx(t.p,{children:`Функция полезна для сжатия изображений на лету перед их отправкой на сервер.`}),`
`,c.jsxs(t.p,{children:[`Операция синхронна и требует загруженного изображения с известными естественными размерами. Она не ожидает загрузки строкового URL; незагруженные и неподдерживаемые входные значения дают `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image?: unknown`}),` — Загруженный элемент изображения или строковый источник; для неподдерживаемых значений возвращается `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxSize: number = 0`}),` — Максимальный допустимый размер в пикселях (для ширины или высоты). Неположительное значение отключает изменение размера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: ResizeImageByMaxType = 'auto'`}),` — Стратегия масштабирования: `,c.jsx(t.code,{children:`'auto'`}),`, `,c.jsx(t.code,{children:`'width'`}),`, или `,c.jsx(t.code,{children:`'height'`}),`. По умолчанию `,c.jsx(t.code,{children:`'auto'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`typeData?: string`}),` — Опциональный MIME-тип для результирующего Data URL (например, `,c.jsx(t.code,{children:`'image/jpeg'`}),`). По умолчанию `,c.jsx(t.code,{children:`'image/png'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`quality?: number`}),` — Опциональный коэффициент качества от 0 до 1 для форматов сжатия с потерями (`,c.jsx(t.code,{children:`'image/jpeg'`}),`, `,c.jsx(t.code,{children:`'image/webp'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string | undefined`}),` — Строка Data URL с изображением нового размера, или `,c.jsx(t.code,{children:`undefined`}),`, если изображение невозможно обработать или оно меньше/равно `,c.jsx(t.code,{children:`maxSize`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { resizeImageByMax } from '@dxtmisha/functional-basic'

const imgElement = document.querySelector('img')
if (imgElement) {
  const resizedDataUrl = resizeImageByMax(imgElement, 800)

  console.log(resizedDataUrl)
  // 'data:image/png;base64,iVBORw0KGgo...'
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};