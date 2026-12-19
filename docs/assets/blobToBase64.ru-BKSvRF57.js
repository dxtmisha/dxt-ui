import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Медиа и бинарные данные/blobToBase64 - Преобразование Blob в Base64`}),`
`,l.jsx(n.h1,{id:`blobtobase64`,children:l.jsx(n.code,{children:`blobToBase64`})}),`
`,l.jsxs(n.p,{children:[`Асинхронная изоморфная утилита для преобразования бинарных объектов `,l.jsx(n.code,{children:`Blob`}),` или `,l.jsx(n.code,{children:`File`}),` в строки Base64 с поддержкой готовых Data URL и чистого содержимого Base64 в браузере и на сервере (SSR).`]}),`
`,l.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Двухдвижковая изоморфная архитектура`}),` — Автоматически определяет среду через `,l.jsx(n.code,{children:`isDomRuntime()`}),`: использует нативный браузерный `,l.jsx(n.code,{children:`FileReader`}),` на клиенте и Node.js `,l.jsx(n.code,{children:`Buffer`}),` вместе с `,l.jsx(n.code,{children:`blob.arrayBuffer()`}),` в среде SSR/сервера.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Гибкий формат вывода`}),` — По умолчанию формирует готовые RFC 2397 Data URL (например, `,l.jsx(n.code,{children:`data:image/png;base64,...`}),`) для привязки к атрибуту `,l.jsx(n.code,{children:`src`}),` изображений, либо возвращает чистый Base64 при флаге `,l.jsx(n.code,{children:`clean = true`}),` для отправки в JSON API.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Безопасная обработка пустых и null-значений`}),` — Корректно возвращает `,l.jsx(n.code,{children:`undefined`}),` для `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, пустых `,l.jsx(n.code,{children:`new Blob([])`}),` и срезов нулевой длины без выброса необработанных исключений.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Сохранение MIME-типа`}),` — Точно сохраняет оригинальный `,l.jsx(n.code,{children:`blob.type`}),` в схеме Data URL.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Поддержка Unicode и бинарных данных`}),` — Корректно кодирует любые символы UTF-8 (кириллица, вьетнамские диакритики, CJK, Emoji) и произвольные бинарные байтовые массивы без искажений.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Отказоустойчивость`}),` — Все операции обернуты в `,l.jsx(n.code,{children:`try...catch`}),`, защищая приложение от сбоев чтения поврежденных файлов или отсутствия глобальных интерфейсов.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`blob?: Blob | null`}),` — Объект `,l.jsx(n.code,{children:`Blob`}),` или `,l.jsx(n.code,{children:`File`}),` для преобразования. Возвращает `,l.jsx(n.code,{children:`undefined`}),`, если аргумент не передан или пуст.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`clean: boolean = false`}),` — Если `,l.jsx(n.code,{children:`true`}),`, удаляет префикс схемы Data URL (`,l.jsx(n.code,{children:`data:<mime>;base64,`}),`) и возвращает только строку Base64.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`Promise<string | undefined>`}),` — Промис, разрешающийся в строку Base64 / Data URL или `,l.jsx(n.code,{children:`undefined`}),`, если входные данные пусты или произошла ошибка чтения.`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};