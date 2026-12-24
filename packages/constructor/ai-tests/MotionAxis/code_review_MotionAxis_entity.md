# MotionAxis · ревью компонента

## 1. Итог и оценка

**64 → 76 → 79 → 100/100, A.** Исправлены потеря выбранного слота, конфликт осей D1 и отсутствие сокращения движения. Открытых P0/P1 нет. Гидратация с одинаковыми props подтверждена в трёх браузерах.

Проверена ревизия 8d3d7d7bd с локальной правкой. [MotionAxis](code_review_MotionAxis.md) получает выбранный ключ через modelSelected ?? selected. [MotionAxisSelected](code_review_MotionAxisSelected.md) передаёт изменения в ModelInclude. [MotionAxisGo](code_review_MotionAxisGo.md) определяет направление по [MotionAxisSlides](code_review_MotionAxisSlides.md). [MotionAxisStatus](code_review_MotionAxisStatus.md) координирует [предыдущий слайд](code_review_MotionAxisPrevious.md), [геометрию](code_review_MotionAxisStyles.md) и [обработчики DOM](code_review_MotionAxisElement.md). [MotionAxisDesign](code_review_MotionAxisDesign.md) формирует VNode. Tabs подключает компонент через [MotionAxisInclude](code_review_MotionAxisInclude.md) и [ComponentIncludeAbstract](code_review_ComponentIncludeAbstract.md).

Проверены index.ts, props.ts, basicTypes.ts, types.ts, properties.json, style.scss, обёртка D1, существующие материалы Storybook и вызов в TabsDesign.tsx:130. Ключи строковые, включая «0». Сигнатуры и документированный выбор по ключу сохраняются. Внутренних циклов импортов и небезопасной вставки HTML не обнаружено. Доступ к DOM при SSR проверен тестами. Варианты inDom удерживают неактивные узлы с display:none.

| Категория | Оценка |
|---|---|
| Архитектура и модульность | B |
| Зависимости и использование | A |
| Современные API | A |
| Проектирование класса | A |
| Безопасность | A |
| Доступность и ARIA | A |
| SSR и изоляция | A |
| Управление памятью | A |
| Ошибки и границы | A |
| Тесты | B |
| Правила проекта | A |

## 2. Внесённые исправления

**P1, синхронизация слотов.** MotionAxis.ts, строки 291–295. После выбора Beta кнопка Add Slide меняла модель на step-3. Наблюдатель selected вызывал MotionAxisGo.to до onUpdated. Поиск по старому списку возвращал −1, поэтому на экране оставалась Beta. Теперь уже созданный список обновляется перед поиском.

```diff
 if (this.props.direction === 'auto') {
+  this.instances.slides?.update()
   this.i('go').to(selected)
```

Новый интеграционный тест до исправления получал Slide 2 вместо Slide 4. После правки прошли 177 тестов. В трёх браузерах подтверждена цепочка Beta → Step 3 → Step 4 → Alpha. [До](screenshots/TC-INT-007-chromium.png) · [После](screenshots/TC-INT-007-retest-chromium.png)

Из packages/constructor выполнены Vitest 5.1.2 по MotionAxis, Tabs и ComponentIncludeAbstract (18 файлов), ESLint по MotionAxis и ComponentIncludeAbstract, vue-tsc --noEmit -p tsconfig.app.json. Ошибок нет. Существующие тесты дизайна задают только базовый класс, поэтому конфликт с генерируемыми классами проверен на реальной обёртке.

**P1 · Одновременные оси в D1, исправлено.** При `to('slide2') → top('slide1')` конструктор выбирал Y, а обёртка добавляла X из props. Оба класса попадали в DOM. Теперь `"_class": false` у `~axis` и `~direction` отключает привязку в classesToken. Типы, варианты и значения по умолчанию сохраняются. Классы задаёт конструктор. В трёх движках смещение по X изменилось с −128 до 0 px, по Y осталось −128 px. [Проверены все 81 сочетание](modifiers.json).

```diff
- d1-motionAxis--axis--y d1-motionAxis--axis--x
+ d1-motionAxis--axis--y
```

**P1 · Уменьшение движения, исправлено.** В style.scss добавлено правило ui.mediaPrefersReducedMotion с длительностью и задержкой 0.1 мс для контейнера, предыдущего и активного слайдов. По аналогии с MotionTransform и Window сохранены CSS-переходы, от которых зависит transitionend. Все 27 переходов в трёх браузерах завершились через transitionend за 26–82 мс с учётом подготовки. start/end по одному, предыдущий слайд удалён, блокировка снята. Обычный переход длится 300 мс. Повторно прошли 238 тестов, ESLint и vue-tsc. [Замеры](reduced-motion.json).

**P1 · Очистка модели, исправлено при регрессии.** В Two-Way Binding выбрать next или back, затем slide2 и Clear v-model. В трёх браузерах активный слайд исчезал. MotionAxis.ts:274–300 восстанавливает предыдущий ключ при ленивой инициализации, затем передавал undefined в MotionAxisStatus.set. В MotionAxisStatus.ts:163–165 вызов setFlash(undefined) очищал active. Теперь проверка selected !== undefined после восстановления предыдущего ключа исключает пустой переход. Три новых интеграционных теста проверяют сохранение единственного активного слайда без лишних событий. До правки два теста падали, после исправления прошли все три. [Воспроизведение и замеры](test-report.md).

## 3. Результаты проверки

Регрессия 24.12.2026. Повторно проверены публичная навигация, DOM, классы D1, очистка модели, жизненный цикл, SSR, динамические слоты и интеграция с Tabs. Прошли 241 тест конструктора и потребителей, 111 тестов генератора, ESLint, vue-tsc для constructor и demo, сборка wiki. Пройдены 81/81 сочетаний методов и осей, 9/9 проверок очистки модели, 27/27 коротких переходов. В WebKit осталось ограничение клавиатурного сценария TC-A11Y-001. Открытых P0/P1 нет.

**Подтверждённое поведение.** После очистки внешнего значения сохраняется последний активный слайд при auto, next и back. Если при первом рендере ключ отсутствует, выбор начинается с первого заданного корректного ключа.

[Браузерные измерения и воспроизведение](test-report.md)
