import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Link from './D1Link.vue'
import { LinkWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import type { EventClickValue } from '@dxtmisha/constructor'
import type { LinkExpose } from '@dxtmisha/constructor/Link'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Link',
  component: D1Link,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: LinkWikiStorybook.getDescription()
      }
    }
  },
  argTypes: LinkWikiStorybook.getWiki(),
  args: LinkWikiStorybook.getValues()
} satisfies Meta<typeof D1Link>

export default meta

type Story = StoryObj<typeof meta>

export const Link: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Link },
    setup: () => ({ args }),
    template: `
      <div class="wiki-storybook-flex">
      <D1Link v-bind="args" label="Link" href="#example"/>
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-link')
    await expect(component).toBeInTheDocument()
    await expect(component?.tagName).toBe('A')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const LinkIcons: Story = {
  name: 'Иконки слева и справа',
  render: () => ({
    components: { D1Link },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Leading icon</div>
            <D1Link href="#leading" icon="arrow_back" label="Back"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Trailing icon</div>
            <D1Link href="#trailing" icon-trailing="arrow_forward" label="Continue"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Both icons</div>
            <D1Link href="#both" icon="home" icon-trailing="arrow_forward" label="Overview"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Icon only</div>
            <D1Link href="#icon-only" icon="home" aria-label="Go home"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-link')
    await expect(items.length).toBe(4)

    await expect(items[0]).toHaveClass('d1-link--icon')
    await expect(items[0].querySelector('.d1-link__icon')).toBeInTheDocument()
    await expect(items[0].querySelector('.d1-link__trailing')).toBeNull()

    await expect(items[1]).not.toHaveClass('d1-link--icon')
    await expect(items[1].querySelector('.d1-link__icon')).toBeNull()
    await expect(items[1].querySelector('.d1-link__trailing')).toBeInTheDocument()

    await expect(items[2]).toHaveClass('d1-link--icon')
    await expect(items[2].querySelector('.d1-link__icon')).toBeInTheDocument()
    await expect(items[2].querySelector('.d1-link__trailing')).toBeInTheDocument()

    await expect(items[3]).toHaveAttribute('aria-label', 'Go home')
    await expect(items[3].querySelector('.d1-link__label')).toBeNull()
  }
}
export const LinkEvents: Story = {
  name: 'События click и clickLite',
  render: () => ({
    components: { D1Link },
    setup() {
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
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1Link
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
      
    `
  }),
  play: async ({ canvasElement, step }) => {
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
  }
}
export const LinkExposeMethods: Story = {
  name: 'Экспортируемые методы (getValue, getDetail)',
  render: () => ({
    components: { D1Link },
    setup() {
      const linkReference = ref<LinkExpose>()
      const inspectedResult = ref('not-checked')
      const onInspect = () => {
        const value = linkReference.value?.getValue?.()
        const detail = linkReference.value?.getDetail?.()
        inspectedResult.value = String(value) + '|' + JSON.stringify(detail)
      }
      return { linkReference, inspectedResult, onInspect }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
            <D1Link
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
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const inspectButton = canvas.getByRole('button', { name: 'Read Expose' })

    await step('Call exposed getValue and getDetail', async () => {
      await userEvent.click(inspectButton)
      await expect(canvas.getByTestId('expose-output').textContent).toBe('guide-link|{"section":"docs"}')
    })
  }
}
export const LinkSlots: Story = {
  name: 'Настройка слота default',
  render: () => ({
    components: { D1Link },
    template: `
        
        <div class="wiki-storybook-flex">
          <D1Link href="#custom-slot" icon="star" icon-trailing="arrow_forward">
            <strong data-testid="custom-slot">Custom slotted link</strong>
          </D1Link>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const slotElement = canvas.getByTestId('custom-slot')
    await expect(slotElement).toBeInTheDocument()
    await expect(slotElement.textContent).toBe('Custom slotted link')
  }
}
export const LinkTestStates: Story = {
  name: 'Тест: Фокус, выбор, отключение, только для чтения и комбинированные состояния',
  render: () => ({
    components: { D1Link },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">focus</div>
            <D1Link focus href="#focus" label="Focus"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">selected</div>
            <D1Link selected href="#selected" label="Selected"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">disabled + href</div>
            <D1Link disabled href="#disabled" label="Disabled Link"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">readonly + href</div>
            <D1Link readonly href="#readonly" label="Readonly Link"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">disabled + selected</div>
            <D1Link disabled selected label="Disabled Selected"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">readonly (button role)</div>
            <D1Link readonly label="Readonly Action"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-link')
    await expect(items.length).toBe(6)

    await expect(items[0]).toHaveClass('d1-link--focus')
    await expect(items[0]).toHaveAttribute('href', '#focus')

    await expect(items[1]).toHaveClass('d1-link--selected')
    await expect(items[1]).toHaveAttribute('href', '#selected')

    await expect(items[2]).toHaveClass('d1-link--disabled')
    await expect(items[2]).not.toHaveAttribute('href')
    await expect(items[2]).toHaveAttribute('role', 'link')
    await expect(items[2]).toHaveAttribute('aria-disabled', 'true')
    await expect(items[2]).toHaveAttribute('tabindex', '-1')

    await expect(items[3]).toHaveClass('d1-link--readonly')
    await expect(items[3]).not.toHaveAttribute('href')
    await expect(items[3]).toHaveAttribute('role', 'link')
    await expect(items[3]).toHaveAttribute('aria-disabled', 'true')
    await expect(items[3]).toHaveAttribute('tabindex', '0')

    await expect(items[4]).toHaveClass('d1-link--disabled')
    await expect(items[4]).toHaveClass('d1-link--selected')
    await expect(items[4]).toHaveAttribute('role', 'button')
    await expect(items[4]).toHaveAttribute('aria-disabled', 'true')
    await expect(items[4]).toHaveAttribute('tabindex', '-1')

    await expect(items[5]).toHaveClass('d1-link--readonly')
    await expect(items[5]).toHaveAttribute('role', 'button')
    await expect(items[5]).toHaveAttribute('aria-disabled', 'true')
    await expect(items[5]).toHaveAttribute('tabindex', '0')
  }
}
export const LinkTestNavigationAndAria: Story = {
  name: 'Тест: href, to, роль кнопки, числовой 0 label/value, labelId, index и клавиша Space',
  render: () => ({
    components: { D1Link },
    setup() {
      const lastAction = ref('none')
      const onClickLite = (payload: EventClickValue) => {
        lastAction.value = String(payload.value)
      }
      return { lastAction, onClickLite }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label">native href</div>
              <D1Link label="Native" href="https://example.com" :value="0"/>
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label">router to</div>
              <D1Link label="Router" to="/guide"/>
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label">label=0 + index</div>
              <D1Link :label="0" label-id="link-zero-label" index="zero-index" @click-lite="onClickLite"/>
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label">ariaLabel</div>
              <D1Link href="#aria" icon="home" aria-label="Accessible home"/>
            </div>
          </div>
          <div class="wiki-storybook-card" data-testid="nav-output">{{ lastAction }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-link')
    await expect(items.length).toBe(4)

    await expect(items[0].tagName).toBe('A')
    await expect(items[0]).toHaveAttribute('href', 'https://example.com')
    await expect(items[0]).toHaveAttribute('data-value', '0')
    await expect(items[0]).not.toHaveAttribute('role')
    await expect(items[0]).not.toHaveAttribute('tabindex')

    await expect(items[1].tagName).toBe('A')
    await expect(items[1]).not.toHaveAttribute('role')
    await expect(items[1]).not.toHaveAttribute('tabindex')

    const zeroLabel = items[2].querySelector('.d1-link__label')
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
  }
}
export const LinkTestIconModifiers: Story = {
  name: 'Тест: Модификаторы иконок turn, hide, dir, palette, флаги trailing и iconAttrs',
  render: () => ({
    components: { D1Link },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">iconTurn + iconDir + iconPalette</div>
            <D1Link href="#mod-main" icon="arrow_back" icon-turn icon-dir icon-palette label="Main"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">iconHide + iconAttrs</div>
            <D1Link href="#mod-hide" icon="home" icon-hide :icon-attrs="{ 'data-custom': 'link-icon-attr' }" label="Hide"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">trailing-only flags</div>
            <D1Link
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
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-link')
    await expect(items.length).toBe(3)

    const firstIcon = items[0].querySelector('.d1-link__icon')
    await expect(firstIcon?.className).toContain('--turn')
    await expect(firstIcon?.className).toContain('--dir')
    await expect(firstIcon?.className).toContain('--asPalette')

    const secondIcon = items[1].querySelector('.d1-link__icon')
    await expect(secondIcon?.className).toContain('--hide')
    await expect(secondIcon).toHaveAttribute('data-custom', 'link-icon-attr')

    const thirdIcon = items[2].querySelector('.d1-link__icon')
    const thirdTrailing = items[2].querySelector('.d1-link__trailing')
    await expect(thirdIcon?.className).not.toContain('--turn')
    await expect(thirdIcon?.className).not.toContain('--dir')
    await expect(thirdTrailing?.className).toContain('--turn')
    await expect(thirdTrailing?.className).toContain('--dir')
    await expect(thirdTrailing?.className).toContain('--asPalette')
  }
}
// :story-items [!] System label / Системная метка
