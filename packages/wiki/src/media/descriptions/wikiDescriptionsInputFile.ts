import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for InputFile component properties
 *
 * Описания свойств компонента InputFile
 */
export const wikiDescriptionsInputFile: StorybookComponentsDescriptionItem = {
  name: 'InputFile',
  description: {
    en: 'Field for several files: a drop zone on top and the list of files below',
    ru: 'Поле для нескольких файлов: сверху область сброса, ниже список файлов'
  },
  possibilities: {
    en: [
      'drag-and-drop and file dialog, new files are added to the list',
      'value as an array of file items with v-model',
      'upload status, progress and retry per file',
      'accept, maxFileSize, maxlength and single file mode',
      'image cropping and deletion confirmation',
      'label, messages, validation and Form registration',
      'disabled, readonly and skeleton states',
      'keyboard focus is kept after deletion and retry'
    ],
    ru: [
      'перетаскивание и диалог выбора, новые файлы добавляются к списку',
      'значение — массив элементов файлов с v-model',
      'статус загрузки, прогресс и повтор для каждого файла',
      'accept, maxFileSize, maxlength и режим одного файла',
      'кадрирование изображений и подтверждение удаления',
      'метка, сообщения, валидация и регистрация в Form',
      'состояния disabled, readonly и skeleton',
      'фокус клавиатуры сохраняется после удаления и повтора'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { InputFileExpose, InputFileValue } from \'@dxtmisha/constructor/InputFile\'',
    'import { expect, within, userEvent, waitFor } from \'storybook/test\''
  ],
  render: `
    <DesignComponent v-bind="args"/>
  `,
  play: `
await expect(canvasElement.querySelector('input[type="file"]')).toBeInTheDocument()
  `,
  stories: [
    {
      id: 'InputFileAppearance',
      name: {
        en: 'Appearance of the list',
        ru: 'Вид списка'
      },
      propsName: ['appearance'],
      setup: `
      const createFiles = (): InputFileValue => [
        { id: 'contract', name: 'contract.pdf', type: 'application/pdf', size: 245760 },
        { id: 'notes', name: 'notes.txt', type: 'text/plain', size: 1024 }
      ]
      return { listFiles: ref(createFiles()), compactFiles: ref(createFiles()), tileFiles: ref(createFiles()) }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent v-model="listFiles" label="list" appearance="list"/>
          <DesignComponent v-model="compactFiles" label="compact" appearance="compact"/>
          <DesignComponent v-model="tileFiles" label="tile" appearance="tile"/>
        </div>
      `,
      play: `
await expect(canvasElement.querySelectorAll('[role="listitem"]').length).toBe(6)
      `
    },
    {
      id: 'InputFileStatuses',
      name: {
        en: 'Upload statuses',
        ru: 'Статусы загрузки'
      },
      setup: `
      const files = ref<InputFileValue>([
        { id: 'waiting', name: 'waiting.txt', size: 120 },
        { id: 'progress', name: 'progress.mp4', size: 10485760, status: 'uploading', loading: { value: 65, max: 100 } },
        { id: 'done', name: 'uploaded.pdf', size: 245760, status: 'uploaded' },
        { id: 'broken', name: 'broken.zip', size: 4096, status: 'error' }
      ])
      return { files }
      `,
      template: `
        <DesignComponent v-model="files" label="Uploads"/>
      `,
      play: `
const items = canvasElement.querySelectorAll('[role="listitem"]')
await expect(items.length).toBe(4)
await expect(items[1]).toHaveAttribute('aria-busy', 'true')
      `
    },
    {
      id: 'InputFileCrop',
      name: {
        en: 'Cropping images',
        ru: 'Кадрирование изображений'
      },
      propsName: ['crop'],
      setup: `
      const image = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#2563eb"/><circle cx="200" cy="180" r="90" fill="#93c5fd"/></svg>')
      const files = ref<InputFileValue>([
        { id: 'photo', name: 'landscape.svg', type: 'image/svg+xml', value: image },
        { id: 'notes', name: 'notes.txt', type: 'text/plain' }
      ])
      return { files }
      `,
      template: `
        <DesignComponent v-model="files" label="Images can be cropped" crop/>
      `,
      play: `
const items = canvasElement.querySelectorAll('[role="listitem"]')
await expect(items[0].querySelectorAll('button').length).toBe(2)
await expect(items[1].querySelectorAll('button').length).toBe(1)
      `
    },
    {
      id: 'InputFileLimits',
      name: {
        en: 'Limits and single file mode',
        ru: 'Ограничения и режим одного файла'
      },
      propsName: ['accept', 'counterShow', 'maxlength', 'multiple'],
      setup: `
      const limited = ref<InputFileValue>([])
      const single = ref<InputFileValue>([])
      return { limited, single }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent v-model="limited" data-testid="input-file-limited" label="Up to 2 text files" accept=".txt" :maxlength="2" counter-show/>
          <DesignComponent v-model="single" data-testid="input-file-single" label="One file" :multiple="false"/>
        </div>
      `,
      play: `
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
      `
    },
    {
      id: 'InputFileDeletion',
      name: {
        en: 'Deletion without confirmation',
        ru: 'Удаление без подтверждения'
      },
      propsName: ['confirmDelete'],
      setup: `
      const files = ref<InputFileValue>([
        { id: 'first', name: 'first.txt', size: 10 },
        { id: 'second', name: 'second.txt', size: 20 }
      ])
      return { files }
      `,
      template: `
        <DesignComponent v-model="files" label="Deleted at once" :confirmDelete="false"/>
      `,
      play: `
await userEvent.click(canvasElement.querySelector('[role="listitem"] button') as HTMLButtonElement)
await waitFor(() => expect(canvasElement.querySelectorAll('[role="listitem"]').length).toBe(1))
await waitFor(() => expect(document.activeElement).toBe(canvasElement.querySelector('[role="listitem"]')))
      `
    },
    {
      id: 'InputFileSkeleton',
      name: {
        en: 'Skeleton',
        ru: 'Скелетон'
      },
      components: ['Skeleton'],
      template: `
        <DesignSkeleton :active="true">
          <DesignComponent isSkeleton label="Attachments"/>
        </DesignSkeleton>
      `,
      play: `
await expect(canvasElement.querySelector('input[type="file"]')).toBeInTheDocument()
      `
    },
    {
      id: 'InputFileSlots',
      name: {
        en: 'Slots usage',
        ru: 'Использование слотов'
      },
      template: `
        <DesignComponent>
          <template #label>
            <strong>Custom label slot</strong>
          </template>
          <template #default>
            <em>Custom drop zone content</em>
          </template>
        </DesignComponent>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByText('Custom drop zone content')).toBeInTheDocument()
      `
    },
    {
      id: 'InputFileExposeMethods',
      name: {
        en: 'Programmatic control',
        ru: 'Программное управление'
      },
      setup: `
      const inputFile = ref<InputFileExpose | null>(null)
      const files = ref<InputFileValue>([])
      const fill = () => inputFile.value?.setValue([{ id: 'saved', name: 'saved.pdf', size: 2048 }])
      const clear = () => inputFile.value?.clear()
      const open = () => inputFile.value?.open()
      return { inputFile, files, fill, clear, open }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="fill">setValue()</button>
            <button type="button" class="wiki-storybook-button" @click="clear">clear()</button>
            <button type="button" class="wiki-storybook-button" @click="open">open()</button>
          </div>
          <DesignComponent ref="inputFile" v-model="files" label="Controlled from outside"/>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvas.getByRole('button', { name: 'setValue()' }))
await waitFor(() => expect(canvasElement.querySelectorAll('[role="listitem"]').length).toBe(1))
await userEvent.click(canvas.getByRole('button', { name: 'clear()' }))
await waitFor(() => expect(canvasElement.querySelectorAll('[role="listitem"]').length).toBe(0))
      `
    },
    {
      id: 'InputFileTestStates',
      name: {
        en: 'Test: Disabled, readonly, required and validation message',
        ru: 'Тест: Disabled, readonly, required и сообщение валидации'
      },
      propsName: ['disabled', 'readonly', 'required', 'validationMessage'],
      setup: `
      const createFiles = (): InputFileValue => [{ id: 'saved', name: 'saved.pdf', size: 2048 }]
      return { disabledFiles: ref(createFiles()), readonlyFiles: ref(createFiles()) }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent v-model="disabledFiles" data-testid="input-file-disabled" label="Disabled" :disabled="true"/>
          <DesignComponent v-model="readonlyFiles" data-testid="input-file-readonly" label="Readonly" :readonly="true"/>
          <DesignComponent data-testid="input-file-required" label="Required" name="attachments" :required="true" validationMessage="Add a file"/>
        </div>
      `,
      play: `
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
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'InputFile'} type={'inputFile'}/>

<StorybookDescriptions componentName={'InputFile'} type={'appearance'}/>
<Canvas of={Component.InputFileAppearance}/>

<StorybookDescriptions componentName={'InputFile'} type={'statuses'}/>
<Canvas of={Component.InputFileStatuses}/>

<StorybookDescriptions componentName={'InputFile'} type={'limits'}/>
<Canvas of={Component.InputFileLimits}/>

<StorybookDescriptions componentName={'InputFile'} type={'deletion'}/>
<Canvas of={Component.InputFileDeletion}/>

<StorybookDescriptions componentName={'InputFile'} type={'crop'}/>
<Canvas of={Component.InputFileCrop}/>

<StorybookDescriptions componentName={'Style'} type={'isSkeleton'}/>
<Canvas of={Component.InputFileSkeleton}/>
    `,
    slots: `
<Canvas of={Component.InputFileSlots}/>
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'Slot'} type={'label'}/>
    `,
    events: `
<StorybookDescriptions componentName={'InputFile'} type={'event.add'}/>
<StorybookDescriptions componentName={'InputFile'} type={'event.reject'}/>
<StorybookDescriptions componentName={'InputFile'} type={'event.delete'}/>
<StorybookDescriptions componentName={'InputFile'} type={'event.retry'}/>
<StorybookDescriptions componentName={'InputFile'} type={'event.crop'}/>
    `,
    expose: `
<StorybookDescriptions componentName={'InputFile'} type={'expose'}/>
<Canvas of={Component.InputFileExposeMethods}/>
    `
  },
  ai: {
    render: `
<div
  :class="classDemo.item"
  style="width: 360px;"
>
  <InputFile
    label="Attachments"
    helper-message="Drop or choose several files"
    crop
    counter-show
    :maxlength="8"
    :value="[
      { id: 'idle', name: 'contract.pdf', type: 'application/pdf', size: 245760 },
      { id: 'image', name: 'landscape.svg', type: 'image/svg+xml', size: 1840, value: 'data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22600%22 height=%22400%22><rect width=%22600%22 height=%22400%22 fill=%22%232563eb%22/></svg>' },
      { id: 'progress', name: 'progress.mp4', size: 10485760, status: 'uploading', loading: { value: 65, max: 100 } },
      { id: 'done', name: 'uploaded.zip', size: 4096, status: 'uploaded' },
      { id: 'broken', name: 'broken.docx', size: 2048, status: 'error' }
    ]"
    v-bind="args"
  />
</div>
    `,
    description: `
Form field for several files: a drop zone on top and the list of files below.
The value is an array of file items (name, size, type, file, value, crop, status, loading) bound with v-model. The component does not upload files: the application does it and writes status and loading into the items.
Controlled via accept, multiple, maxFileSize, maxlength, appearance, crop, confirmDelete, required, disabled, readonly, label and helperMessage props. Emits add, reject, delete, retry and crop. Exposes open(), clear(), setValue() and toFocus().
    `
  }
}
