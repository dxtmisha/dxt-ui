import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartGrid from './D1ChartGrid.vue'
import { ChartGridWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartGrid',
  component: D1ChartGrid,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartGridWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartGridWikiStorybook.getWiki(),
  args: ChartGridWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartGrid>

export default meta

type Story = StoryObj<typeof meta>

export const ChartGrid: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartGrid },
    setup: () => ({ args }),
    template: `
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartGrid
        v-bind="args"
        :tick-count-x="args.tickCountX ?? 4"
        :tick-count-y="args.tickCountY ?? 4"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartGrid')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    const svg = component?.querySelector('.d1-chartGrid__svg')
    await expect(svg).toBeInTheDocument()
    const lines = component?.querySelectorAll('.d1-chartGrid__line')
    await expect(lines?.length).toBeGreaterThan(0)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartGridVisibility: Story = {
  name: 'Видимость сетки',
  render: () => ({
    components: { D1ChartGrid },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">all</div>
            <D1ChartGrid
              data-testid="grid-visibility-all"
              grid-visibility="all"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">x</div>
            <D1ChartGrid
              data-testid="grid-visibility-x"
              grid-visibility="x"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">y</div>
            <D1ChartGrid
              data-testid="grid-visibility-y"
              grid-visibility="y"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">none</div>
            <D1ChartGrid
              data-testid="grid-visibility-none"
              grid-visibility="none"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const allGrid = canvasElement.querySelector('[data-testid="grid-visibility-all"]')
    const xGrid = canvasElement.querySelector('[data-testid="grid-visibility-x"]')
    const yGrid = canvasElement.querySelector('[data-testid="grid-visibility-y"]')
    const noneGrid = canvasElement.querySelector('[data-testid="grid-visibility-none"]')

    await expect(allGrid?.querySelectorAll('line').length).toBe(6)
    await expect(allGrid?.querySelector('line[y1="100%"]')).toBeNull()
    await expect(xGrid?.querySelectorAll('line').length).toBe(4)
    await expect(yGrid?.querySelectorAll('line').length).toBe(2)
    await expect(yGrid?.querySelector('line[y1="100%"]')).toBeNull()
    await expect(noneGrid?.querySelectorAll('line').length).toBe(0)
  }
}
export const ChartGridLineStyle: Story = {
  name: 'Стиль линий',
  render: () => ({
    components: { D1ChartGrid },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">solid</div>
            <D1ChartGrid
              data-testid="grid-style-solid"
              line-style="solid"
              :tick-count-x="4"
              :tick-count-y="4"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dashed</div>
            <D1ChartGrid
              data-testid="grid-style-dashed"
              line-style="dashed"
              :tick-count-x="4"
              :tick-count-y="4"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dotted</div>
            <D1ChartGrid
              data-testid="grid-style-dotted"
              line-style="dotted"
              :tick-count-x="4"
              :tick-count-y="4"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const solidGrid = canvasElement.querySelector('[data-testid="grid-style-solid"]')
    const dashedGrid = canvasElement.querySelector('[data-testid="grid-style-dashed"]')
    const dottedGrid = canvasElement.querySelector('[data-testid="grid-style-dotted"]')

    await expect(solidGrid).toHaveClass('d1-chartGrid--lineStyle--solid')
    await expect(dashedGrid).toHaveClass('d1-chartGrid--lineStyle--dashed')
    await expect(dottedGrid).toHaveClass('d1-chartGrid--lineStyle--dotted')
  }
}
export const ChartGridShowBaseline: Story = {
  name: 'Базовая линия',
  render: () => ({
    components: { D1ChartGrid },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showBaseline: true</div>
            <D1ChartGrid
              data-testid="grid-baseline-on"
              grid-visibility="x"
              :show-baseline="true"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showBaseline: false</div>
            <D1ChartGrid
              data-testid="grid-baseline-off"
              grid-visibility="x"
              :show-baseline="false"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const baselineOn = canvasElement.querySelector('[data-testid="grid-baseline-on"]')
    const baselineOff = canvasElement.querySelector('[data-testid="grid-baseline-off"]')

    await expect(baselineOn).toHaveClass('d1-chartGrid--showBaseline')
    await expect(baselineOff).not.toHaveClass('d1-chartGrid--showBaseline')
  }
}
export const ChartGridCustomLines: Story = {
  name: 'Пользовательские линии сетки и шкала',
  render: () => ({
    components: { D1ChartGrid },
    setup() {
      const customGridLines = [
        { name: 'origin', x: 0, y: 0 },
        { name: 'quarter', x: 25, y: 25 },
        { name: 'hidden', x: 50, y: 50, line: false },
        { name: 'target', x: 75, y: 80 }
      ]
      return { customGridLines }
    },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">custom gridLines (with 0 and line: false)</div>
            <D1ChartGrid
              data-testid="grid-custom-lines"
              :grid-lines="customGridLines"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :tick-count-x="0"
              :tick-count-y="0"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const customGrid = canvasElement.querySelector('[data-testid="grid-custom-lines"]')
    const lines = customGrid?.querySelectorAll('line')
    await expect(lines?.length).toBe(5)
    await expect(lines?.[0]).toHaveAttribute('x1', '0%')
    await expect(customGrid?.querySelector('line[y1="100%"]')).toBeNull()
    await expect(lines?.[3]).toHaveAttribute('y1', '75%')
  }
}
export const ChartGridTestScaleAndPadding: Story = {
  name: 'Тест: Размеры, разрешение, отступы и свойства stacked',
  render: () => ({
    components: { D1ChartGrid },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">width=400 height=200 res=2 padX=10 padTop=5</div>
            <D1ChartGrid
              data-testid="grid-test-scale"
              :width="400"
              :height="200"
              :resolution="2"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :padding-x="10"
              :padding-y="0"
              :padding-top="5"
              :tick-count-x="3"
              :tick-count-y="3"
              stacked-x
              stacked-y
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">padY=8 padTop=6 vertical plot bounds</div>
            <D1ChartGrid
              data-testid="grid-test-padding-y"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :padding-y="8"
              :padding-top="6"
              :tick-count-x="3"
              :tick-count-y="3"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const grid = canvasElement.querySelector('[data-testid="grid-test-scale"]')
    const svg = grid?.querySelector('svg')
    const lines = grid?.querySelectorAll('line')

    await expect(svg).toHaveAttribute('viewBox', '0 0 200 100')
    await expect(lines?.length).toBe(5)
    await expect(lines?.[0]).toHaveAttribute('stroke-width', '0.5')
    await expect(lines?.[0]).toHaveAttribute('x1', '10%')
    await expect(lines?.[0]).toHaveAttribute('y1', '10%')
    await expect(lines?.[2]).toHaveAttribute('x1', '90%')

    const paddingYGrid = canvasElement.querySelector('[data-testid="grid-test-padding-y"]')
    const paddingYLines = paddingYGrid?.querySelectorAll('line')
    await expect(paddingYLines?.length).toBe(6)
    await expect(paddingYLines?.[0]).toHaveAttribute('y1', '20%')
    await expect(paddingYLines?.[0]).toHaveAttribute('y2', '92%')
  }
}
export const ChartGridTestCombinationsAndBoundaries: Story = {
  name: 'Тест: Комбинации свойств, равные границы, невалидное разрешение и атрибуты',
  render: () => ({
    components: { D1ChartGrid },
    setup() {
      const centerLine = [{ name: 'center', x: 50, y: 50 }]
      return { centerLine }
    },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">x + dashed + showBaseline=false</div>
            <D1ChartGrid
              data-testid="grid-test-combo-x"
              grid-visibility="x"
              line-style="dashed"
              :show-baseline="false"
              :tick-count-x="3"
              :tick-count-y="3"
              class="custom-grid-class"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">y + dotted + showBaseline=true</div>
            <D1ChartGrid
              data-testid="grid-test-combo-y"
              grid-visibility="y"
              line-style="dotted"
              :show-baseline="true"
              :tick-count-x="3"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">equal bounds + res=0 + padX=50</div>
            <D1ChartGrid
              data-testid="grid-test-boundary"
              :grid-lines="centerLine"
              :min-x="50"
              :max-x="50"
              :min-y="50"
              :max-y="50"
              :resolution="0"
              :padding-x="50"
              :tick-count-x="3"
              :tick-count-y="0"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const comboX = canvasElement.querySelector('[data-testid="grid-test-combo-x"]')
    await expect(comboX).toHaveClass('d1-chartGrid--lineStyle--dashed')
    await expect(comboX).toHaveClass('custom-grid-class')
    await expect(comboX).not.toHaveClass('d1-chartGrid--showBaseline')
    await expect(comboX?.querySelector('svg')).not.toHaveAttribute('viewBox')
    await expect(comboX?.querySelectorAll('line').length).toBe(3)
    await expect(comboX?.querySelector('line')).not.toHaveAttribute('stroke-linecap')

    const comboY = canvasElement.querySelector('[data-testid="grid-test-combo-y"]')
    await expect(comboY).toHaveClass('d1-chartGrid--lineStyle--dotted')
    await expect(comboY).toHaveClass('d1-chartGrid--showBaseline')
    await expect(comboY?.querySelectorAll('line').length).toBe(2)
    await expect(comboY?.querySelector('line[y1="100%"]')).toBeNull()

    const boundary = canvasElement.querySelector('[data-testid="grid-test-boundary"]')
    const boundaryLines = boundary?.querySelectorAll('line')
    await expect(boundaryLines?.length).toBe(5)
    await expect(boundaryLines?.[0]).toHaveAttribute('stroke-width', '1')
    await expect(boundaryLines?.[0]).toHaveAttribute('x1', '50%')
    await expect(boundaryLines?.[4]).toHaveAttribute('y1', '50%')
  }
}
// :story-items [!] System label / Системная метка
