import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1InputFile from './D1InputFile.vue'
import { InputFileWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import type { InputFileExpose, InputFileValue } from '@dxtmisha/constructor/InputFile'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/InputFile',
  component: D1InputFile,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: InputFileWikiStorybook.getDescription()
      }
    }
  },
  argTypes: InputFileWikiStorybook.getWiki(),
  args: InputFileWikiStorybook.getValues()
} satisfies Meta<typeof D1InputFile>

export default meta

type Story = StoryObj<typeof meta>

export const InputFile: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1InputFile },
    setup: () => ({ args }),
    template: `
      <D1InputFile v-bind="args"/>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('input[type="file"]')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const InputFileAppearance: Story = {
  name: 'Вид списка',
  render: () => ({
    components: { D1InputFile },
    setup() {
      const createFiles = (): InputFileValue => [
        { id: 'contract', name: 'contract.pdf', type: 'application/pdf', size: 245760 },
        { id: 'notes', name: 'notes.txt', type: 'text/plain', size: 1024 }
      ]
      return { listFiles: ref(createFiles()), compactFiles: ref(createFiles()), tileFiles: ref(createFiles()) }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1InputFile v-model="listFiles" label="list" appearance="list"/>
          <D1InputFile v-model="compactFiles" label="compact" appearance="compact"/>
          <D1InputFile v-model="tileFiles" label="tile" appearance="tile"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[role="listitem"]').length).toBe(6)
  }
}
export const InputFileStatuses: Story = {
  name: 'Статусы загрузки',
  render: () => ({
    components: { D1InputFile },
    setup() {
      const files = ref<InputFileValue>([
        { id: 'waiting', name: 'waiting.txt', size: 120 },
        { id: 'progress', name: 'progress.mp4', size: 10485760, status: 'uploading', loading: { value: 65, max: 100 } },
        { id: 'done', name: 'uploaded.pdf', size: 245760, status: 'uploaded' },
        { id: 'broken', name: 'broken.zip', size: 4096, status: 'error' }
      ])
      return { files }
    },
    template: `
        
        <D1InputFile v-model="files" label="Uploads"/>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('[role="listitem"]')
    await expect(items.length).toBe(4)
    await expect(items[1]).toHaveAttribute('aria-busy', 'true')
  }
}
export const InputFileCrop: Story = {
  name: 'Кадрирование изображений',
  render: () => ({
    components: { D1InputFile },
    setup() {
      const image = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#2563eb"/><circle cx="200" cy="180" r="90" fill="#93c5fd"/></svg>')
      const files = ref<InputFileValue>([
        { id: 'photo', name: 'landscape.svg', type: 'image/svg+xml', value: image },
        { id: 'notes', name: 'notes.txt', type: 'text/plain' }
      ])
      return { files }
    },
    template: `
        
        <D1InputFile v-model="files" label="Images can be cropped" crop/>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('[role="listitem"]')
    await expect(items[0].querySelectorAll('button').length).toBe(2)
    await expect(items[1].querySelectorAll('button').length).toBe(1)
  }
}
export const InputFileLimits: Story = {
  name: 'Ограничения и режим одного файла',
  render: () => ({
    components: { D1InputFile },
    setup() {
      const limited = ref<InputFileValue>([])
      const single = ref<InputFileValue>([])
      return { limited, single }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1InputFile v-model="limited" data-testid="input-file-limited" label="Up to 2 text files" accept=".txt" :maxlength="2" counter-show/>
          <D1InputFile v-model="single" data-testid="input-file-single" label="One file" :multiple="false"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const limited = canvas.getByTestId('input-file-limited')
    const single = canvas.getByTestId('input-file-single')
    const createFile = (name: string) => new File(['text'], name, { type: 'text/plain' })

    await userEvent.upload(limited.querySelector('input[type="file"]') as HTMLInputElement, [createFile('1.txt'), createFile('2.txt'), createFile('3.txt')])
    await waitFor(() => expect(limited.querySelectorAll('[role="listitem"]').length).toBe(2))
    await expect(within(limited).getByText('2 / 2')).toBeInTheDocument()

    await userEvent.upload(single.querySelector('input[type="file"]') as HTMLInputElement, createFile('first.txt'))
    await userEvent.upload(single.querySelector('input[type="file"]') as HTMLInputElement, createFile('second.txt'))
    await waitFor(() => expect(single.querySelectorAll('[role="listitem"]').length).toBe(1))
    await expect(within(single).getByText('second.txt')).toBeInTheDocument()
  }
}
export const InputFileDeletion: Story = {
  name: 'Удаление без подтверждения',
  render: () => ({
    components: { D1InputFile },
    setup() {
      const files = ref<InputFileValue>([
        { id: 'first', name: 'first.txt', size: 10 },
        { id: 'second', name: 'second.txt', size: 20 }
      ])
      return { files }
    },
    template: `
        
        <D1InputFile v-model="files" label="Deleted at once" :confirmDelete="false"/>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('[role="listitem"] button') as HTMLButtonElement)
    await waitFor(() => expect(canvasElement.querySelectorAll('[role="listitem"]').length).toBe(1))
    await waitFor(() => expect(document.activeElement).toBe(canvasElement.querySelector('[role="listitem"]')))
  }
}
export const InputFileSkeleton: Story = {
  name: 'Скелетон',
  render: () => ({
    components: { D1InputFile, D1Skeleton },
    template: `
        
        <D1Skeleton :active="true">
          <D1InputFile isSkeleton label="Attachments"/>
        </D1Skeleton>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('input[type="file"]')).toBeInTheDocument()
  }
}
export const InputFileSlots: Story = {
  name: 'Использование слотов',
  render: () => ({
    components: { D1InputFile },
    template: `
        
        <D1InputFile>
          <template #label>
            <strong>Custom label slot</strong>
          </template>
          <template #default>
            <em>Custom drop zone content</em>
          </template>
        </D1InputFile>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Custom drop zone content')).toBeInTheDocument()
  }
}
export const InputFileExposeMethods: Story = {
  name: 'Программное управление',
  render: () => ({
    components: { D1InputFile },
    setup() {
      const inputFile = ref<InputFileExpose | null>(null)
      const files = ref<InputFileValue>([])
      const fill = () => inputFile.value?.setValue([{ id: 'saved', name: 'saved.pdf', size: 2048 }])
      const clear = () => inputFile.value?.clear()
      const open = () => inputFile.value?.open()
      return { inputFile, files, fill, clear, open }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="fill">setValue()</button>
            <button type="button" class="wiki-storybook-button" @click="clear">clear()</button>
            <button type="button" class="wiki-storybook-button" @click="open">open()</button>
          </div>
          <D1InputFile ref="inputFile" v-model="files" label="Controlled from outside"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'setValue()' }))
    await waitFor(() => expect(canvasElement.querySelectorAll('[role="listitem"]').length).toBe(1))
    await userEvent.click(canvas.getByRole('button', { name: 'clear()' }))
    await waitFor(() => expect(canvasElement.querySelectorAll('[role="listitem"]').length).toBe(0))
  }
}
export const InputFileTestStates: Story = {
  name: 'Тест: Disabled, readonly, required и сообщение валидации',
  render: () => ({
    components: { D1InputFile },
    setup() {
      const createFiles = (): InputFileValue => [{ id: 'saved', name: 'saved.pdf', size: 2048 }]
      return { disabledFiles: ref(createFiles()), readonlyFiles: ref(createFiles()) }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1InputFile v-model="disabledFiles" data-testid="input-file-disabled" label="Disabled" :disabled="true"/>
          <D1InputFile v-model="readonlyFiles" data-testid="input-file-readonly" label="Readonly" :readonly="true"/>
          <D1InputFile data-testid="input-file-required" label="Required" name="attachments" :required="true" validationMessage="Add a file"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const disabled = canvas.getByTestId('input-file-disabled')
    const readonly = canvas.getByTestId('input-file-readonly')
    const required = canvas.getByTestId('input-file-required').querySelector('input[type="file"]')

    await expect(disabled.querySelector('input[type="file"]')).toBeDisabled()
    await expect(disabled.querySelector('[role="listitem"] button')).toBeDisabled()
    await expect(readonly.querySelector('input[type="file"]')).toBeDisabled()
    await expect(readonly.querySelector('[role="listitem"] button')).toBeNull()
    await expect(required).toHaveAttribute('aria-required', 'true')
    await expect(required).toHaveAttribute('aria-invalid', 'true')
    await expect(required).not.toHaveAttribute('name')
  }
}
// :story-items [!] System label / Системная метка
