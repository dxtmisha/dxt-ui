<script setup lang="ts">
import { ref } from 'vue'
import type { CropAreaCoordinator } from '@dxtmisha/constructor/CropArea'
import type { InputFileItemExpose, InputFileItemStatusType } from '@dxtmisha/constructor/InputFileItem'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const SAMPLE_IMAGE_1 = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240">'
  + '<rect width="320" height="240" fill="#dbeafe"/>'
  + '<circle cx="160" cy="110" r="56" fill="#3b82f6"/>'
  + '<rect x="50" y="185" width="220" height="24" rx="8" fill="#1d4ed8"/>'
  + '</svg>'
)

const SAMPLE_IMAGE_2 = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240">'
  + '<rect width="320" height="240" fill="#dcfce7"/>'
  + '<rect x="85" y="45" width="150" height="150" rx="20" fill="#16a34a"/>'
  + '</svg>'
)

const { eventName, onEvent } = useDemoEvent()
const eventCount = ref<number>(0)
const eventLog = ref<string>('No events triggered yet')

const trackEvent = (name: string, payload?: unknown): void => {
  eventCount.value += 1
  onEvent(name, payload)
  eventLog.value = `${eventName.value} #${eventCount.value}: ${payload === undefined ? 'undefined' : String(payload)}`
}

const resetEventLog = (): void => {
  eventCount.value = 0
  eventLog.value = 'No events triggered yet'
}

const exposeRef = ref<InputFileItemExpose>()
const exposeReadout = ref<string>('')
const dynamicDisabled = ref<boolean>(false)
const dynamicReadonly = ref<boolean>(false)
const dynamicSelected = ref<boolean>(false)
const dynamicStatus = ref<InputFileItemStatusType>('idle')
const dynamicCrop = ref<CropAreaCoordinator>([10, 15, 10, 15])
const isMounted = ref<boolean>(true)
const sampleFile = new File(['hello'], 'invoice-2026.pdf', { type: 'application/pdf' })
const sampleImageFile = new File(
  ['<svg xmlns="http://www.w3.org/2000/svg" width="240" height="180"><rect width="240" height="180" fill="#fef3c7"/><circle cx="120" cy="90" r="48" fill="#d97706"/></svg>'],
  'banner-preview.svg',
  { type: 'image/svg+xml' }
)

const cycleStatus = (): void => {
  const order: InputFileItemStatusType[] = ['idle', 'uploading', 'uploaded', 'error']
  const nextIndex = (order.indexOf(dynamicStatus.value) + 1) % order.length
  dynamicStatus.value = order[nextIndex]
}

const updateExternalCrop = (): void => {
  dynamicCrop.value = dynamicCrop.value[0] === 10 ? [20, 20, 20, 20] : [10, 15, 10, 15]
}

const inspectExpose = (): void => {
  const status = exposeRef.value?.getStatus() ?? ''
  const crop = JSON.stringify(exposeRef.value?.getCrop() ?? [])
  const fileName = exposeRef.value?.getFile()?.name ?? ''
  exposeReadout.value = `file=${fileName}, status=${status}, crop=${crop}`
}

const triggerDelete = (): void => {
  exposeRef.value?.delete()
}

const triggerRetry = (): void => {
  exposeRef.value?.retry()
}
</script>

