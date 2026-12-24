<script setup lang="ts">
import { ref } from 'vue'
import type {
  DraggableWrapperEventParameters,
  DraggableWrapperExpose
} from '@dxtmisha/constructor/DraggableWrapper'
import type {
  SelectableAreaEventParameters,
  SelectableAreaExpose
} from '@dxtmisha/constructor/SelectableArea'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'
import DemoSectionSelectableAreaList from '../../components/Section/SelectableArea/DemoSectionSelectableAreaList.vue'

const { eventName, onEvent } = useDemoEvent()

const selectedBasic = ref<string[]>(['item-2'])
const selectedModelSelected = ref<string[]>(['item-1'])
const selectedActive = ref<string[]>([])
const selectedDisabled = ref<string[]>(['item-1'])
const selectedSingleProp = ref<string>('item-3')
const selectedAccessible = ref<string[]>(['option-1'])
const selectedEvents = ref<string | string[]>([])
const selectedBoundary = ref<string[]>([])
const isLifecycleMounted = ref<boolean>(true)
const isDynamicDisabled = ref<boolean>(true)
const selectedInput = ref<string[]>([])

const selectableAreaRef = ref<SelectableAreaExpose | null>(null)
const eventDetail = ref<string>('No selection event yet')

const accessibleItems = [
  { id: 'option-1', label: 'Option 1' },
  { id: 'option-2', label: 'Option 2' },
  { id: 'option-3', label: 'Option 3' },
  { id: 'option-4', label: 'Option 4' }
] as const

const specialValues = [
  { id: '0', label: '0 (Numeric Zero)' },
  { id: 'item "quoted"', label: 'Quoted value' },
  { id: 'Привет · Học tiếng Việt · 🚀', label: 'Unicode · Tiếng Việt' },
  { id: '<img src=x onerror=alert(1)>', label: 'XSS Literal' },
  { id: 'very-long-unbroken-value-without-spaces-0123456789', label: 'Long Unbroken Value' }
] as const

const onSelected = (parameters: SelectableAreaEventParameters): void => {
  onEvent('selected', parameters)
  eventDetail.value = `selected: ${JSON.stringify(parameters.selected)} | focus: ${String(parameters.focus)} | count: ${parameters.items.length}`
}

const onUpdateModelEvent = (name: string, values: string | string[]): void => {
  onEvent(name, values)
  eventDetail.value = `${name}: ${JSON.stringify(values)}`
}

const resetExpose = (): void => {
  selectableAreaRef.value?.reset()
}

const setSelectedExpose = (): void => {
  selectableAreaRef.value?.setSelected(['item-1', 'item-3', 'item-5'])
}

const setSingleSelectedExpose = (): void => {
  selectableAreaRef.value?.setSelected('item-2')
}

interface SelectableDraggableItem {
  value: string
  label: string
}

const createInitialDraggableItems = (): SelectableDraggableItem[] => [
  { value: 'drag-1', label: 'Card 1' },
  { value: 'drag-2', label: 'Card 2' },
  { value: 'drag-3', label: 'Card 3' },
  { value: 'drag-4', label: 'Card 4' },
  { value: 'drag-5', label: 'Card 5' },
  { value: 'drag-6', label: 'Card 6' }
]

const selectedDraggable = ref<string[]>(['drag-1', 'drag-2'])
const draggableItems = ref<SelectableDraggableItem[]>(createInitialDraggableItems())
const draggableAreaRef = ref<DraggableWrapperExpose | null>(null)
const draggableLastMove = ref<string>('No drag reorder yet')

const onPositionDraggable = (parameters: DraggableWrapperEventParameters): void => {
  onEvent('draggable-position', parameters)

  if (draggableAreaRef.value) {
    draggableItems.value = draggableAreaRef.value.toNewPosition(draggableItems.value, parameters)
  }

  draggableLastMove.value = `moved: ${JSON.stringify(parameters.valueSelection)} -> ${String(parameters.valueTo)} (${parameters.before ? 'before' : 'after'})`
}

const resetDraggableDemo = (): void => {
  draggableItems.value = createInitialDraggableItems()
  selectedDraggable.value = ['drag-1', 'drag-2']
  draggableLastMove.value = 'No drag reorder yet'
}

