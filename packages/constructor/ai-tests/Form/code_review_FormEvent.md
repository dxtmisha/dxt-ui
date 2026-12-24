# FormEvent.ts

## 1. Оценка качества

**86 → 100/100 (Grade A)**. Исправлен `P1`-баг дублирования событий `onInput` / `update:modelValue` при всплытии DOM-события без изменения задуманной логики и публичного API. Открытых дефектов нет.

| Категория | Оценка |
| --- | --- |
| Архитектура и модульность | A |
| Зависимости и вызовы | A |
| Современные API | A |
| Проектирование | A |
| Безопасность | A |
| Доступность и ARIA | N/A |
| SSR и изоляция | A |
| Управление памятью | A |
| Ошибки и границы | A |
| Тесты | A (9/9 в FormEvent.test.ts + 4/4 в Form.test.ts) |
| Правила проекта | A |

## 2. Применённые исправления

- **P1 · `FormEvent.ts:18-19, 63-69` (`handledInputEvents`, `onInput`)** — добавлена дедупликация повторной обработки одного и того же экземпляра DOM `Event` через `protected readonly handledInputEvents = new WeakSet<Event>()`.
  ```ts
  if (event) {
    if (this.handledInputEvents.has(event)) {
      return
    }

    this.handledInputEvents.add(event)
  }
  ```
  - *Причина и трасса*: при вводе с клавиатуры в дочерний `D1Input` внутри `D1Form` `FieldEventInclude` вызывал `FormProvide.updateData(id, data, event)` -> `FormEvent.onInput(event)`, после чего тот же `InputEvent('input')` всплывал до `<form>` и повторно запускал `Form.binds.onInput(event)`, удваивая эмиссию `update:value`, `update:modelValue`, `input`, `inputLite`, `inputValues` (подтверждено в Chromium: 10 событий на 1 нажатие клавиши). `WeakSet<Event>` устраняет дублирование без утечек памяти и с сохранением прямой DOM-обработки в `native`-режиме.
  - Проверка: добавлены регрессионные тесты в `FormEvent.test.ts` (9/9) и `Form.test.ts` (4/4), `eslint`, `vue-tsc`.

## 3. Детальные замечания и баги

Открытых замечаний `P0`–`P3` нет.

- `onReset()` корректно вызывает `event?.preventDefault()`, сбрасывает значения, испускает `reset` и синхронизирует `onInput` / `onChange`.