<template>
  <DemoLinkBlack />
  <D1Page label="InputFileItem">
    <D1Section description="Individual file item presentation component with thumbnail preview, upload progress, lifecycle statuses, and action controls">
      <D1Block label="Appearance: List & Statuses">
        <D1Group label="Idle, Uploading (Determinate/Indeterminate/Boolean), Uploaded, Error">
          <div class="d1-flex-column">
            <D1InputFileItem
              appearance="list"
              status="idle"
              :value="{ name: 'contract.pdf', size: 1048576 }"
              data-testid="ifi-list-idle"
            />
            <D1InputFileItem
              appearance="list"
              status="uploading"
              :loading="{ visible: true, value: 1400000 }"
              :value="{ name: 'avatar-upload.jpg', size: 2097152, thumbnail: SAMPLE_IMAGE_1 }"
              data-testid="ifi-list-uploading"
            />
            <D1InputFileItem
              appearance="list"
              status="uploading"
              :loading="{ visible: true }"
              text-loading-file="Syncing to storage..."
              :value="{ name: 'indeterminate-upload.mp4', size: 10485760 }"
              data-testid="ifi-list-uploading-indeterminate"
            />
            <D1InputFileItem
              appearance="list"
              status="idle"
              :loading="true"
              :value="{ name: 'loading-boolean-true.pdf', size: 512000 }"
              data-testid="ifi-list-loading-boolean"
            />
            <D1InputFileItem
              appearance="list"
              status="idle"
              :loading="{ visible: false, value: 50 }"
              :value="{ name: 'loading-hidden-stays-idle.pdf', size: 512000 }"
              data-testid="ifi-list-loading-hidden"
            />
            <D1InputFileItem
              appearance="list"
              status="uploaded"
              :value="{ name: 'landscape.svg', size: 3145728, thumbnail: SAMPLE_IMAGE_2 }"
              data-testid="ifi-list-uploaded"
            />
            <D1InputFileItem
              appearance="list"
              status="error"
              :confirm-delete="false"
              :value="{ name: 'corrupted.zip', size: 5242880 }"
              data-testid="ifi-list-error"
              @delete="(value) => trackEvent('delete', value?.name)"
              @retry="(value) => trackEvent('retry', value?.name)"
            />
          </div>
        </D1Group>
      </D1Block>

      <D1Block label="Appearances: Compact & Tile">
        <D1Group label="Compact (Idle, Uploading, Uploaded, Error, Readonly)">
          <div class="d1-flex-column">
            <D1InputFileItem
              appearance="compact"
              status="idle"
              :value="{ name: 'spec-sheet.pdf', size: 524288 }"
              data-testid="ifi-compact"
            />
            <D1InputFileItem
              appearance="compact"
              status="uploading"
              :loading="{ visible: true, value: 450000 }"
              :value="{ name: 'archive.zip', size: 1048576 }"
              data-testid="ifi-compact-uploading"
            />
            <D1InputFileItem
              appearance="compact"
              status="uploaded"
              :value="{ name: 'done.png', size: 120000 }"
              data-testid="ifi-compact-uploaded"
            />
            <D1InputFileItem
              appearance="compact"
              status="error"
              :confirm-delete="false"
              :value="{ name: 'failed-compact.csv', size: 80000 }"
              data-testid="ifi-compact-error"
              @retry="(value) => trackEvent('retry', value?.name)"
            />
            <D1InputFileItem
              appearance="compact"
              status="uploaded"
              :readonly="true"
              :value="{ name: 'readonly-compact.pdf', size: 92000 }"
              data-testid="ifi-compact-readonly"
            />
          </div>
        </D1Group>

        <D1Group label="Tile (Idle, Uploading, Uploaded, Error, No Thumbnail, Readonly)">
          <DemoFlex>
            <D1InputFileItem
              appearance="tile"
              status="idle"
              :confirm-delete="false"
              :value="{ name: 'photo-1.svg', size: 1200000, thumbnail: SAMPLE_IMAGE_1 }"
              data-testid="ifi-tile"
              @delete="(value) => trackEvent('delete', value?.name)"
            />
            <D1InputFileItem
              appearance="tile"
              status="uploading"
              :loading="{ visible: true, value: 700000 }"
              :value="{ name: 'photo-2.svg', size: 1400000, thumbnail: SAMPLE_IMAGE_2 }"
              data-testid="ifi-tile-uploading"
            />
            <D1InputFileItem
              appearance="tile"
              status="uploaded"
              :value="{ name: 'photo-3.svg', size: 980000, thumbnail: SAMPLE_IMAGE_1 }"
              data-testid="ifi-tile-uploaded"
            />
            <D1InputFileItem
              appearance="tile"
              status="error"
              :confirm-delete="false"
              :value="{ name: 'broken.png', size: 340000 }"
              data-testid="ifi-tile-error"
              @retry="(value) => trackEvent('retry', value?.name)"
            />
            <D1InputFileItem
              appearance="tile"
              status="idle"
              :readonly="true"
              :value="{ name: 'readonly-tile.svg', size: 512000, thumbnail: SAMPLE_IMAGE_2 }"
              data-testid="ifi-tile-readonly"
            />
          </DemoFlex>
        </D1Group>
      </D1Block>

      <D1Block label="States, Focus, Selected, Palettes & Skeleton">
        <D1Group label="Interactive Disabled / Readonly / Selected / Status & Skeleton">
          <DemoFlex>
            <D1Button
              :label="dynamicDisabled ? 'Enable Item' : 'Disable Item'"
              data-testid="ifi-toggle-disabled"
              @click="dynamicDisabled = !dynamicDisabled"
            />
            <D1Button
              :label="dynamicReadonly ? 'Disable Readonly' : 'Enable Readonly'"
              outline
              data-testid="ifi-toggle-readonly"
              @click="dynamicReadonly = !dynamicReadonly"
            />
            <D1Button
              :label="dynamicSelected ? 'Unselect Item' : 'Select Item'"
              outline
              data-testid="ifi-toggle-selected"
              @click="dynamicSelected = !dynamicSelected"
            />
            <D1Button
              :label="`Status: ${dynamicStatus}`"
              outline
              data-testid="ifi-cycle-status"
              @click="cycleStatus"
            />
          </DemoFlex>
          <div class="d1-flex-column">
            <D1InputFileItem
              :selected="true"
              :value="{ name: 'selected-item.pdf', size: 854000 }"
              data-testid="ifi-selected"
            />
            <D1InputFileItem
              :focus="true"
              :value="{ name: 'focused-item.pdf', size: 412000 }"
              data-testid="ifi-focused"
            />
            <D1InputFileItem
              :disabled="dynamicDisabled"
              :readonly="dynamicReadonly"
              :selected="dynamicSelected"
              :status="dynamicStatus"
              :loading="dynamicStatus === 'uploading' ? { visible: true, value: 210000 } : false"
              :confirm-delete="false"
              :value="{ name: 'state-item.docx', size: 420000 }"
              data-testid="ifi-state-toggle"
              @delete="(value) => trackEvent('delete', value?.name)"
              @retry="(value) => trackEvent('retry', value?.name)"
            />
            <D1InputFileItem
              :selected="true"
              :disabled="true"
              :value="{ name: 'selected-disabled.pdf', size: 256000 }"
              data-testid="ifi-selected-disabled"
            />
            <D1Skeleton :active="true">
              <D1InputFileItem
                :is-skeleton="true"
                :value="{ name: 'skeleton-file.pdf', size: 102400 }"
                data-testid="ifi-skeleton"
              />
            </D1Skeleton>
          </div>
        </D1Group>

        <D1Group label="Palettes (Selected & Uploading)">
          <div class="d1-flex-column">
            <D1InputFileItem
              palette="blue"
              :selected="true"
              :value="{ name: 'palette-blue.pdf', size: 102400 }"
              data-testid="ifi-palette-blue"
            />
            <D1InputFileItem
              palette="emerald"
              :selected="true"
              :value="{ name: 'palette-emerald.pdf', size: 204800 }"
              data-testid="ifi-palette-emerald"
            />
            <D1InputFileItem
              palette="red"
              :selected="true"
              :value="{ name: 'palette-red.pdf', size: 307200 }"
              data-testid="ifi-palette-red"
            />
            <D1InputFileItem
              palette="amber"
              status="uploading"
              :loading="{ visible: true, value: 150000 }"
              :value="{ name: 'palette-amber.pdf', size: 300000 }"
              data-testid="ifi-palette-amber"
            />
          </div>
        </D1Group>
      </D1Block>

      <D1Block label="Custom Texts, Icons, Image Override & Crop">
        <D1Group label="Custom Localized Texts & Icons">
          <div class="d1-flex-column">
            <D1InputFileItem
              status="error"
              text-crop="Trim photo"
              text-delete="Remove file"
              text-delete-confirm="Really remove this attachment?"
              text-error="Custom upload failure"
              text-retry="Upload again"
              icon-crop="tune"
              icon-delete="close"
              icon-retry="replay"
              icon-error="warning"
              icon-warning="report"
              :confirm-delete="true"
              :value="{ name: 'custom-error.pdf', size: 256000, thumbnail: SAMPLE_IMAGE_1 }"
              data-testid="ifi-custom-texts"
              @delete="(value) => trackEvent('delete', value?.name)"
              @retry="(value) => trackEvent('retry', value?.name)"
            />
            <D1InputFileItem
              status="uploaded"
              text-upload-success="Saved to cloud"
              icon-success="verified"
              :crop="false"
              :value="{ name: 'no-crop-uploaded.pdf', size: 512000 }"
              data-testid="ifi-no-crop"
            />
            <D1InputFileItem
              status="idle"
              :image="SAMPLE_IMAGE_2"
              :value="{ name: 'image-prop-override.bin', size: 65536 }"
              data-testid="ifi-image-override"
            />
            <D1InputFileItem
              status="idle"
              :crop="true"
              :file="sampleImageFile"
              :value="{ name: 'banner-preview.svg', size: sampleImageFile.size, type: 'image/svg+xml', value: SAMPLE_IMAGE_1, crop: dynamicCrop }"
              data-testid="ifi-crop-image"
              @crop="(value) => trackEvent('crop', JSON.stringify(value?.crop))"
            />
          </div>
          <DemoFlex>
            <D1Button
              label="Update External Crop"
              outline
              data-testid="ifi-update-crop"
              @click="updateExternalCrop"
            />
          </DemoFlex>
        </D1Group>

        <D1Group label="Confirm Delete Dialog (Default confirmDelete: true)">
          <D1InputFileItem
            :confirm-delete="true"
            :crop="false"
            :value="{ name: 'confirm-delete-me.pdf', size: 245760 }"
            data-testid="ifi-confirm-delete"
            @delete="(value) => trackEvent('delete', value?.name)"
          />
        </D1Group>
      </D1Block>

      <D1Block label="Expose API & Events">
        <D1Group label="Programmatic getFile / getStatus / getCrop / delete / retry & Confirm Dialog">
          <DemoFlex>
            <D1Button label="Inspect Expose" data-testid="ifi-btn-inspect" @click="inspectExpose" />
            <D1Button label="Call delete()" outline data-testid="ifi-btn-delete" @click="triggerDelete" />
            <D1Button label="Call retry()" outline data-testid="ifi-btn-retry" @click="triggerRetry" />
            <D1Button label="Reset Event Log" outline data-testid="ifi-btn-reset-log" @click="resetEventLog" />
          </DemoFlex>
          <D1InputFileItem
            ref="exposeRef"
            status="error"
            :file="sampleFile"
            :confirm-delete="false"
            :crop="true"
            :value="{ name: 'invoice-2026.pdf', size: 1024, thumbnail: SAMPLE_IMAGE_1, crop: dynamicCrop }"
            data-testid="ifi-expose"
            @crop="(value) => trackEvent('crop', JSON.stringify(value?.crop))"
            @delete="(value) => trackEvent('delete', value?.name)"
            @retry="(value) => trackEvent('retry', value?.name)"
          />
          <DemoValue :value="exposeReadout" data-testid="ifi-expose-readout" />
          <DemoValue :value="eventLog" data-testid="ifi-event-log" />
        </D1Group>
      </D1Block>

      <D1Block label="Boundary Values, Narrow Container & Lifecycle">
        <D1Group label="Empty, Zero Size, Long Unbroken, Unicode/Emoji, RTL & XSS">
          <div class="d1-flex-column">
            <D1InputFileItem
              data-testid="ifi-empty-value"
            />
            <D1InputFileItem
              :value="{ name: '', size: 0 }"
              data-testid="ifi-zero-size"
            />
            <D1InputFileItem
              :value="{ name: 'SuperLongUnbrokenFilenameWithoutSpacesOrHyphens2026QuarterlyFinancialAuditReportFinalVersion.pdf', size: 123456789 }"
              data-testid="ifi-long-unbroken"
            />
            <D1InputFileItem
              :value="{ name: 'Báo cáo tài chính Tiếng Việt 日本語 📄🚀.docx', size: 409600 }"
              data-testid="ifi-unicode"
            />
            <D1InputFileItem
              dir="rtl"
              :value="{ name: 'تقرير_المشروع_النهائي_2026.pdf', size: 786432 }"
              data-testid="ifi-rtl-item"
            />
            <D1InputFileItem
              :value="{ name: '<img src=x onerror=window.__ifiXss=1>.pdf', size: 1024 }"
              data-testid="ifi-xss"
            />
          </div>
        </D1Group>

        <D1Group label="Narrow Container (max-width: 260px)">
          <DemoBox style="max-width: 260px;" data-testid="ifi-narrow-box">
            <D1InputFileItem
              appearance="list"
              status="uploaded"
              :value="{ name: 'very-long-quarterly-financial-statement-2026-final-v2.pdf', size: 3200000 }"
              data-testid="ifi-narrow"
            />
          </DemoBox>
        </D1Group>

        <D1Group label="Lifecycle Toggle (v-if Mount/Unmount)">
          <DemoFlex>
            <D1Button
              :label="isMounted ? 'Unmount FileItem' : 'Mount FileItem'"
              data-testid="ifi-toggle-mount"
              @click="isMounted = !isMounted"
            />
          </DemoFlex>
          <D1InputFileItem
            v-if="isMounted"
            :value="{ name: 'conditional-file.txt', size: 2048 }"
            data-testid="ifi-conditional"
          />
        </D1Group>
      </D1Block>
    </D1Section>
  </D1Page>
</template>

<style lang="scss"></style>
