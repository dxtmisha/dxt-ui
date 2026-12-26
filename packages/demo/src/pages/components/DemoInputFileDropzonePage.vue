<script setup lang="ts">
import { ref } from 'vue'
import type { InputFileDropzoneExpose } from '@dxtmisha/constructor/InputFileDropzone'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()

const uploadedNames = ref<string[]>([])
const rejectedNames = ref<string[]>([])
const eventCount = ref<number>(0)
const zeroAcceptedNames = ref<string[]>([])
const zeroRejectedNames = ref<string[]>([])
const singleAcceptedNames = ref<string[]>([])
const blockedEventCount = ref<number>(0)
const exposeRef = ref<InputFileDropzoneExpose>()
const exposeOpened = ref<boolean>(false)
const dynamicDisabled = ref<boolean>(false)
const dynamicForceShow = ref<boolean>(false)
const dynamicValidation = ref<boolean>(true)
const isMounted = ref<boolean>(true)

const formatFiles = (files: File[]): string[] => {
  return files.map(file => `${file.name} (${file.size} B)`)
}

const onFilesAdd = (files: File[]): void => {
  uploadedNames.value = formatFiles(files)
  eventCount.value += 1
  onEvent('add', files.map(file => file.name).join(', '))
}

const onFilesReject = (files: File[]): void => {
  rejectedNames.value = formatFiles(files)
  eventCount.value += 1
  onEvent('reject', files.map(file => file.name).join(', '))
}

const onZeroAdd = (files: File[]): void => {
  zeroAcceptedNames.value = formatFiles(files)
  onEvent('zero:add', files.map(file => file.name).join(', '))
}

const onZeroReject = (files: File[]): void => {
  zeroRejectedNames.value = formatFiles(files)
  onEvent('zero:reject', files.map(file => file.name).join(', '))
}

const onSingleAdd = (files: File[]): void => {
  singleAcceptedNames.value = formatFiles(files)
  onEvent('single:add', files.map(file => file.name).join(', '))
}

const onBlockedEvent = (): void => {
  blockedEventCount.value += 1
}

const resetBasicLog = (): void => {
  uploadedNames.value = []
  rejectedNames.value = []
  eventCount.value = 0
  onEvent('reset', '')
}

const callOpen = (): void => {
  exposeRef.value?.open()
  exposeOpened.value = true
}
</script>

