<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import type { FormExpose } from '@dxtmisha/constructor/Form'
import type {
  InputFileExpose,
  InputFileValue,
  InputFileValueItem
} from '@dxtmisha/constructor/InputFile'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const demoImage = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="#2563eb"/><circle cx="200" cy="180" r="90" fill="#93c5fd"/><rect x="310" y="100" width="210" height="200" rx="20" fill="#1d4ed8"/></svg>'
)}`

/**
 * Creates the files that were saved earlier and are now shown by the field.
 *
 * Создаёт файлы, сохранённые ранее и теперь отображаемые полем.
 * @returns new list / новый список
 */
const getSavedFiles = (): InputFileValue => [
  { id: 'contract', name: 'contract.pdf', type: 'application/pdf', size: 245760 },
  { id: 'photo', name: 'landscape.svg', type: 'image/svg+xml', size: 1840, value: demoImage },
  { id: 'long', name: 'very-long-document-name-Tiếng-Việt-Кириллица-📄-final-version-2026.docx', size: 1048576 }
]

const getStatusFiles = (): InputFileValue => [
  { id: 'idle', name: 'waiting.txt', size: 120 },
  { id: 'spinner', name: 'indeterminate.zip', size: 5242880, status: 'uploading', loading: true },
  { id: 'progress', name: 'progress.mp4', size: 10485760, status: 'uploading', loading: { value: 65, max: 100 } },
  { id: 'uploaded', name: 'done.pdf', size: 20480, status: 'uploaded' },
  { id: 'error', name: 'broken.csv', size: 4096, status: 'error' }
]

const valueBasic = ref<InputFileValue>([])
const valueAppearance = ref<InputFileValue>(getSavedFiles())
const valueUpload = ref<InputFileValue>([])
const valueStatus = ref<InputFileValue>(getStatusFiles())
const valueSingle = ref<InputFileValue>([])
const valueLimits = ref<InputFileValue>([])
const rejected = ref<string[]>([])
const valueCrop = ref<InputFileValue>([
  { id: 'crop', name: 'landscape.svg', type: 'image/svg+xml', value: demoImage },
  { id: 'text', name: 'notes.txt', type: 'text/plain' }
])
const valueQuick = ref<InputFileValue>(getSavedFiles())
const valueDynamic = ref<InputFileValue>(getSavedFiles())
const isDisabled = ref<boolean>(false)
const isReadonly = ref<boolean>(false)
const isMounted = ref<boolean>(true)

const inputFileRef = ref<InputFileExpose>()
const valueExposed = ref<InputFileValue>([])
const exposeOutput = ref<string>('No expose action executed yet')

const formRef = ref<FormExpose>()
const formOutput = ref<string>('Not submitted yet')

const { eventName, onEvent } = useDemoEvent()
const eventLog = ref<string[]>([])
const valueEvents = ref<InputFileValue>([])

/**
 * Returns the data of the list as it is stored in the model: the file is shown by its size,
 * long links are shortened.
 *
 * Возвращает данные списка в том виде, в каком они хранятся в модели: файл показан своим размером,
 * длинные ссылки сокращены.
 * @param list file list / список файлов
 * @returns formatted data / отформатированные данные
 */
const toData = (list?: InputFileValue): string => JSON.stringify(
  list ?? [],
  (key: string, value: unknown) => {
    if (value instanceof File) {
      return `File(${value.name}, ${value.size} bytes, original)`
    }

    return key === 'value' && typeof value === 'string' && value.length > 40
      ? `${value.slice(0, 40)}...`
      : value
  },
  2
)

/**
 * Returns a short description of the list for the value panel.
 *
 * Возвращает краткое описание списка для панели значения.
 * @param list file list / список файлов
 * @returns description / описание
 */
const describe = (list?: InputFileValue): string => {
  if (!list?.length) {
    return 'empty'
  }

  return list
    .map(item => [item.name, item.status, item.crop?.join('-')].filter(Boolean).join(' '))
    .join('; ')
}

// Upload simulation: a name containing "fail" fails on the first attempt
const timers = new Set<ReturnType<typeof setInterval>>()
const retried = new Set<string | number>()

const upload = (item: InputFileValueItem): void => {
  let progress = 0

  item.status = 'uploading'
  item.loading = { value: progress, max: 100 }

  const timer = setInterval(() => {
    progress += 10

    if (progress < 100) {
      item.loading = { value: progress, max: 100 }
      return
    }

    clearInterval(timer)
    timers.delete(timer)

    item.loading = undefined
    item.status = item.name?.includes('fail') && !retried.has(item.id ?? '')
      ? 'error'
      : 'uploaded'
  }, 250)

  timers.add(timer)
}

const handleRetry = (item: InputFileValueItem): void => {
  retried.add(item.id ?? '')
  upload(item)
}

onBeforeUnmount(() => timers.forEach(clearInterval))

// One selection can emit reject twice: over maxlength and over maxFileSize
const handleReject = (files: File[]): void => {
  rejected.value = [...rejected.value, ...files.map(file => `${file.name} (${file.size} B)`)]
}

const handleReadExposed = (): void => {
  const current = inputFileRef.value?.getValue()
  const valid = inputFileRef.value?.checkValidity()
  const message = inputFileRef.value?.getValidationMessage()

  exposeOutput.value = `files=${current?.length ?? 0}, valid=${String(valid)}, message=${message || 'none'}`
}

const handleSubmit = (event: SubmitEvent): void => {
  event.preventDefault()

  const values = formRef.value?.getValues()

  formOutput.value = `valid=${String(formRef.value?.checkValidity())}, attachments=${describe(values?.attachments as InputFileValue)}`
}

const handleEvent = (name: string, value?: unknown): void => {
  onEvent(name, value)

  const details = Array.isArray(value)
    ? (value as (InputFileValueItem | File)[]).map(item => item.name).join(', ')
    : (value as InputFileValueItem | undefined)?.name

  eventLog.value = [`${name}${details ? `: ${details}` : ''}`, ...eventLog.value].slice(0, 8)
}
</script>

<template>
  <D1Page label="InputFile">
    <D1Section description="Field for several files: a drop zone on top and the list of files below">
      <D1Group label="Basic (v-model)">
        <D1InputFile
          v-model="valueBasic"
          label="Documents"
          helper-message="Drop files here or click to select"
        />
        <DemoFlex>
          <D1Button label="Add saved files" @click="valueBasic = getSavedFiles()"/>
          <D1Button label="Clear value" outline @click="valueBasic = []"/>
        </DemoFlex>
        <DemoValue :value="describe(valueBasic)" label="Current value"/>
      </D1Group>

      <D1Group label="Upload simulation (status, progress, retry)">
        <D1InputFile
          v-model="valueUpload"
          label="Attachments"
          helper-message="A file with “fail” in its name fails on the first attempt"
          @add="(items: InputFileValue) => items.forEach(upload)"
          @retry="handleRetry"
        />
        <DemoValue :value="describe(valueUpload)" label="Upload value"/>
      </D1Group>

      <D1Group label="Statuses">
        <D1InputFile
          v-model="valueStatus"
          label="All statuses"
          @retry="(item: InputFileValueItem) => handleEvent('retry', item)"
        />
        <D1Button label="Reset statuses" outline @click="valueStatus = getStatusFiles()"/>
      </D1Group>

      <D1Group label="Appearance (list, compact, tile)">
        <D1InputFile v-model="valueAppearance" label="list" appearance="list"/>
        <D1InputFile v-model="valueAppearance" label="compact" appearance="compact"/>
        <D1InputFile v-model="valueAppearance" label="tile" appearance="tile"/>
        <D1Button label="Restore files" outline @click="valueAppearance = getSavedFiles()"/>
      </D1Group>

      <D1Group label="Single file and limits">
        <D1InputFile
          v-model="valueSingle"
          label="One file only"
          :multiple="false"
        />
        <D1InputFile
          v-model="valueLimits"
          label="Images, up to 3 files of 1 MB"
          accept="image/*"
          :maxlength="3"
          :max-file-size="1024 * 1024"
          dropzone-label="Drop up to 3 images"
          dropzone-description="PNG, JPG or SVG, 1 MB each"
          @reject="handleReject"
        />
        <DemoValue :value="rejected.join(', ') || 'nothing yet'" label="Rejected"/>
      </D1Group>

      <D1Group label="Crop and deletion without confirmation">
        <D1InputFile
          v-model="valueCrop"
          label="Images can be cropped"
          crop
        />
        <DemoValue :value="describe(valueCrop)" label="Crop value"/>
        <pre style="white-space: pre-wrap; overflow-wrap: anywhere;">{{ toData(valueCrop) }}</pre>
        <D1InputFile
          v-model="valueQuick"
          label="Deleted without a dialog"
          :confirm-delete="false"
        />
        <D1Button label="Restore files" outline @click="valueQuick = getSavedFiles()"/>
      </D1Group>

      <D1Group label="States and validation">
        <D1InputFile
          label="Disabled"
          :value="getSavedFiles()"
          disabled
        />
        <D1InputFile
          label="Readonly"
          :value="getSavedFiles()"
          readonly
        />
        <D1Skeleton :active="true">
          <D1InputFile label="Skeleton" is-skeleton :value="getSavedFiles()"/>
        </D1Skeleton>
        <D1InputFile
          label="Validation message from the parent"
          validation-message="The server did not accept the files"
        />
        <D1InputFile
          v-model="valueDynamic"
          label="Required, switchable state"
          required
          :confirm-delete="false"
          :disabled="isDisabled"
          :readonly="isReadonly"
        />
        <DemoFlex>
          <D1Button label="Toggle Disabled" outline @click="isDisabled = !isDisabled"/>
          <D1Button label="Toggle Readonly" outline @click="isReadonly = !isReadonly"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Inside D1Form">
        <D1Form ref="formRef" @submit="handleSubmit">
          <D1InputFile
            name="attachments"
            label="Required attachments"
            required
          />
          <DemoFlex>
            <D1Button type="submit" label="Submit" primary/>
            <D1Button type="reset" label="Reset" secondary/>
          </DemoFlex>
        </D1Form>
        <DemoValue :value="formOutput" label="Form output"/>
      </D1Group>

      <D1Group label="Programmatic control (expose)">
        <DemoFlex>
          <D1Button label="open()" @click="inputFileRef?.open()"/>
          <D1Button label="clear()" @click="inputFileRef?.clear()"/>
          <D1Button label="setValue()" @click="inputFileRef?.setValue(getSavedFiles())"/>
          <D1Button label="toFocus()" @click="inputFileRef?.toFocus()"/>
          <D1Button label="Read state" outline @click="handleReadExposed"/>
        </DemoFlex>
        <D1InputFile
          ref="inputFileRef"
          v-model="valueExposed"
          label="Controlled from outside"
        />
        <DemoValue :value="exposeOutput" label="Expose output"/>
        <DemoValue :value="describe(valueExposed)" label="Controlled value"/>
      </D1Group>

      <D1Group label="Events and slots">
        <D1InputFile
          v-model="valueEvents"
          crop
          :maxlength="3"
          @add="(items: InputFileValue) => handleEvent('add', items)"
          @reject="(files: File[]) => handleEvent('reject', files)"
          @delete="(item: InputFileValueItem) => handleEvent('delete', item)"
          @retry="(item: InputFileValueItem) => handleEvent('retry', item)"
          @crop="(item: InputFileValueItem) => handleEvent('crop', item)"
          @focus="() => handleEvent('focus')"
          @blur="() => handleEvent('blur')"
          @change-lite="() => handleEvent('changeLite')"
          @update:model-value="(value: unknown) => handleEvent('update:modelValue', value)"
        >
          <template #label>
            <strong>Custom label slot</strong>
          </template>
          <span>Custom drop zone content: drop up to 3 files</span>
        </D1InputFile>
        <DemoValue :value="eventName" label="Last event"/>
        <DemoValue :value="eventLog.join(' | ')" label="Event log"/>
      </D1Group>

      <D1Group label="Texts, counter and messages">
        <D1InputFile
          label="Own drop zone texts"
          dropzone-label="Drop your resume"
          dropzone-description="PDF or DOCX"
          dropzone-icon="upload_file"
          helper-message="Helper message"
        />
        <D1InputFile label="Counter with a limit" counter-show :maxlength="5" :value="getSavedFiles()"/>
        <D1InputFile label="Counter without a limit" counter-show/>
        <D1InputFile label="Warning" warning warning-message="Large files upload slowly"/>
        <D1InputFile label="Forced message" validation-message="Shown from the start" force-show-message/>
      </D1Group>

      <D1Group label="Native input and nested components">
        <D1InputFile label="Camera (capture)" accept="image/*" capture="environment"/>
        <D1InputFile label="Autofocus is off, tabindex -1" :tabindex="-1"/>
        <D1InputFile
          label="Attributes of the input, items and label"
          :dropzone-attrs="{ inputAttrs: { 'name': 'native-files', 'data-test': 'native' } }"
          :input-file-item-attrs="{ iconDelete: 'close' }"
          :field-label-attrs="{ 'data-test': 'label' }"
          :value="getSavedFiles()"
        />
        <D1InputFile label="Disabled skeleton" disabled is-skeleton :value="getSavedFiles()"/>
        <D1InputFile label="Without value" :value="undefined"/>
      </D1Group>

      <D1Group label="Narrow container, right-to-left and lifecycle">
        <DemoBox style="width: 240px;">
          <D1InputFile label="240px" :value="getSavedFiles()"/>
        </DemoBox>
        <DemoBox dir="rtl">
          <D1InputFile label="RTL" :value="getSavedFiles()"/>
        </DemoBox>
        <D1Button label="Toggle mount (v-if)" outline @click="isMounted = !isMounted"/>
        <D1InputFile v-if="isMounted" label="Mounted on demand" :value="getSavedFiles()"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
