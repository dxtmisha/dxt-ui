import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Медиа и бинарные данные/blobToBase64 - Преобразование Blob в Base64`}),`
`,l.jsx(t.h1,{id:`blobtobase64`,children:l.jsx(t.code,{children:`blobToBase64`})}),`
`,l.jsxs(t.p,{children:[`Асинхронная изоморфная утилита для преобразования бинарных объектов `,l.jsx(t.code,{children:`Blob`}),` или `,l.jsx(t.code,{children:`File`}),` в строки Base64 с поддержкой готовых Data URL и чистого содержимого Base64 в браузере и на сервере (SSR).`]}),`
`,l.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Двухдвижковая изоморфная архитектура`}),` — Автоматически определяет среду через `,l.jsx(t.code,{children:`isDomRuntime()`}),`: использует нативный браузерный `,l.jsx(t.code,{children:`FileReader`}),` на клиенте и Node.js `,l.jsx(t.code,{children:`Buffer`}),` вместе с `,l.jsx(t.code,{children:`blob.arrayBuffer()`}),` в среде SSR/сервера.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Гибкий формат вывода`}),` — По умолчанию формирует готовые RFC 2397 Data URL (например, `,l.jsx(t.code,{children:`data:image/png;base64,...`}),`) для привязки к атрибуту `,l.jsx(t.code,{children:`src`}),` изображений, либо возвращает чистый Base64 при флаге `,l.jsx(t.code,{children:`clean = true`}),` для отправки в JSON API.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Безопасная обработка пустых и null-значений`}),` — Корректно возвращает `,l.jsx(t.code,{children:`undefined`}),` для `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, пустых `,l.jsx(t.code,{children:`new Blob([])`}),` и срезов нулевой длины без выброса необработанных исключений.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Сохранение MIME-типа`}),` — Точно сохраняет оригинальный `,l.jsx(t.code,{children:`blob.type`}),` в схеме Data URL.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Поддержка Unicode и бинарных данных`}),` — Корректно кодирует любые символы UTF-8 (кириллица, вьетнамские диакритики, CJK, Emoji) и произвольные бинарные байтовые массивы без искажений.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Отказоустойчивость`}),` — Все операции обернуты в `,l.jsx(t.code,{children:`try...catch`}),`, защищая приложение от сбоев чтения поврежденных файлов или отсутствия глобальных интерфейсов.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`blob?: Blob | null`}),` — Объект `,l.jsx(t.code,{children:`Blob`}),` или `,l.jsx(t.code,{children:`File`}),` для преобразования. Возвращает `,l.jsx(t.code,{children:`undefined`}),`, если аргумент не передан или пуст.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`clean: boolean = false`}),` — Если `,l.jsx(t.code,{children:`true`}),`, удаляет префикс схемы Data URL (`,l.jsx(t.code,{children:`data:<mime>;base64,`}),`) и возвращает только строку Base64.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`Promise<string | undefined>`}),` — Промис, разрешающийся в строку Base64 / Data URL или `,l.jsx(t.code,{children:`undefined`}),`, если входные данные пусты или произошла ошибка чтения.`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { blobToBase64 } from '@dxtmisha/functional-basic'

// 1. Создание превью изображения для атрибута src (Data URL)
const fileInput = document.querySelector<HTMLInputElement>('#avatar')
const file = fileInput?.files?.[0]

const previewUrl = await blobToBase64(file)
if (previewUrl) {
// Готово для привязки к <img :src="previewUrl" />
console.log(previewUrl) // 'data:image/png;base64,iVBORw0KGgo...'
}

// 2. Чистая строка Base64 для отправки в REST API
const rawBase64 = await blobToBase64(file, true)
if (rawBase64) {
await fetch('/api/upload', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ fileData: rawBase64 })
})
}

// 3. Безопасность при передаче null или undefined
const emptyResult = await blobToBase64(null)
console.log(emptyResult) // undefined
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};