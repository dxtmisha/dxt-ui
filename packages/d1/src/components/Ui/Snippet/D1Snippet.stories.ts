import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Snippet from './D1Snippet.vue'
import { SnippetWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref, useTemplateRef } from 'vue'
import { expect, within, userEvent, waitFor, spyOn } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Snippet',
  component: D1Snippet,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: SnippetWikiStorybook.getDescription()
      }
    }
  },
  argTypes: SnippetWikiStorybook.getWiki(),
  args: SnippetWikiStorybook.getValues()
} satisfies Meta<typeof D1Snippet>

export default meta

type Story = StoryObj<typeof meta>

export const Snippet: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Snippet },
    setup: () => ({ args }),
    template: `
      <D1Snippet v-bind="args"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-snippet')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelector('.d1-snippet__content')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const SnippetCode: Story = {
  name: 'Вид кода',
  render: () => ({
    components: { D1Snippet },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Snippet value="npm install @dxtmisha/constructor"/>
          <D1Snippet code value="npm install @dxtmisha/constructor"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-snippet')
    await expect(items.length).toBe(2)
    await expect(items[0]).not.toHaveClass('d1-snippet--code')
    await expect(items[0]?.querySelector('.d1-snippet__content')?.tagName).toBe('DIV')
    await expect(items[0]?.querySelector('.d1-snippet__content')).toHaveAttribute('dir', 'auto')
    await expect(items[1]).toHaveClass('d1-snippet--code')

    const content = items[1]?.querySelector('.d1-snippet__content')
    await expect(content?.tagName).toBe('PRE')
    await expect(content).toHaveAttribute('dir', 'ltr')
    await expect(content).toHaveAttribute('tabindex', '0')
    await expect(content).toHaveAttribute('translate', 'no')
    await expect(content).toHaveAttribute('role', 'group')
    await expect(content).toHaveAttribute('aria-label', 'Code sample')
  }
}
export const SnippetMultiline: Story = {
  name: 'Многострочные и длинные значения',
  render: () => ({
    components: { D1Snippet },
    setup() {
      const value = [
        'const message = "Hello"',
        'console.log(message) // https://example.com/a-very-long-address-without-any-spaces/0123456789-abcdefghijklmnopqrstuvwxyz'
      ].join(String.fromCharCode(10))

      return { value }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Snippet :value="value"/>
          <D1Snippet code :value="value"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const contents = canvasElement.querySelectorAll('.d1-snippet__content')
    await expect(contents.length).toBe(2)
    await expect(contents[0]?.textContent?.split(String.fromCharCode(10)).length).toBe(2)
    await expect(contents[0]?.tagName).toBe('DIV')
    await expect(contents[1]?.querySelector('code')?.textContent).toBe(contents[0]?.textContent)
  }
}
export const SnippetFeedback: Story = {
  name: 'Обратная связь при копировании',
  render: () => ({
    components: { D1Snippet },
    template: `
        
        <D1Snippet
          value="TOKEN-42"
          icon-copy="assignment"
          icon-copied="done_all"
          text-copy="Copy token"
          text-copied-clipboard="Token copied"
          :delay-hide="1000"
        />
      
    `
  }),
  play: async ({ canvasElement }) => {
    const hasClipboard = Boolean(navigator.clipboard)
    if (!hasClipboard) Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {} }, configurable: true })
    const writeText = spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined)

    try {
      const button = canvasElement.querySelector('.d1-snippet__button') as HTMLElement
      const status = canvasElement.querySelector('[role="status"]') as HTMLElement

      await expect(button).toHaveAttribute('aria-label', 'Copy token')
      await expect(status).toHaveTextContent('')

      await userEvent.click(button)
      await waitFor(() => expect(status).toHaveTextContent('Token copied'))
      await waitFor(() => expect(status.textContent).toBe(''), { timeout: 3000 })
    } finally {
      writeText.mockRestore()
      if (!hasClipboard) Reflect.deleteProperty(navigator, 'clipboard')
    }
  }
}
export const SnippetSlot: Story = {
  name: 'Слот по умолчанию',
  render: () => ({
    components: { D1Snippet },
    setup() {
      const copied = ref('')
      const onCopy = (value: string) => {
        copied.value = value
      }

      return { copied, onCopy }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Snippet code value="npm run dev" @copy="onCopy">
            <template #default="{ value }"><span aria-hidden="true">$ </span>{{ value }}</template>
          </D1Snippet>
          <div class="wiki-storybook-card">Copied: <span data-testid="copied">{{ copied }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const hasClipboard = Boolean(navigator.clipboard)
    if (!hasClipboard) Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {} }, configurable: true })
    const writeText = spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined)

    try {
      await expect(canvasElement.querySelector('.d1-snippet__content')).toHaveTextContent('$ npm run dev')
      await userEvent.click(canvasElement.querySelector('.d1-snippet__button') as HTMLElement)
      await waitFor(() => expect(canvasElement.querySelector('[data-testid="copied"]')?.textContent).toBe('npm run dev'))
    } finally {
      writeText.mockRestore()
      if (!hasClipboard) Reflect.deleteProperty(navigator, 'clipboard')
    }
  }
}
export const SnippetEventCopy: Story = {
  name: 'Событие: copy',
  render: () => ({
    components: { D1Snippet },
    setup() {
      const copied = ref('')
      const onCopy = (value: string) => {
        copied.value = value
      }

      return { copied, onCopy }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Snippet value="https://example.com/invite" @copy="onCopy"/>
          <div class="wiki-storybook-card">Copied: <span data-testid="copied">{{ copied }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const hasClipboard = Boolean(navigator.clipboard)
    if (!hasClipboard) Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {} }, configurable: true })
    const writeText = spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined)

    try {
      await userEvent.click(canvasElement.querySelector('.d1-snippet__button') as HTMLElement)
      await waitFor(() => expect(canvasElement.querySelector('[data-testid="copied"]')).toHaveTextContent('https://example.com/invite'))
    } finally {
      writeText.mockRestore()
      if (!hasClipboard) Reflect.deleteProperty(navigator, 'clipboard')
    }
  }
}
export const SnippetExpose: Story = {
  name: 'Метод: copy()',
  render: () => ({
    components: { D1Snippet },
    setup() {
      const snippet = useTemplateRef<{ copy(): Promise<void> }>('snippet')
      const copy = () => {
        snippet.value?.copy()
      }

      return { copy }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="copy">copy()</button>
          <D1Snippet ref="snippet" value="ID-1024"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const hasClipboard = Boolean(navigator.clipboard)
    if (!hasClipboard) Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {} }, configurable: true })
    const writeText = spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined)

    try {
      await userEvent.click(within(canvasElement).getByText('copy()'))
      await waitFor(() => expect(canvasElement.querySelector('[role="status"]')).toHaveTextContent('Copied to the clipboard'))
    } finally {
      writeText.mockRestore()
      if (!hasClipboard) Reflect.deleteProperty(navigator, 'clipboard')
    }
  }
}
export const SnippetTestData: Story = {
  name: 'Тест: Число, ноль, пустое значение и разметка',
  render: () => ({
    components: { D1Snippet },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Snippet :value="1234.5"/>
          <D1Snippet code :value="0"/>
          <D1Snippet value=""/>
          <D1Snippet code value="<img src=x onerror=alert(1)>"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-snippet')
    await expect(items.length).toBe(4)
    await expect(items[0]?.querySelector('.d1-snippet__content')).toHaveTextContent('1234.5')
    await expect(items[1]?.querySelector('.d1-snippet__content')).toHaveTextContent('0')
    await expect(items[1]?.querySelector('.d1-snippet__button')).toBeInTheDocument()
    await expect(items[2]?.querySelector('.d1-snippet__button')).not.toBeInTheDocument()
    await expect(items[3]?.querySelector('img')).not.toBeInTheDocument()
    await expect(items[3]?.querySelector('.d1-snippet__content')).toHaveTextContent('<img src=x onerror=alert(1)>')
  }
}
export const SnippetTestSkeleton: Story = {
  name: 'Тест: Состояние скелетона',
  render: () => ({
    components: { D1Snippet },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Snippet value="npm run dev" is-skeleton/>
          <D1Snippet code value="npm run dev" is-skeleton/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-snippet')
    await expect(items.length).toBe(2)

    for (const item of Array.from(items)) {
      await expect(item.className).toContain('skeleton__background')
      await expect(item.querySelector('.d1-snippet__content')?.className).toContain('skeleton__textVariant')
    }
  }
}
export const SnippetTestState: Story = {
  name: 'Тест: Смена значения после копирования, атрибуты кнопки и имя блока кода',
  render: () => ({
    components: { D1Snippet },
    setup() {
      const value = ref('first')
      const change = () => {
        value.value = 'second'
      }

      return { value, change }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="change">change</button>
          <D1Snippet
            code
            :value="value"
            text-code-sample="Terminal command"
            :button-attrs="{ 'data-testid': 'copy' }"
            :delay-hide="10000"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const hasClipboard = Boolean(navigator.clipboard)
    if (!hasClipboard) Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {} }, configurable: true })
    const writeText = spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined)

    try {
      const canvas = within(canvasElement)
      const status = canvasElement.querySelector('[role="status"]') as HTMLElement

      await expect(canvasElement.querySelector('.d1-snippet__content')).toHaveAttribute('aria-label', 'Terminal command')

      await userEvent.click(canvas.getByTestId('copy'))
      await waitFor(() => expect(status).toHaveTextContent('Copied to the clipboard'))
      await expect(writeText).toHaveBeenLastCalledWith('first')

      await userEvent.click(canvas.getByText('change'))
      await waitFor(() => expect(status.textContent).toBe(''))
      await expect(canvasElement.querySelector('.d1-snippet__content')).toHaveTextContent('second')
    } finally {
      writeText.mockRestore()
      if (!hasClipboard) Reflect.deleteProperty(navigator, 'clipboard')
    }
  }
}
// :story-items [!] System label / Системная метка
