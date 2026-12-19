import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/11. DOM и Элементы`}),`
`,c.jsx(n.h1,{id:`dom-и-элементы`,children:`DOM и Элементы`}),`
`,c.jsx(n.p,{children:`Набор утилит для упрощения работы с DOM-деревом. Включает методы для безопасного поиска элементов, динамического создания узлов с атрибутами, умного скролла и проверки состояния объектов в среде браузера.`}),`
`,c.jsx(n.h2,{id:`поиск-и-получение`,children:`Поиск и получение`}),`
`,c.jsx(n.p,{children:`Функции для извлечения элементов по селекторам или ссылкам с автоматической проверкой среды выполнения.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { getElement, domQuerySelector } from '@dxtmisha/functional-basic'

// 1. Получение элемента по селектору или ссылке
const container = getElement('#app')

// 2. Безопасный поиск элемента по CSS-селектору
const button = domQuerySelector('.btn-submit')
`})}),`
`,c.jsx(n.h2,{id:`создание-и-атрибуты`,children:`Создание и атрибуты`}),`
`,c.jsx(n.p,{children:`Удобный способ генерации HTML-структур и управления их свойствами без использования громоздкого нативного API.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { createElement, setElementItem } from '@dxtmisha/functional-basic'

// 1. Создание элемента div внутри #app с атрибутами
const el = createElement(document.getElementById('app'), 'div', {
  className: 'p-4 active',
  innerHTML: '<span>Hello World</span>',
  id: 'dynamic-node'
})

// 2. Установка/обновление свойств элемента
setElementItem(el, 'title', 'Подсказка при наведении')
`})}),`
`,c.jsx(n.h2,{id:`навигация-и-скролл`,children:`Навигация и скролл`}),`
`,c.jsx(n.p,{children:`Утилиты для управления прокруткой контейнеров и обеспечения видимости элементов.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { goScrollTo, goScrollSmooth } from '@dxtmisha/functional-basic'

const list = getElement('.scroll-container')
const item = getElement('.target-item')

// 1. Прокрутка контейнера к конкретному элементу
goScrollTo(list, item, 'smooth')

// 2. Плавный скролл страницы к элементу
goScrollSmooth(item)
`})}),`
`,c.jsx(n.h2,{id:`проверки-состояния`,children:`Проверки состояния`}),`
`,c.jsx(n.p,{children:`Вспомогательные функции для определения типов элементов и их наличия в текущем документе.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { isAutofillElement, isAutofillEvent, isInDom, isElementVisible, isInput } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};