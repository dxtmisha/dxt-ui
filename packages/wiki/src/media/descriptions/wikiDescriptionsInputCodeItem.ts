import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for InputCodeItem component
 *
 * Описания свойств компонента InputCodeItem
 */
export const wikiDescriptionsInputCodeItem: StorybookComponentsDescriptionItem = {
  name: 'InputCodeItem',
  description: {
    en: 'An individual input field cell representing a single character or digit within a verification code sequence',
    ru: 'Отдельная ячейка ввода, представляющая собой один символ или цифру в составе проверочного кода'
  },
  possibilities: {
    en: [
      'represents a single digit/character entry field',
      'custom RegExp character validation (match property)',
      'keystroke intercepting and focus routing (arrows, backspace)',
      'character hiding support (hide property for PINs)'
    ],
    ru: [
      'представляет поле ввода для одного символа/цифры',
      'пользовательская проверка символа с помощью RegExp (свойство match)',
      'перехват нажатий клавиш и перенаправление фокуса (стрелки, backspace)',
      'поддержка скрытия символов (свойство hide для PIN-кодов)'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { InputCodeItemExpose } from \'@dxtmisha/constructor/InputCodeItem\''
  ],
  render: `
    <DesignComponent v-bind="args" :index="args.index ?? 0" :text-symbol="args.textSymbol || 'Digit [index]'"/>
  `,
  play: `
const canvas = within(canvasElement)
const input = canvas.getByRole('textbox', { name: 'Digit 1' })
await expect(input.tagName).toBe('INPUT')
await expect(input.parentElement?.tagName).toBe('DIV')
await expect(input.parentElement).toHaveClass('design-component')
await expect(input).toHaveClass('design-component__input')
await expect(input).toHaveAttribute('maxlength', '1')
await step('Enter a digit including zero', async () => {
  await userEvent.click(input)
  await userEvent.keyboard('0')
  await expect(input).toHaveValue('0')
})
  `,
  stories: [
    // Tier 1 — Documentation
    {
      id: 'InputCodeItemBasic',
      name: {
        en: 'Entry and validation states',
        ru: 'Ввод и состояния проверки'
      },
      template: `
        <div class="wiki-storybook-flex">
          <DesignComponent placeholder="0" :index="0" text-symbol="Digit [index]"/>
          <DesignComponent hide placeholder="1" :index="1" text-symbol="Digit [index]"/>
          <DesignComponent success placeholder="2" :index="2" text-symbol="Digit [index]"/>
          <DesignComponent error placeholder="3" :index="3" text-symbol="Digit [index]"/>
          <DesignComponent disabled placeholder="4" :index="4" text-symbol="Digit [index]"/>
        </div>
      `.trim(),
      play: `
const canvas = within(canvasElement)
const inputs = canvas.getAllByRole('textbox')
await expect(inputs).toHaveLength(5)
await expect(inputs[0]).toHaveAccessibleName('Digit 1')
await expect(inputs[0]).toHaveAttribute('placeholder', '0')
await expect(inputs[1]?.parentElement).toHaveClass('design-component--hide')
await expect(inputs[1]?.nextElementSibling?.tagName).toBe('SPAN')
await expect(inputs[1]?.nextElementSibling).toHaveClass('design-component__sub')
await expect(inputs[2]?.parentElement).toHaveClass('design-component--success')
await expect(inputs[3]?.parentElement).toHaveClass('design-component--error')
await expect(inputs[3]).toHaveAttribute('aria-invalid', 'true')
await expect(inputs[4]).toBeDisabled()
await expect(inputs[4]).toHaveAttribute('aria-disabled', 'true')
await expect(inputs[4]).not.toHaveAttribute('placeholder')
await step('Enter digits across the enabled cells', async () => {
  await userEvent.click(canvas.getByRole('textbox', { name: 'Digit 1' }))
  await userEvent.keyboard('0123')
  await expect(inputs.map(input => (input as HTMLInputElement).value)).toEqual(['0', '1', '2', '3', ''])
})
      `
    },
    {
      id: 'InputCodeItemEvents',
      name: {
        en: 'Keyboard navigation and events',
        ru: 'Навигация и события'
      },
      setup: `
      const events = ref<string[]>([])
      const onFocus = (index: InputCodeItemExpose['index']): void => {
        events.value.push('focus ' + index)
      }
      const onInput = (index: InputCodeItemExpose['index'], value: string): void => {
        events.value.push('input ' + index + ' ' + (value || 'empty'))
      }
      const onBackspace = (index: InputCodeItemExpose['index']): void => {
        events.value.push('backspace ' + index)
      }
      const onPaste = (index: InputCodeItemExpose['index'], value: string): void => {
        events.value.push('paste ' + index + ' ' + value)
      }
      return { events, onFocus, onInput, onBackspace, onPaste }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <DesignComponent
              v-for="index in [0, 1, 2]"
              :key="index"
              :index="index"
              text-symbol="Letter [index]"
              :match="/[A-Z]/"
              input-mode="text"
              @focus="onFocus"
              @input="onInput"
              @backspace="onBackspace"
              @paste="onPaste"
            />
          </div>
          <output class="wiki-storybook-card" data-testid="events">{{ events.slice(-6).join(' / ') }}</output>
        </div>
      `.trim(),
      play: `
const canvas = within(canvasElement)
const first = canvas.getByRole('textbox', { name: 'Letter 1' })
const second = canvas.getByRole('textbox', { name: 'Letter 2' })
const third = canvas.getByRole('textbox', { name: 'Letter 3' })
const events = canvas.getByTestId('events')
await step('Reject digits and move between letters', async () => {
  await userEvent.click(first)
  await expect(events).toHaveTextContent('focus 0')
  await userEvent.keyboard('1AB')
  await expect(first).toHaveValue('A')
  await expect(second).toHaveValue('B')
  await expect(third).toHaveFocus()
  await expect(events).toHaveTextContent('input 0 A / focus 1 / input 1 B / focus 2')
  await userEvent.keyboard('{ArrowLeft}{ArrowRight}')
  await expect(third).toHaveFocus()
})
await step('Backspace clears only the selected letter', async () => {
  await userEvent.keyboard('{ArrowLeft}')
  await expect(second).toHaveFocus()
  await userEvent.keyboard('{Backspace}')
  await expect(first).toHaveValue('A')
  await expect(second).toHaveValue('')
  await expect(first).toHaveFocus()
  await expect(events).toHaveTextContent('backspace 1 / input 1 empty / focus 0')
  await userEvent.keyboard('{ArrowRight}{Backspace}')
  await expect(first).toHaveFocus()
  await expect(first).toHaveValue('A')
  await expect(events).toHaveTextContent('focus 0 / focus 1 / focus 0')
})
await step('Forward the full clipboard text to the parent', async () => {
  await userEvent.paste('AB2')
  await waitFor(() => expect(events).toHaveTextContent('paste 0 AB2'))
  await expect(first).toHaveValue('A')
})
      `
    },
    {
      id: 'InputCodeItemMethods',
      name: {
        en: 'Read, set and focus a cell',
        ru: 'Чтение, запись и фокус'
      },
      setup: `
      const cell = ref<InputCodeItemExpose>()
      const result = ref('')
      const read = (): void => {
        result.value = String(cell.value?.index) + ' = ' + (cell.value?.getValue() || 'empty')
      }
      return { cell, result, read }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent ref="cell" :index="0" text-symbol="Digit [index]" :move="false"/>
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="cell?.set('0')">Set 0</button>
            <button class="wiki-storybook-button" type="button" @click="read">Read</button>
            <button class="wiki-storybook-button" type="button" @click="cell?.reset()">Reset</button>
            <button class="wiki-storybook-button" type="button" @click="cell?.setTabindex(-1)">Skip</button>
            <button class="wiki-storybook-button" type="button" @click="cell?.setTabindex('0')">Include</button>
            <button class="wiki-storybook-button" type="button" @click="cell?.setTabindex(undefined)">Default</button>
            <button class="wiki-storybook-button" type="button" @click="cell?.focusInput()">Focus</button>
          </div>
          <output class="wiki-storybook-card">{{ result }}</output>
        </div>
      `.trim(),
      play: `
const canvas = within(canvasElement)
const input = canvas.getByRole('textbox')
const click = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
await step('Read the index and value before and after reset', async () => {
  await click('Set 0')
  await expect(input).toHaveValue('0')
  await click('Read')
  await expect(canvas.getByRole('status')).toHaveTextContent('0 = 0')
  await click('Reset')
  await expect(input).toHaveValue('')
  await click('Read')
  await expect(canvas.getByRole('status')).toHaveTextContent('0 = empty')
})
await step('Override tab order and focus the native input', async () => {
  await click('Skip')
  await expect(input).toHaveAttribute('tabindex', '-1')
  await click('Include')
  await expect(input).toHaveAttribute('tabindex', '0')
  await click('Default')
  await expect(input).not.toHaveAttribute('tabindex')
  await click('Focus')
  await expect(input).toHaveFocus()
})
      `
    },
    {
      id: 'InputCodeItemSkeleton',
      name: {
        en: 'Loading a disabled cell',
        ru: 'Ячейка во время загрузки'
      },
      components: ['Skeleton'],
      setup: `
      const loading = ref(true)
      return { loading }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignSkeleton :active="loading">
            <DesignComponent is-skeleton :disabled="loading" :index="0" text-symbol="Digit [index]"/>
          </DesignSkeleton>
          <button type="button" class="wiki-storybook-button" @click="loading = !loading">Toggle loading</button>
        </div>
      `.trim(),
      play: `
const canvas = within(canvasElement)
const input = canvasElement.querySelector('input')!
const toggle = canvas.getByRole('button')
await step('Keep the same field when loading ends', async () => {
  await expect(input).toBeDisabled()
  await expect(input.parentElement?.className).toContain('skeleton__background')
  await userEvent.click(toggle)
  await waitFor(() => expect(input).toBeEnabled())
  await userEvent.click(input)
  await userEvent.keyboard('4')
  await expect(input).toHaveValue('4')
  await userEvent.click(toggle)
  await expect(input).toBeDisabled()
  await expect(input).toHaveValue('4')
})
      `
    },
    // Tier 2 — Constructor tests
    {
      id: 'InputCodeItemTestPropsAndExpose',
      name: {
        en: 'Test: Field attributes and index formats',
        ru: 'Тест: Атрибуты поля и форматы индекса'
      },
      setup: `
      const lastInput = ref('')
      const onInput = (index: InputCodeItemExpose['index'], value: string): void => {
        lastInput.value = index + '/' + value
      }
      return { lastInput, onInput }
      `,
      template: `
        <div class="wiki-storybook-flex">
          <DesignComponent @input="onInput"/>
          <DesignComponent
            index="A"
            name="otp"
            :text-symbol="() => 'Segment [index]'"
            autocomplete="off"
            placeholder="_"
            tabindex="-1"
            :move="false"
            :match="/[A-F]/g"
            input-mode="text"
            @input="onInput"
          />
          <DesignComponent index="2" :tabindex="0" text-symbol="Digit [index]" placeholder=""/>
          <output>{{ lastInput }}</output>
        </div>
      `.trim(),
      play: `
const canvas = within(canvasElement)
const first = canvas.getAllByRole('textbox')[0]!
const letter = canvas.getByRole('textbox', { name: 'Segment A' })
const digit = canvas.getByRole('textbox', { name: 'Digit 3' })
await expect(first).toHaveAttribute('name', 'item-code')
await expect(first).toHaveAttribute('autocomplete', 'one-time-code')
await expect(first).toHaveAttribute('inputmode', 'numeric')
await expect(first).toHaveAttribute('placeholder', ' ')
await expect(first).not.toHaveAttribute('data-code')
await expect(first).not.toHaveAttribute('aria-label')
await expect(letter).toHaveAttribute('data-code', 'A')
await expect(letter).toHaveAttribute('name', 'otp__A')
await expect(letter).toHaveAttribute('autocomplete', 'off')
await expect(letter).toHaveAttribute('placeholder', '_')
await expect(letter).toHaveAttribute('tabindex', '-1')
await expect(digit).toHaveAttribute('tabindex', '0')
await expect(digit).toHaveAttribute('placeholder', '')
await step('Use the fallback event index', async () => {
  await userEvent.click(first)
  await userEvent.keyboard('0')
  await expect(canvas.getByRole('status')).toHaveTextContent('none/0')
})
await step('Keep focus while deleting and matching characters repeatedly', async () => {
  await userEvent.click(letter)
  await userEvent.keyboard('GA')
  await expect(letter).toHaveValue('A')
  await expect(canvas.getByRole('status')).toHaveTextContent('A/A')
  await userEvent.keyboard('{Backspace}')
  await expect(letter).toHaveFocus()
  await expect(letter).toHaveValue('')
  await userEvent.keyboard('F{ArrowRight}')
  await expect(letter).toHaveFocus()
  await expect(letter).toHaveValue('F')
})
      `
    },
    {
      id: 'InputCodeItemTestComposition',
      name: {
        en: 'Test: Composition, cancellation and direct input',
        ru: 'Тест: Композиция, отмена и прямой ввод'
      },
      setup: `
      const inputs = ref<string[]>([])
      const pasted = ref('')
      const onInput = (index: InputCodeItemExpose['index'], value: string): void => {
        inputs.value.push(index + '/' + value)
      }
      const onPaste = (index: InputCodeItemExpose['index'], value: string): void => {
        pasted.value = index + '/' + value
      }
      return { inputs, pasted, onInput, onPaste }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            :index="0"
            :move="false"
            :match="/[a-zế]/"
            input-mode="text"
            text-symbol="Letter [index]"
            @input="onInput"
            @paste="onPaste"
          />
          <output data-testid="confirmed">{{ inputs.join(',') }}</output>
          <output data-testid="paste">{{ pasted }}</output>
        </div>
      `.trim(),
      play: `
const canvas = within(canvasElement)
const input = canvas.getByRole('textbox')
const confirmed = canvas.getByTestId('confirmed')
await step('Wait for the committed Vietnamese letter', async () => {
  await userEvent.click(input)
  await fireEvent.compositionStart(input)
  await fireEvent.input(input, { target: { value: 'e' }, isComposing: true })
  await fireEvent.keyDown(input, { key: 'Backspace', isComposing: true })
  await expect(confirmed).toBeEmptyDOMElement()
  await fireEvent.compositionEnd(input, { data: 'ế' })
  await fireEvent.input(input, { target: { value: 'ế' }, inputType: 'insertFromComposition' })
  await expect(input).toHaveValue('ế')
  await expect(confirmed).toHaveTextContent(/^0[/]ế$/)
})
await step('Restore the last character on cancellation or invalid direct input', async () => {
  await fireEvent.compositionStart(input)
  await fireEvent.input(input, { target: { value: 'x' }, isComposing: true })
  await fireEvent.compositionEnd(input, { data: '' })
  await expect(input).toHaveValue('ế')
  await fireEvent.input(input, { target: { value: '9' } })
  await expect(input).toHaveValue('ế')
  await fireEvent.input(input, { target: { value: 'ab' } })
  await expect(input).toHaveValue('ế')
  await expect(canvas.getByTestId('paste')).toHaveTextContent('0/ab')
  await expect(confirmed).toHaveTextContent(/^0[/]ế$/)
})
      `
    },
    {
      id: 'InputCodeItemTestModes',
      name: {
        en: 'Test: Keyboard hints and combined states',
        ru: 'Тест: Режимы клавиатуры и сочетания состояний'
      },
      template: `
        <div class="wiki-storybook-group">
          <DesignComponent
            v-for="mode in ['none', 'text', 'decimal', 'numeric', 'tel', 'search', 'email', 'url']"
            :key="mode"
            :index="mode"
            :input-mode="mode"
            :move="false"
            text-symbol="Mode [index]"
          />
          <DesignComponent :index="0" text-symbol="Locked [index]" disabled hide error placeholder="-"/>
          <DesignComponent :index="1" text-symbol="Valid [index]" success hide :move="false"/>
        </div>
      `.trim(),
      play: `
const canvas = within(canvasElement)
await step('The keyboard hint does not change the numeric filter', async () => {
  for (const mode of ['none', 'text', 'decimal', 'numeric', 'tel', 'search', 'email', 'url']) {
    const input = canvas.getByRole('textbox', { name: 'Mode ' + mode })
    await expect(input).toHaveAttribute('inputmode', mode)
    await userEvent.click(input)
    await userEvent.keyboard('x0')
    await expect(input).toHaveValue('0')
  }
})
await step('Check disabled, invalid and masked states together', async () => {
  const locked = canvas.getByRole('textbox', { name: 'Locked 1' })
  const valid = canvas.getByRole('textbox', { name: 'Valid 2' })
  await expect(locked.parentElement).toHaveClass('design-component--disabled', 'design-component--error', 'design-component--hide')
  await expect(locked).toBeDisabled()
  await expect(locked).toHaveAttribute('aria-invalid', 'true')
  await expect(locked).not.toHaveAttribute('placeholder')
  await userEvent.click(locked)
  await expect(locked).not.toHaveFocus()
  await expect(valid.parentElement).toHaveClass('design-component--success', 'design-component--hide')
  await userEvent.click(valid)
  await userEvent.keyboard('9')
  await expect(valid).toHaveValue('9')
  await expect(valid.nextElementSibling).toBeVisible()
})
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'InputCodeItem'} type={'inputCodeItem'}/>
<Canvas of={Component.InputCodeItemBasic}/>

<StorybookDescriptions componentName={'Style'} type={'isSkeleton'}/>
<Canvas of={Component.InputCodeItemSkeleton}/>
    `,
    events: `
<StorybookDescriptions componentName={'InputCodeItem'} type={'event.backspace'}/>
<StorybookDescriptions componentName={'InputCodeItem'} type={'event.paste'}/>
<Canvas of={Component.InputCodeItemEvents}/>
    `,
    expose: `
<StorybookDescriptions componentName={'InputCodeItem'} type={'expose'}/>
<StorybookDescriptions componentName={'Expose'} type={'reset'}/>
<Canvas of={Component.InputCodeItemMethods}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
        <DesignComponent v-bind="args" :index="0" text-symbol="Digit [index]" placeholder="0"/>
      </div>
    `,
    description: 'One verification code cell. Set index and textSymbol for its accessible name. Use match for validation and InputCode for a complete code.',
    hide: true
  }
}
