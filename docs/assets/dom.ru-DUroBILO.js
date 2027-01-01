import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/11. DOM и Элементы`}),`
`,c.jsx(r.h1,{id:`dom-и-элементы`,children:`DOM и Элементы`}),`
`,c.jsx(r.p,{children:`Набор утилит для упрощения работы с DOM-деревом. Включает методы для безопасного поиска элементов, динамического создания узлов с атрибутами, умного скролла и проверки состояния объектов в среде браузера.`}),`
`,c.jsx(r.h2,{id:`поиск-и-получение`,children:`Поиск и получение`}),`
`,c.jsx(r.p,{children:`Функции для извлечения элементов по селекторам или ссылкам с автоматической проверкой среды выполнения.`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`import { getElement, domQuerySelector } from '@dxtmisha/functional-basic'

// 1. Получение элемента по селектору или ссылке
const container = getElement('#app')

// 2. Безопасный поиск элемента по CSS-селектору
const button = domQuerySelector('.btn-submit')
`})}),`
`,c.jsx(r.h2,{id:`создание-и-атрибуты`,children:`Создание и атрибуты`}),`
`,c.jsx(r.p,{children:`Удобный способ генерации HTML-структур и управления их свойствами без использования громоздкого нативного API.`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`import { createElement, setElementItem } from '@dxtmisha/functional-basic'

// 1. Создание элемента div внутри #app с атрибутами
const el = createElement(document.getElementById('app'), 'div', {
  className: 'p-4 active',
  innerHTML: '<span>Hello World</span>',
  id: 'dynamic-node'
})

// 2. Установка/обновление свойств элемента
setElementItem(el, 'title', 'Подсказка при наведении')
`})}),`
`,c.jsx(r.h2,{id:`навигация-и-скролл`,children:`Навигация и скролл`}),`
`,c.jsx(r.p,{children:`Утилиты для управления прокруткой контейнеров и обеспечения видимости элементов.`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`import { goScrollTo, goScrollSmooth } from '@dxtmisha/functional-basic'

const list = getElement('.scroll-container')
const item = getElement('.target-item')

// 1. Прокрутка контейнера к конкретному элементу
goScrollTo(list, item, 'smooth')

// 2. Плавный скролл страницы к элементу
goScrollSmooth(item)
`})}),`
`,c.jsx(r.h2,{id:`проверки-состояния`,children:`Проверки состояния`}),`
`,c.jsx(r.p,{children:`Вспомогательные функции для определения типов элементов и их наличия в текущем документе.`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`import { isAutofillElement, isAutofillEvent, isInDom, isElementVisible, isInput } from '@dxtmisha/functional-basic'

// 1. Проверка, примонтирован ли элемент к DOM
if (isInDom(el)) {
  console.log('Элемент находится в дереве DOM')
}

// 2. Проверка, является ли элемент видимым (не скрыт через CSS)
if (isElementVisible(el)) {
  console.log('Элемент виден пользователю')
}

// 3. Проверка, является ли узел полем ввода
if (isInput(el)) {
  el.focus()
}

// 4. Проверка, применено ли к элементу автозаполнение браузера
if (isAutofillElement(el)) {
  console.log('Активно автозаполнение браузера')
}

// 5. Проверка, вызвано ли событие input автозаполнением браузера
el.addEventListener('input', (event) => {
  if (isAutofillEvent(event)) {
    console.log('Событие автозаполнения')
  }
})
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};