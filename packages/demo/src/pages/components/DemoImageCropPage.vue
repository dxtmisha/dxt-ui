<script setup lang="ts">
import { ref, shallowRef } from 'vue'
import { isObjectNotArray } from '@dxtmisha/functional'
import type { CropAreaCoordinator } from '@dxtmisha/constructor/CropArea'
import type { ImageEventData } from '@dxtmisha/constructor/Image'
import type { ImageCropProps } from '@dxtmisha/constructor/ImageCrop'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const makeSampleSvg = (width: number, height: number, colorStart: string, colorEnd: string): string => {
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">`
    + `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${colorStart}"/><stop offset="100%" stop-color="${colorEnd}"/></linearGradient></defs>`
    + `<rect width="${width}" height="${height}" fill="url(#g)"/>`
    + `<circle cx="${Math.round(width * 0.72)}" cy="${Math.round(height * 0.28)}" r="${Math.round(Math.min(width, height) * 0.14)}" fill="rgba(255,255,255,0.3)"/>`
    + `<path d="M0 ${Math.round(height * 0.75)} L${Math.round(width * 0.35)} ${Math.round(height * 0.45)} L${Math.round(width * 0.68)} ${Math.round(height * 0.65)} L${width} ${Math.round(height * 0.4)} L${width} ${height} L0 ${height} Z" fill="rgba(15,23,42,0.35)"/>`
    + '</svg>'
  )
}

const makeSampleSvgMarkup = (width: number, height: number, colorStart: string, colorEnd: string): string => {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">`
    + `<rect width="${width}" height="${height}" fill="${colorStart}"/>`
    + `<circle cx="${Math.round(width / 2)}" cy="${Math.round(height / 2)}" r="${Math.round(Math.min(width, height) * 0.3)}" fill="${colorEnd}"/>`
    + '</svg>'
}

const demoImageStandard = makeSampleSvg(600, 400, '#2563eb', '#9333ea')
const demoImageLandscape = makeSampleSvg(800, 400, '#0f766e', '#0284c7')
const demoImagePortrait = makeSampleSvg(400, 600, '#be185d', '#f97316')
const demoImageSquare = makeSampleSvg(480, 480, '#4f46e5', '#06b6d4')

const pictureImage = {
  value: demoImageSquare,
  picture: [{ media: '(min-width: 640px)', srcset: demoImageLandscape }]
}
const srcsetImage = { value: demoImageSquare, srcset: demoImagePortrait + ' 1x' }
const brokenImageData = 'data:image/png;base64,invalid'
const responsiveSource = shallowRef<ImageCropProps['image']>(pictureImage)
const loadedSize = ref<string>()

const setFileSource = (): void => {
  if (typeof File === 'undefined') {
    return
  }

  const file = new File(
    [makeSampleSvgMarkup(500, 300, '#059669', '#f59e0b')],
    'sample-crop.svg',
    { type: 'image/svg+xml' }
  )

  responsiveSource.value = { value: file }
}

/**
 * Displays the dimensions reported by the selected image.
 *
 * Показывает размеры, полученные при загрузке выбранного изображения.
 * @param event image load details / данные события загрузки изображения
 */
const showLoadedSize = (event: ImageEventData): void => {
  if (isObjectNotArray(event.image)) {
    loadedSize.value = `${event.image.width} × ${event.image.height}`
  }
}

const coordinator = ref<CropAreaCoordinator>([15, 20, 15, 20])
const valueCoord = ref<CropAreaCoordinator>([10, 10, 10, 10])
const keyboardCoord = ref<CropAreaCoordinator>([20, 20, 20, 20])
const edgesCoord = ref<CropAreaCoordinator>([15, 15, 15, 15])
const boundaryCoord = ref<CropAreaCoordinator>([10, 10, 10, 10])
const toggleDisabled = ref<boolean>(false)
const toggleReadonly = ref<boolean>(false)
const disabledTop = ref<boolean>(false)
const disabledRight = ref<boolean>(false)
const disabledBottom = ref<boolean>(false)
const disabledLeft = ref<boolean>(false)
const isMounted = ref<boolean>(true)
const slotBoundaryText = 'Tiếng Việt · العربية · 🖼️ · SuperLongUnbrokenCropOverlayLabelToken1234567890 · <img src=x onerror=alert(1)>'