<template>
  <DemoLinkBlack />
  <D1Page label="InputFileDropzone">
    <D1Section description="Composite file dropzone input with integrated label, message containers, and drag-and-drop upload">
      <D1Block label="General Usage & Constraints">
        <D1Group label="Accept, Multiple & MaxFileSize (<= 512 B)">
          <DemoFlex>
            <D1Button
              label="Clear Upload Log"
              data-testid="ifd-clear-log"
              @click="resetBasicLog"
            />
          </DemoFlex>
          <D1InputFileDropzone
            label="Upload documents"
            helper-message="Accepts .txt and images up to 512 bytes"
            accept=".txt,image/*"
            :multiple="true"
            :max-file-size="512"
            data-testid="ifd-basic"
            @add="onFilesAdd"
            @reject="onFilesReject"
          />
          <DemoValue label="Accepted" :value="uploadedNames.join('; ')" data-testid="ifd-files-val" />
          <DemoValue label="Rejected" :value="rejectedNames.join('; ')" data-testid="ifd-rejected-val" />
          <DemoValue label="Last Event" :value="eventName" data-testid="ifd-event-log" />
          <DemoValue label="Event Count" :value="eventCount" data-testid="ifd-event-count" />
        </D1Group>

        <D1Group label="Rich Dropzone Props (icon, label, description, required, single file)">
          <D1InputFileDropzone
            label="Identity Verification"
            :required="true"
            dropzone-icon="cloud_upload"
            dropzone-label="Upload passport scan"
            dropzone-description="Single file: PNG, JPEG or .txt"
            accept="image/png,image/jpeg,.txt"
            :multiple="false"
            helper-message="Required single attachment"
            data-testid="ifd-rich"
            @add="onSingleAdd"
          />
          <DemoValue label="Single Accepted" :value="singleAcceptedNames.join('; ')" data-testid="ifd-single-val" />
        </D1Group>

        <D1Group label="Custom textDropzone Fallback (without #default slot)">
          <D1InputFileDropzone
            label="Invoice Upload"
            text-dropzone="Drop invoice PDF or click to browse"
            dropzone-icon="upload"
            data-testid="ifd-text-dropzone"
          />
        </D1Group>

        <D1Group label="Validation & Warning Messages">
          <DemoFlex>
            <D1Button
              :label="dynamicValidation ? 'Clear Validation' : 'Trigger Validation'"
              data-testid="ifd-toggle-validation"
              @click="dynamicValidation = !dynamicValidation"
            />
          </DemoFlex>
          <D1InputFileDropzone
            label="Required attachments"
            :validation-message="dynamicValidation ? 'At least one file is required' : undefined"
            warning-message="Large files are automatically skipped"
            data-testid="ifd-validation"
          />
        </D1Group>
      </D1Block>

      <D1Block label="States (Disabled, Readonly, ForceShowMessage, Skeleton)">
        <D1Group label="Interactive Toggle & Readonly">
          <DemoFlex>
            <D1Button
              :label="dynamicDisabled ? 'Enable Dropzone' : 'Disable Dropzone'"
              data-testid="ifd-toggle-disabled"
              @click="dynamicDisabled = !dynamicDisabled"
            />
            <D1Button
              :label="dynamicForceShow ? 'Hide Disabled Message' : 'Force Show Message'"
              data-testid="ifd-toggle-force-show"
              @click="dynamicForceShow = !dynamicForceShow"
            />
          </DemoFlex>
          <D1InputFileDropzone
            label="Toggleable Disabled Dropzone"
            :disabled="dynamicDisabled"
            helper-message="Controlled via button above"
            data-testid="ifd-disabled"
            @add="onBlockedEvent"
            @reject="onBlockedEvent"
          />
          <D1InputFileDropzone
            label="Readonly Dropzone"
            :readonly="true"
            helper-message="Upload is locked in readonly mode"
            data-testid="ifd-readonly"
            @add="onBlockedEvent"
            @reject="onBlockedEvent"
          />
          <D1InputFileDropzone
            label="Disabled With Validation"
            :disabled="true"
            :force-show-message="dynamicForceShow"
            validation-message="Validation shown only with forceShowMessage"
            data-testid="ifd-disabled-validation"
          />
          <DemoValue label="Blocked Event Count" :value="blockedEventCount" data-testid="ifd-blocked-count" />
        </D1Group>

        <D1Group label="Skeleton">
          <D1Skeleton :active="true">
            <D1InputFileDropzone
              :is-skeleton="true"
              label="Loading Dropzone"
              dropzone-icon="upload"
              dropzone-label="Loading upload area"
              helper-message="Preparing upload area"
              data-testid="ifd-skeleton"
            />
          </D1Skeleton>
        </D1Group>
      </D1Block>

      <D1Block label="Slots, dropzoneAttrs & Expose API">
        <D1Group label="Custom Slots (#label, #default) & open()">
          <DemoFlex>
            <D1Button label="Open File Dialog" data-testid="ifd-btn-open" @click="callOpen" />
            <DemoValue label="open() Called" :value="exposeOpened" data-testid="ifd-open-called" />
          </DemoFlex>
          <D1InputFileDropzone
            ref="exposeRef"
            text-dropzone="Drop files here or click to browse"
            data-testid="ifd-slots"
            @add="onFilesAdd"
          >
            <template #label>
              <strong data-testid="ifd-slot-label">Custom Slot Label</strong>
            </template>
            <template #default>
              <em data-testid="ifd-slot-default">Custom Dropzone Body Slot</em>
            </template>
          </D1InputFileDropzone>
        </D1Group>

        <D1Group label="Forwarded dropzoneAttrs & No-Label Mode">
          <D1InputFileDropzone
            label="With dropzoneAttrs"
            :dropzone-attrs="{ 'data-dropzone-custom': 'enabled', icon: 'upload', label: 'Forwarded Dropzone Label' }"
            data-testid="ifd-dropzone-attrs"
          />
          <D1InputFileDropzone
            dropzone-icon="upload"
            dropzone-label="No Outer Label Dropzone"
            dropzone-description="Verifies aria-labelledby omission and zero dangling for"
            data-testid="ifd-no-label"
          />
        </D1Group>
      </D1Block>

      <D1Block label="Boundary, I18n, RTL & Security">
        <D1Group label="maxFileSize = 0 Boundary">
          <D1InputFileDropzone
            label="Empty files only (maxFileSize: 0)"
            :multiple="true"
            :max-file-size="0"
            helper-message="Accepts 0-byte files, rejects >= 1 byte"
            data-testid="ifd-zero-max"
            @add="onZeroAdd"
            @reject="onZeroReject"
          />
          <DemoValue label="Zero Accepted" :value="zeroAcceptedNames.join('; ')" data-testid="ifd-zero-accepted" />
          <DemoValue label="Zero Rejected" :value="zeroRejectedNames.join('; ')" data-testid="ifd-zero-rejected" />
        </D1Group>

        <D1Group label="Unicode, Emoji & RTL Direction">
          <div dir="rtl" data-testid="ifd-rtl-container">
            <D1InputFileDropzone
              label="تحميل الملفات — Tiếng Việt / Кириллица / 🚀"
              dropzone-icon="upload"
              dropzone-label="اسحب الملفات هنا أو انقر للاختيار"
              dropzone-description="الحد الأقصى 512 بايت · ملفات نصية وصور"
              helper-message="رسالة مساعدة باتجاه من اليمين إلى اليسار"
              data-testid="ifd-unicode-rtl"
            />
          </div>
        </D1Group>

        <D1Group label="Long Unbroken Text & XSS Escaping">
          <DemoBox style="max-width: 260px;" data-testid="ifd-narrow-box">
            <D1InputFileDropzone
              label="Compact Dropzone"
              helper-message="Fits narrow container cleanly"
              data-testid="ifd-narrow"
            />
          </DemoBox>
          <DemoBox style="max-width: 260px;" data-testid="ifd-long-box">
            <D1InputFileDropzone
              label="SuperLongUnbrokenLabelTokenWithoutSpaces1234567890"
              dropzone-label="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
              dropzone-description="BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB"
              helper-message="CCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCC"
              data-testid="ifd-long-text"
            />
          </DemoBox>
          <D1InputFileDropzone
            label="<img src=x onerror=alert(1)>"
            dropzone-label="<script>alert('xss-label')</script>"
            dropzone-description="<svg onload=alert(1)>escaped</svg>"
            helper-message="<b>literal html helper</b>"
            data-testid="ifd-xss"
          />
        </D1Group>
      </D1Block>

      <D1Block label="Layout & Lifecycle">
        <D1Group label="Lifecycle Toggle (v-if Mount/Unmount)">
          <DemoFlex>
            <D1Button
              :label="isMounted ? 'Unmount Dropzone' : 'Mount Dropzone'"
              data-testid="ifd-toggle-mount"
              @click="isMounted = !isMounted"
            />
          </DemoFlex>
          <D1InputFileDropzone
            v-if="isMounted"
            label="Conditional Dropzone"
            data-testid="ifd-conditional"
          />
        </D1Group>
      </D1Block>
    </D1Section>
  </D1Page>
</template>

<style lang="scss"></style>
