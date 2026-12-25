import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Link component properties
 *
 * Описания свойств компонента Link
 */
export const wikiDescriptionsLink: StorybookComponentsDescriptionItem = {
  name: 'Link',
  description: {
    en: 'A lightweight anchor link component that always renders an <a> element with optional leading and trailing icons, activity states, and accessibility.',
    ru: 'Лёгкий компонент ссылки, который всегда рендерит тег <a> с опциональными иконками слева и справа, состояниями активности и доступностью.'
  },
  possibilities: {
    en: [
      'always renders a semantic <a> tag for href links, router to navigation, or button-role actions',
      'leading (icon) and trailing (iconTrailing) icons with automatic LTR/RTL ordering and modifiers',
      'supports label prop, numeric 0 labels, labelId, and default slot content',
      'interaction states: focus, selected, readonly, and disabled with proper href and tabindex handling',
      'keyboard activation (Enter/Space) when acting as a button role without href/to',
      'click, clickLite, and clickTo events with exposed getValue() and getDetail() methods'
    ],
    ru: [
      'всегда рендерит семантический тег <a> для ссылок href, маршрутов to или действий с ролью кнопки',
      'ведущая (icon) и завершающая (iconTrailing) иконки с автоматическим порядком LTR/RTL и модификаторами',
      'поддержка свойства label, числовых меток 0, labelId и слота default',
      'состояния взаимодействия: focus, selected, readonly и disabled с корректной обработкой href и tabindex',
      'клавиатурная активация (Enter/Space) в роли кнопки без href/to',
      'события click, clickLite и clickTo и экспортируемые методы getValue() и getDetail()'
    ]
  },
  render: `
    <div class="wiki-storybook-flex">
      <DesignComponent v-bind="args" label="Link" href="#example"/>
    </div>
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
await expect(component?.tagName).toBe('A')
  `,
  import: [
    'import { ref } from \'vue\'',
    'import type { EventClickValue } from \'@dxtmisha/constructor\'',
    'import type { LinkExpose } from \'@dxtmisha/constructor/Link\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (Included in documentation.body/events/expose/slots)
    // =========================================================================
    {
      id: 'LinkIcons',
      name: {
        en: 'Leading and trailing icons',
        ru: 'Иконки слева и справа'
      },
      propsName: ['icon', 'iconTrailing', 'ariaLabel'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Leading icon</div>
            <DesignComponent href="#leading" icon="arrow_back" label="Back"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Trailing icon</div>
            <DesignComponent href="#trailing" icon-trailing="arrow_forward" label="Continue"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Both icons</div>
            <DesignComponent href="#both" icon="home" icon-trailing="arrow_forward" label="Overview"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Icon only</div>
            <DesignComponent href="#icon-only" icon="home" aria-label="Go home"/>
          </div>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll<HTMLElement>('.design-component')
await expect(items.length).toBe(4)

await expect(items[0]).toHaveClass('design-component--icon')
await expect(items[0].querySelector('.design-component__icon')).toBeInTheDocument()
await expect(items[0].querySelector('.design-component__trailing')).toBeNull()

await expect(items[1]).not.toHaveClass('design-component--icon')
await expect(items[1].querySelector('.design-component__icon')).toBeNull()
await expect(items[1].querySelector('.design-component__trailing')).toBeInTheDocument()

await expect(items[2]).toHaveClass('design-component--icon')
await expect(items[2].querySelector('.design-component__icon')).toBeInTheDocument()
await expect(items[2].querySelector('.design-component__trailing')).toBeInTheDocument()

await expect(items[3]).toHaveAttribute('aria-label', 'Go home')
await expect(items[3].querySelector('.design-component__label')).toBeNull()
      `
    },
    {
      id: 'LinkEvents',
      name: {
        en: 'Click and clickLite events',
        ru: 'События click и clickLite'
      },
      propsName: ['value', 'detail'],
      setup: `
      const lastEvent = ref('none')
      const clickCount = ref(0)
      const onClick = (_event: MouseEvent, payload: EventClickValue) => {
        clickCount.value += 1
        lastEvent.value = 'click:' + String(payload.value) + '#' + String(clickCount.value)
      }
      const onClickLite = (payload: EventClickValue) => {
        lastEvent.value = 'clickLite:' + String(payload.value) + ':' + JSON.stringify(payload.detail ?? {})
      }
      return { lastEvent, clickCount, onClick, onClickLite }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <DesignComponent
              label="Trigger action"
              icon-trailing="arrow_forward"
              value="open-details"
              :detail="{ source: 'card' }"
              @click="onClick"
              @click-lite="onClickLite"
            />
          </div>
          <div class="wiki-storybook-card">
            <div>Count: <span data-testid="click-count">{{ clickCount }}</span></div>
            <div>Last: <span data-testid="event-output">{{ lastEvent }}</span></div>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const actionLink = canvas.getByRole('button', { name: 'Trigger action' })

await step('Click button-role link and trigger via Enter', async () => {
  await userEvent.click(actionLink)
  await expect(canvas.getByTestId('click-count').textContent).toBe('1')
  await expect(canvas.getByTestId('event-output').textContent).toBe('clickLite:open-details:{"source":"card"}')

  actionLink.focus()
  await userEvent.keyboard('{Enter}')
  await expect(canvas.getByTestId('click-count').textContent).toBe('2')
})
      `
    },
    {
      id: 'LinkExposeMethods',
      name: {
        en: 'Exposed methods (getValue, getDetail)',
        ru: 'Экспортируемые методы (getValue, getDetail)'
      },
      propsName: ['value', 'detail'],
      setup: `
      const linkReference = ref<LinkExpose>()
      const inspectedResult = ref('not-checked')
      const onInspect = () => {
        const value = linkReference.value?.getValue?.()
        const detail = linkReference.value?.getDetail?.()
        inspectedResult.value = String(value) + '|' + JSON.stringify(detail)
      }
      return { linkReference, inspectedResult, onInspect }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
            <DesignComponent
              ref="linkReference"
              label="Inspected link"
              href="#inspected"
              value="guide-link"
              :detail="{ section: 'docs' }"
            />
            <button type="button" class="wiki-storybook-button" @click="onInspect">Read Expose</button>
          </div>
          <div class="wiki-storybook-card" data-testid="expose-output">{{ inspectedResult }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const inspectButton = canvas.getByRole('button', { name: 'Read Expose' })

await step('Call exposed getValue and getDetail', async () => {
  await userEvent.click(inspectButton)
  await expect(canvas.getByTestId('expose-output').textContent).toBe('guide-link|{"section":"docs"}')
})
      `
    },
    {
      id: 'LinkSlots',
      name: {
        en: 'Default slot customization',
        ru: 'Настройка слота default'
      },
      template: `
        <div class="wiki-storybook-flex">
          <DesignComponent href="#custom-slot" icon="star" icon-trailing="arrow_forward">
            <strong data-testid="custom-slot">Custom slotted link</strong>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const slotElement = canvas.getByTestId('custom-slot')
await expect(slotElement).toBeInTheDocument()
await expect(slotElement.textContent).toBe('Custom slotted link')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Prefixed with LinkTest... and "Test: " / "Тест: ")
    // ONLY for constructor-level props/behavior!
    // NEVER add Tier 2 stories to the documentation section below!
    // =========================================================================
    {
      id: 'LinkTestStates',
      name: {
        en: 'Test: Focus, selected, disabled, readonly and combined states',
        ru: 'Тест: Фокус, выбор, отключение, только для чтения и комбинированные состояния'
      },
      propsName: ['focus', 'selected', 'disabled', 'readonly', 'href'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">focus</div>
            <DesignComponent focus href="#focus" label="Focus"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">selected</div>
            <DesignComponent selected href="#selected" label="Selected"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">disabled + href</div>
            <DesignComponent disabled href="#disabled" label="Disabled Link"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">readonly + href</div>
            <DesignComponent readonly href="#readonly" label="Readonly Link"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">disabled + selected</div>
            <DesignComponent disabled selected label="Disabled Selected"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">readonly (button role)</div>
            <DesignComponent readonly label="Readonly Action"/>
          </div>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll<HTMLElement>('.design-component')
await expect(items.length).toBe(6)

await expect(items[0]).toHaveClass('design-component--focus')
await expect(items[0]).toHaveAttribute('href', '#focus')

await expect(items[1]).toHaveClass('design-component--selected')
await expect(items[1]).toHaveAttribute('href', '#selected')

await expect(items[2]).toHaveClass('design-component--disabled')
await expect(items[2]).not.toHaveAttribute('href')
await expect(items[2]).toHaveAttribute('role', 'link')
await expect(items[2]).toHaveAttribute('aria-disabled', 'true')
await expect(items[2]).toHaveAttribute('tabindex', '-1')

await expect(items[3]).toHaveClass('design-component--readonly')
await expect(items[3]).not.toHaveAttribute('href')
await expect(items[3]).toHaveAttribute('role', 'link')
await expect(items[3]).toHaveAttribute('aria-disabled', 'true')
await expect(items[3]).toHaveAttribute('tabindex', '0')

await expect(items[4]).toHaveClass('design-component--disabled')
await expect(items[4]).toHaveClass('design-component--selected')
await expect(items[4]).toHaveAttribute('role', 'button')
await expect(items[4]).toHaveAttribute('aria-disabled', 'true')
await expect(items[4]).toHaveAttribute('tabindex', '-1')

await expect(items[5]).toHaveClass('design-component--readonly')
await expect(items[5]).toHaveAttribute('role', 'button')
await expect(items[5]).toHaveAttribute('aria-disabled', 'true')
await expect(items[5]).toHaveAttribute('tabindex', '0')
      `
    },
    {
      id: 'LinkTestNavigationAndAria',
      name: {
        en: 'Test: href, to, button role, numeric 0 label/value, labelId, index and Space key',
        ru: 'Тест: href, to, роль кнопки, числовой 0 label/value, labelId, index и клавиша Space'
      },
      propsName: ['label', 'labelId', 'href', 'to', 'value', 'index', 'ariaLabel'],
      setup: `
      const lastAction = ref('none')
      const onClickLite = (payload: EventClickValue) => {
        lastAction.value = String(payload.value)
      }
      return { lastAction, onClickLite }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label">native href</div>
              <DesignComponent label="Native" href="https://example.com" :value="0"/>
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label">router to</div>
              <DesignComponent label="Router" to="/guide"/>
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label">label=0 + index</div>
              <DesignComponent :label="0" label-id="link-zero-label" index="zero-index" @click-lite="onClickLite"/>
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label">ariaLabel</div>
              <DesignComponent href="#aria" icon="home" aria-label="Accessible home"/>
            </div>
          </div>
          <div class="wiki-storybook-card" data-testid="nav-output">{{ lastAction }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const items = canvasElement.querySelectorAll<HTMLElement>('.design-component')
await expect(items.length).toBe(4)

await expect(items[0].tagName).toBe('A')
await expect(items[0]).toHaveAttribute('href', 'https://example.com')
await expect(items[0]).toHaveAttribute('data-value', '0')
await expect(items[0]).not.toHaveAttribute('role')
await expect(items[0]).not.toHaveAttribute('tabindex')

await expect(items[1].tagName).toBe('A')
await expect(items[1]).not.toHaveAttribute('role')
await expect(items[1]).not.toHaveAttribute('tabindex')

const zeroLabel = items[2].querySelector('.design-component__label')
await expect(zeroLabel).toHaveAttribute('id', 'link-zero-label')
await expect(zeroLabel?.textContent).toBe('0')
await expect(items[2]).toHaveAttribute('role', 'button')
await expect(items[2]).toHaveAttribute('tabindex', '0')

await expect(items[3]).toHaveAttribute('aria-label', 'Accessible home')

await step('Activate button-role link via Space key', async () => {
  items[2].focus()
  await userEvent.keyboard(' ')
  await expect(canvas.getByTestId('nav-output').textContent).toBe('zero-index')
})
      `
    },
    {
      id: 'LinkTestIconModifiers',
      name: {
        en: 'Test: Icon turn, hide, dir, palette, trailing-only flags and iconAttrs',
        ru: 'Тест: Модификаторы иконок turn, hide, dir, palette, флаги trailing и iconAttrs'
      },
      propsName: [
        'icon',
        'iconTrailing',
        'iconTurn',
        'iconHide',
        'iconDir',
        'iconPalette',
        'iconTrailingTurnOnly',
        'iconTrailingDirOnly',
        'iconTrailingPalette',
        'iconAttrs'
      ],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">iconTurn + iconDir + iconPalette</div>
            <DesignComponent href="#mod-main" icon="arrow_back" icon-turn icon-dir icon-palette label="Main"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">iconHide + iconAttrs</div>
            <DesignComponent href="#mod-hide" icon="home" icon-hide :icon-attrs="{ 'data-custom': 'link-icon-attr' }" label="Hide"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">trailing-only flags</div>
            <DesignComponent
              href="#mod-trailing"
              icon="home"
              icon-trailing="arrow_forward"
              icon-turn
              icon-dir
              icon-trailing-turn-only
              icon-trailing-dir-only
              icon-trailing-palette
              label="Trailing"
            />
          </div>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll<HTMLElement>('.design-component')
await expect(items.length).toBe(3)

const firstIcon = items[0].querySelector('.design-component__icon')
await expect(firstIcon?.className).toContain('--turn')
await expect(firstIcon?.className).toContain('--dir')
await expect(firstIcon?.className).toContain('--asPalette')

const secondIcon = items[1].querySelector('.design-component__icon')
await expect(secondIcon?.className).toContain('--hide')
await expect(secondIcon).toHaveAttribute('data-custom', 'link-icon-attr')

const thirdIcon = items[2].querySelector('.design-component__icon')
const thirdTrailing = items[2].querySelector('.design-component__trailing')
await expect(thirdIcon?.className).not.toContain('--turn')
await expect(thirdIcon?.className).not.toContain('--dir')
await expect(thirdTrailing?.className).toContain('--turn')
await expect(thirdTrailing?.className).toContain('--dir')
await expect(thirdTrailing?.className).toContain('--asPalette')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Link'} type={'link'}/>

<StorybookDescriptions componentName={'Link'} type={'icons'}/>
<Canvas of={Component.LinkIcons}/>
    `,
    events: `
<StorybookDescriptions componentName={'Event'} type={'click'}/>
<Canvas of={Component.LinkEvents}/>
    `,
    expose: `
<StorybookDescriptions componentName={'Expose'} type={'getValue'}/>
<StorybookDescriptions componentName={'Expose'} type={'getDetail'}/>
<Canvas of={Component.LinkExposeMethods}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<Canvas of={Component.LinkSlots}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args" label="Documentation" href="#docs" icon="home" icon-trailing="arrow_forward"/>
</div>
    `,
    description: 'Lightweight interactive anchor link component that always renders an <a> element with optional leading (icon) and trailing (iconTrailing) icons, label or default slot, activity states (focus, selected, readonly, disabled), href/to navigation, and click/clickLite/clickTo events.'
  }
}