const { eventName, onEvent } = useDemoEvent()
const eventCount = ref<number>(0)
const eventPayload = ref<string>('No events triggered yet')

const handleTrackEvent = (name: string, payload: unknown): void => {
  onEvent(name, payload)
  eventCount.value += 1
  if (name === 'load' && isObjectNotArray(payload) && 'type' in payload) {
    const imageInfo = isObjectNotArray((payload as ImageEventData).image)
      ? `${((payload as ImageEventData).image as { width: number, height: number }).width}x${((payload as ImageEventData).image as { width: number, height: number }).height}`
      : String((payload as ImageEventData).image ?? '')
    eventPayload.value = JSON.stringify({ type: (payload as ImageEventData).type, image: imageInfo })
    return
  }
  eventPayload.value = JSON.stringify(payload)
}
</script>

<template>
  <DemoLinkBlack />
  <D1Page label="ImageCrop">
    <D1Section description="Interactive image cropping component combining an image display with an overlay crop area">
      <D1Group label="Basic (Interactive v-model)">
        <DemoFlex>
          <D1Button label="Center 50%" data-testid="ic-preset-center" @click="coordinator = [25, 25, 25, 25]" />
          <D1Button label="Wide Banner" data-testid="ic-preset-wide" @click="coordinator = [30, 5, 30, 5]" />
          <D1Button label="Reset" data-testid="ic-preset-reset" @click="coordinator = [0, 0, 0, 0]" />
        </DemoFlex>
        <div class="demo-image-crop-page__item">
          <D1ImageCrop
            data-testid="ic-basic"
            :image="demoImageStandard"
            alt="Interactive crop sample"
            v-model="coordinator"
          />
        </div>
        <DemoValue :value="coordinator" label="Coordinates [top, right, bottom, left]" />
      </D1Group>

      <D1Group label="Value Prop & v-model:value">
        <DemoFlex>
          <D1Button label="Set [20, 15, 20, 15]" data-testid="ic-value-set" @click="valueCoord = [20, 15, 20, 15]" />
        </DemoFlex>
        <div class="demo-image-crop-page__item">
          <D1ImageCrop
            data-testid="ic-value"
            :image="demoImageSquare"
            alt="Square crop sample"
            v-model:value="valueCoord"
          />
        </div>
        <DemoValue :value="valueCoord" label="v-model:value" />
      </D1Group>

      <D1Group label="States (Disabled & Readonly)">
        <DemoFlex>
          <D1Button
            :label="toggleDisabled ? 'Enable' : 'Disable'"
            data-testid="ic-toggle-disabled"
            @click="toggleDisabled = !toggleDisabled"
          />
          <D1Button
            :label="toggleReadonly ? 'Editable' : 'Readonly'"
            outline
            data-testid="ic-toggle-readonly"
            @click="toggleReadonly = !toggleReadonly"
          />
        </DemoFlex>
        <div class="demo-image-crop-page__item">
          <D1ImageCrop
            data-testid="ic-state-toggle"
            :image="demoImageStandard"
            alt="Toggle state sample"
            :value="[20, 20, 20, 20]"
            :disabled="toggleDisabled"
            :readonly="toggleReadonly"
          />
        </div>
      </D1Group>

      <D1Group label="Crop Area Controls & Keyboard">
        <DemoFlex>
          <D1Button label="Reset Keyboard Crop" data-testid="ic-keyboard-reset" @click="keyboardCoord = [20, 20, 20, 20]" />
        </DemoFlex>
        <div class="demo-image-crop-page__item">
          <D1ImageCrop
            data-testid="ic-keyboard"
            :image="demoImageStandard"
            alt="Keyboard crop sample"
            v-model="keyboardCoord"
            :crop-area-attrs="{ min: 20, max: 80, step: 5, role: 'group', 'aria-label': 'Keyboard crop area' }"
          />
        </div>
        <DemoValue :value="keyboardCoord" label="Keyboard coordinates (min=20, max=80, step=5)" />

        <DemoFlex>
          <D1Button :label="disabledTop ? 'Enable Top' : 'Disable Top'" :outline="!disabledTop" data-testid="ic-edge-top" @click="disabledTop = !disabledTop" />
          <D1Button :label="disabledRight ? 'Enable Right' : 'Disable Right'" :outline="!disabledRight" data-testid="ic-edge-right" @click="disabledRight = !disabledRight" />
          <D1Button :label="disabledBottom ? 'Enable Bottom' : 'Disable Bottom'" :outline="!disabledBottom" data-testid="ic-edge-bottom" @click="disabledBottom = !disabledBottom" />
          <D1Button :label="disabledLeft ? 'Enable Left' : 'Disable Left'" :outline="!disabledLeft" data-testid="ic-edge-left" @click="disabledLeft = !disabledLeft" />
        </DemoFlex>
        <div class="demo-image-crop-page__item">
          <D1ImageCrop
            data-testid="ic-edges"
            :image="demoImageSquare"
            alt="Edge lock crop sample"
            v-model="edgesCoord"
            :crop-area-attrs="{
              disabledTop,
              disabledRight,
              disabledBottom,
              disabledLeft
            }"
          />
        </div>
        <DemoValue :value="edgesCoord" label="Edge-locked coordinates" />
      </D1Group>

      <D1Group label="Different Aspect Ratios (Landscape & Portrait)">
        <D1Grid>
          <D1GridItem :base="'2'">
            <div class="demo-image-crop-page__grid">
              <D1ImageCrop
                data-testid="ic-landscape"
                :image="demoImageLandscape"
                alt="Landscape sample"
                :value="[10, 10, 10, 10]"
              />
            </div>
          </D1GridItem>
          <D1GridItem :base="'2'">
            <div class="demo-image-crop-page__grid">
              <D1ImageCrop
                data-testid="ic-portrait"
                :image="demoImagePortrait"
                alt="Portrait sample"
                :value="[15, 15, 15, 15]"
              />
            </div>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Attributes & Default Slot">
        <div class="demo-image-crop-page__item">
          <D1ImageCrop
            data-testid="ic-slot"
            :image="demoImageStandard"
            alt="Accessible alt text"
            :value="[12, 12, 12, 12]"
            :image-attrs="{ class: 'demo-image-crop-page__custom-img' }"
            :crop-area-attrs="{ disabledLeft: true }"
          >
            <div class="demo-image-crop-page__badge">Slot Overlay</div>
          </D1ImageCrop>
        </div>
      </D1Group>

      <D1Group label="Events">
        <div class="demo-image-crop-page__item">
          <D1ImageCrop
            data-testid="ic-events"
            :image="demoImageStandard"
            alt="Events crop sample"
            :value="[10, 10, 10, 10]"
            @load="handleTrackEvent('load', $event)"
            @resize="handleTrackEvent('resize', $event)"
            @update:model-value="handleTrackEvent('update:modelValue', $event)"
            @update:value="handleTrackEvent('update:value', $event)"
          />
        </div>
        <DemoValue :value="eventName" label="Last Event" />
        <DemoValue :value="eventCount" label="Event Count" />
        <DemoValue :value="eventPayload" label="Event Payload" />
      </D1Group>

      <D1Group label="Boundary & Narrow Container">
        <DemoBox class="demo-image-crop-page__narrow">
          <div class="demo-image-crop-page__grid">
            <D1ImageCrop
              data-testid="ic-narrow"
              :image="demoImageStandard"
              alt="Narrow container sample"
              :value="[40, 40, 40, 40]"
            />
          </div>
        </DemoBox>

        <div class="demo-image-crop-page__empty">
          <D1ImageCrop
            data-testid="ic-empty"
            :image="undefined"
            alt="Empty image sample"
            :value="[10, 10, 10, 10]"
          />
        </div>

        <DemoFlex>
          <D1Button label="Zero [0,0,0,0]" data-testid="ic-boundary-zero" @click="boundaryCoord = [0, 0, 0, 0]" />
          <D1Button label="Over [100,0,0,0]" data-testid="ic-boundary-over" @click="boundaryCoord = [100, 0, 0, 0]" />
          <D1Button label="Negative [-10,120,0,0]" data-testid="ic-boundary-neg" @click="boundaryCoord = [-10, 120, 0, 0]" />
        </DemoFlex>
        <div class="demo-image-crop-page__item">
          <D1ImageCrop
            data-testid="ic-boundary-coords"
            :image="demoImageStandard"
            alt="Boundary coordinates sample"
            v-model="boundaryCoord"
          />
        </div>
        <DemoValue :value="boundaryCoord" label="Boundary coordinates" />

        <div class="demo-image-crop-page__item">
          <D1ImageCrop
            data-testid="ic-unicode-xss"
            :image="demoImageStandard"
            :alt="slotBoundaryText"
            :value="[12, 12, 12, 12]"
          >
            <div class="demo-image-crop-page__badge demo-image-crop-page__badge--wrap">{{ slotBoundaryText }}</div>
          </D1ImageCrop>
        </div>
      </D1Group>

      <D1Group label="Lifecycle (v-if Mount / Unmount)">
        <DemoFlex>
          <D1Button
            :label="isMounted ? 'Unmount' : 'Mount'"
            data-testid="ic-toggle-mount"
            @click="isMounted = !isMounted"
          />
        </DemoFlex>
        <div v-if="isMounted" class="demo-image-crop-page__item">
          <D1ImageCrop
            data-testid="ic-lifecycle"
            :image="demoImageSquare"
            alt="Lifecycle sample"
            :value="[15, 15, 15, 15]"
          />
        </div>
      </D1Group>

      <D1Group label="Responsive image sources">
        <DemoFlex>
          <D1Button label="Picture" data-testid="ic-picture" @click="responsiveSource = pictureImage"/>
          <D1Button label="Srcset" data-testid="ic-srcset" @click="responsiveSource = srcsetImage"/>
          <D1Button label="File (SVG)" data-testid="ic-file" @click="setFileSource"/>
          <D1Button label="Broken image" data-testid="ic-broken" @click="responsiveSource = brokenImageData"/>
          <D1Button label="Clear image" data-testid="ic-clear" @click="responsiveSource = undefined"/>
        </DemoFlex>
        <div class="demo-image-crop-page__item">
          <D1ImageCrop
            data-testid="ic-responsive"
            :image="responsiveSource"
            alt="Responsive crop sample"
            :value="[10, 15, 10, 15]"
            @load="showLoadedSize"
          />
        </div>
        <DemoValue label="Loaded size" :value="responsiveSource ? loadedSize : 'No image'"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-image-crop-page {
  &__item {
    position: relative;
    width: 100%;
    max-width: 600px;
  }

  &__grid {
    position: relative;
    width: 100%;
  }

  &__empty {
    position: relative;
    width: 100%;
    max-width: 320px;
    min-height: 96px;
    border: 1px dashed rgba(100, 116, 139, 0.45);
    border-radius: 8px;
  }

  &__badge {
    position: absolute;
    inset-block-start: 8px;
    inset-inline-start: 8px;
    max-width: calc(100% - 16px);
    padding: 4px 8px;
    border-radius: 6px;
    background: rgba(15, 23, 42, 0.75);
    color: #fff;
    font-size: 12px;
    pointer-events: none;

    &--wrap {
      overflow-wrap: anywhere;
      word-break: break-word;
    }
  }

  &__narrow {
    max-width: 260px;
  }
}
</style>