const setModelValue = (values: string[]): void => {
  selectedBasic.value = values
}
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="SelectableArea">
    <D1Section description="A wrapper component that enables selection of its child items via click, shift-click, meta-click, or by drawing a selection rectangle (lasso)">
      <D1Group label="Basic Selection (Click, Shift+Click, Ctrl/Meta+Click, Lasso Drag)">
        <DemoFlex align="center">
          <D1Button label="Select 1 & 4" @click="setModelValue(['item-1', 'item-4'])"/>
          <D1Button label="Clear Selection" @click="setModelValue([])"/>
        </DemoFlex>
        <D1SelectableArea v-model:selected="selectedBasic">
          <template #default="{ className, classClick, onClick }">
            <DemoSectionSelectableAreaList
              :class-name="className"
              :class-click="classClick"
              :on-click="onClick"
            />
          </template>
        </D1SelectableArea>
        <DemoValue label="v-model:selected" :value="selectedBasic"/>

        <DemoFlex align="center">
          <D1Button label="Set modelSelected [2, 6]" outline @click="selectedModelSelected = ['item-2', 'item-6']"/>
          <D1Button label="Clear modelSelected" outline @click="selectedModelSelected = []"/>
        </DemoFlex>
        <D1SelectableArea v-model:model-selected="selectedModelSelected">
          <template #default="{ className, classClick, onClick }">
            <DemoSectionSelectableAreaList
              :class-name="className"
              :class-click="classClick"
              :on-click="onClick"
            />
          </template>
        </D1SelectableArea>
        <DemoValue label="v-model:model-selected" :value="selectedModelSelected"/>
      </D1Group>

      <D1Group label="Active Mode (Continuous Selection Without Modifiers)">
        <D1SelectableArea active v-model:selected="selectedActive">
          <template #default="{ className, classClick, onClick }">
            <DemoSectionSelectableAreaList
              :class-name="className"
              :class-click="classClick"
              :on-click="onClick"
            />
          </template>
        </D1SelectableArea>
        <DemoValue label="Active Selected" :value="selectedActive"/>
      </D1Group>

      <D1Group label="Disabled State & Dynamic Toggle">
        <DemoFlex align="center">
          <D1Button label="Toggle Disabled" @click="isDynamicDisabled = !isDynamicDisabled"/>
          <DemoValue label="Disabled" :value="isDynamicDisabled"/>
        </DemoFlex>
        <D1SelectableArea :disabled="isDynamicDisabled" v-model:selected="selectedDisabled">
          <template #default="{ className, classClick, onClick }">
            <DemoSectionSelectableAreaList
              :class-name="className"
              :class-click="classClick"
              :on-click="onClick"
            />
          </template>
        </D1SelectableArea>
        <DemoValue label="Disabled Area Selected" :value="selectedDisabled"/>
      </D1Group>

      <D1Group label="Custom Tag, String Selected Format & Scoped Slot (classSelection)">
        <D1SelectableArea tag="section" :selected="selectedSingleProp" aria-label="Custom section selectable area">
          <template #default="{ className, classClick, classSelection, onClick }">
            <DemoFlex>
              <DemoBox
                v-for="item in 4"
                :key="item"
                center
                size="sm"
                :class="[className, classClick, selectedSingleProp === 'item-' + item && classSelection]"
                :data-value="'item-' + item"
                @click="onClick"
              >
                Section Item {{ item }}
              </DemoBox>
            </DemoFlex>
          </template>
        </D1SelectableArea>
        <DemoValue label="Initial String Selected" :value="selectedSingleProp"/>
      </D1Group>

      <D1Group label="Accessibility (Keyboard Selection, ARIA & Full Scoped Slot)">
        <D1SelectableArea
          v-model:selected="selectedAccessible"
          role="listbox"
          aria-multiselectable="true"
          aria-label="Selectable options list"
        >
          <template #default="{ className, classClick, classSelection, onClick, onKeydown, selected }">
            <DemoFlex>
              <DemoBox
                v-for="item in accessibleItems"
                :key="item.id"
                center
                size="sm"
                role="option"
                tabindex="0"
                :aria-selected="selected.includes(item.id)"
                :class="[className, classClick, selected.includes(item.id) && classSelection]"
                :data-value="item.id"
                @click="onClick"
                @keydown="onKeydown"
              >
                {{ item.label }}
              </DemoBox>
            </DemoFlex>
            <DemoValue label="Slot selected" :value="selected"/>
          </template>
        </D1SelectableArea>
      </D1Group>

      <D1Group label="Events & Programmatic Expose (reset, setSelected)">
        <DemoFlex align="center">
          <D1Button label="Select 1, 3, 5 (array)" @click="setSelectedExpose"/>
          <D1Button label="Select item-2 (string)" outline @click="setSingleSelectedExpose"/>
          <D1Button label="Reset (expose)" @click="resetExpose"/>
        </DemoFlex>
        <D1SelectableArea
          ref="selectableAreaRef"
          :selected="selectedEvents"
          @selected="onSelected"
          @update:selected="(values: string | string[]) => { selectedEvents = values; onUpdateModelEvent('update:selected', values) }"
          @update:model-selected="(values: string | string[]) => onUpdateModelEvent('update:modelSelected', values)"
        >
          <template #default="{ className, classClick, onClick }">
            <DemoSectionSelectableAreaList
              :class-name="className"
              :class-click="classClick"
              :on-click="onClick"
            />
          </template>
        </D1SelectableArea>
        <DemoValue label="Event Name" :value="eventName"/>
        <DemoValue label="Event Detail" :value="eventDetail"/>
        <DemoValue label="Selected Model" :value="selectedEvents"/>
      </D1Group>

      <D1Group label="Integration with DraggableWrapper (Multi-Select + Random Drag Reorder)">
        <DemoFlex align="center">
          <D1Button label="Reset Cards" outline @click="resetDraggableDemo"/>
        </DemoFlex>
        <D1SelectableArea
          v-model:selected="selectedDraggable"
          data-testid="selectable-draggable-area"
        >
          <template #default="{ className: selectableClass, classClick: selectableClick, classSelection, onClick: onSelectableClick }">
            <D1DraggableWrapper
              ref="draggableAreaRef"
              :delay="0"
              @position="onPositionDraggable"
            >
              <template #default="{ className: draggableClass, classClick: draggableClick, classPosition, classSelected }">
                <DemoFlex>
                  <DemoBox
                    v-for="item in draggableItems"
                    :key="item.value"
                    center
                    size="sm"
                    :class="[
                      selectableClass,
                      selectableClick,
                      selectedDraggable.includes(item.value) ? classSelection : undefined,
                      draggableClass,
                      draggableClick,
                      classPosition,
                      selectedDraggable.includes(item.value) ? classSelected : undefined
                    ]"
                    :data-value="item.value"
                    @click="onSelectableClick"
                  >
                    {{ item.label }}
                  </DemoBox>
                </DemoFlex>
              </template>
            </D1DraggableWrapper>
          </template>
        </D1SelectableArea>
        <DemoValue label="Draggable Selected" :value="selectedDraggable"/>
        <DemoValue label="Draggable Order" :value="draggableItems.map(item => item.label).join(', ')"/>
        <DemoValue label="Last Reorder" :value="draggableLastMove"/>
      </D1Group>

      <D1Group label="Text Field Inside an Item (Space and Enter Stay in the Field)">
        <D1SelectableArea v-model:selected="selectedInput" data-testid="selectable-input-area">
          <template #default="{ className, classClick, classSelection, onClick, onKeydown, selected }">
            <DemoBox
              size="sm"
              tabindex="0"
              :class="[className, selected.includes('file-1') && classSelection]"
              data-value="file-1"
              @keydown="onKeydown"
            >
              <span :class="classClick" @click="onClick">Report</span>
              <D1Input label="New name"/>
            </DemoBox>
          </template>
        </D1SelectableArea>
        <DemoValue label="Text Field Area Selected" :value="selectedInput"/>
      </D1Group>

      <D1Group label="Boundary Values, Empty Area, Special data-value, Narrow Container & Lifecycle">
        <DemoFlex align="center">
          <D1Button label="Toggle Mount" @click="isLifecycleMounted = !isLifecycleMounted"/>
          <DemoValue label="Mounted" :value="isLifecycleMounted"/>
        </DemoFlex>
        <DemoBox size="sm" class="demo-selectable-area-page__narrow">
          <D1SelectableArea
            v-if="isLifecycleMounted"
            v-model:selected="selectedBoundary"
          >
            <template #default="{ className, classClick, onClick }">
              <DemoFlex>
                <DemoBox
                  v-for="item in specialValues"
                  :key="item.id"
                  size="sm"
                  :class="[className, classClick, 'demo-selectable-area-page__item']"
                  :data-value="item.id"
                  @click="onClick"
                >
                  {{ item.label }}
                </DemoBox>
              </DemoFlex>
            </template>
          </D1SelectableArea>
        </DemoBox>
        <DemoBox size="sm" class="demo-selectable-area-page__narrow">
          <D1SelectableArea aria-label="Empty selectable area"/>
        </DemoBox>
        <DemoValue label="Boundary Selected" :value="selectedBoundary"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-selectable-area-page {
  &__narrow {
    max-width: 280px;
  }

  &__item {
    overflow-wrap: anywhere;
  }
}
</style>
