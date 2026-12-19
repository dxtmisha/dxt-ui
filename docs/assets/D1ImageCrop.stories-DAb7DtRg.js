import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{a as s,d as c,f as l,l as u,n as d,o as f,s as p,t as m}from"./wiki-DjMatuzr.js";import{i as h,n as g,r as _,t as v}from"./D1ImageCrop-CwclI0Jr.js";var y,b,x,S;function C(){return(C=e((()=>{m(),h(),y=[{name:`alt`,type:`string`},{name:`cropAreaAttrs`,type:`ConstrBind<CropAreaProps>`},{name:`disabled`,type:`boolean`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`modelValue`,type:`CropAreaCoordinator`},{name:`onUpdate:modelValue`,type:`((value: CropAreaCoordinator) => void)`},{name:`onUpdate:value`,type:`((value: CropAreaCoordinator) => void)`},{name:`readonly`,type:`boolean`},{name:`value`,type:`CropAreaCoordinator`}],b=[{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],x=[{name:`load`,description:`Event for the loaded source, including browser-selected responsive candidates / Событие загрузки источника, включая выбранные браузером адаптивные варианты`,properties:[{name:`image`,type:`ImageEventData`}]},{name:`resize`,description:`Event emitted during resizing or moving / Событие, вызываемое при изменении размера или перемещении`,properties:[{name:`parameters`,type:`CropAreaEventParameters`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`CropAreaCoordinator`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`CropAreaCoordinator`}]}],S={component:`ImageCrop`,props:y,slots:b,events:x,defaults:_,wikiDesign:d}})))()}var w;function T(){return(T=e((()=>{l(),f(),C(),w=new c(S.component,S.props,S.defaults,S.wikiDesign,p,o)})))()}var E=t({ImageCrop:()=>M,ImageCropTestResponsiveSources:()=>F,ImageCropTestStatesAndProps:()=>P,ImageCropVModel:()=>N,__namedExportsOrder:()=>I,default:()=>j}),D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{i(),g(),T(),r(),f(),a(),{expect:D,within:O,userEvent:k,waitFor:A}=__STORYBOOK_MODULE_TEST__,j={title:`Ui/ImageCrop`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},M={render:e=>({components:{D1ImageCrop:v},setup:()=>({args:e}),template:`
      <D1ImageCrop
      class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible wiki-storybook-dummy--color--blue"
      v-bind="args"
    />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-imageCrop`);await D(t).toBeInTheDocument(),await D(t?.querySelector(`.d1-imageCrop__body`)).toBeInTheDocument()}},N={name:`v-model`,render:()=>({components:{D1ImageCrop:v},setup(){return{image1:u,coordinator:n([15,20,15,20])}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="ic-vmodel-output">Coordinates [top, right, bottom, left]: {{ coordinator }}</span>
            <button type="button" class="wiki-storybook-button" @click="coordinator = [25, 25, 25, 25]">Center 50%</button>
            <button type="button" class="wiki-storybook-button" @click="coordinator = [0, 0, 0, 0]">Reset</button>
          </div>

          <D1ImageCrop
            class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible wiki-storybook-dummy--color--blue"
            :image="image1"
            v-model="coordinator"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e),r=n.getByTestId(`ic-vmodel-output`);await D(r).toHaveTextContent(`[ 15, 20, 15, 20 ]`),await t(`Update coordinates via Center 50% and Reset buttons`,async()=>{await k.click(n.getByRole(`button`,{name:`Center 50%`})),await D(r).toHaveTextContent(`[ 25, 25, 25, 25 ]`),await k.click(n.getByRole(`button`,{name:`Reset`})),await D(r).toHaveTextContent(`[ 0, 0, 0, 0 ]`)})}},P={name:`Тест: Disabled, readonly, alt, атрибуты и слот по умолчанию`,render:()=>({components:{D1ImageCrop:v},setup(){return{image1:u}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ImageCrop
            data-testid="ic-test-disabled"
            class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible"
            :image="image1"
            alt="Disabled crop alt"
            :value="[10, 10, 10, 10]"
            disabled
            :image-attrs="{ 'data-img-attr': 'ok' }"
          >
            <span data-testid="ic-test-slot">Overlay slot</span>
          </D1ImageCrop>

          <D1ImageCrop
            data-testid="ic-test-readonly"
            class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible"
            :image="image1"
            alt="Readonly crop alt"
            :value="[20, 20, 20, 20]"
            readonly
            :crop-area-attrs="{ disabledTop: true }"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="ic-test-disabled"]`),n=e.querySelector(`[data-testid="ic-test-readonly"]`);await D(t).toHaveAttribute(`aria-disabled`,`true`),await D(t?.querySelector(`[data-testid="ic-test-slot"]`)).toHaveTextContent(`Overlay slot`),await D(t?.querySelector(`img`)).toHaveAttribute(`alt`,`Disabled crop alt`),await D(n?.querySelector(`.d1-imageCrop__cropArea`)).toBeNull()}},F={name:`Тест: Адаптивные источники и резервное изображение`,render:()=>({components:{D1ImageCrop:v},setup(){return{picture:{value:u,picture:[{media:`(min-width: 640px)`,srcset:s}]},srcset:{value:u,srcset:s+` 2x`}}},template:`
        <div class="wiki-storybook-group">
          <D1ImageCrop
            class="wiki-storybook-item wiki-storybook-item--rectangle"
            :image="picture"
            alt="Responsive picture"
          />
          <D1ImageCrop
            class="wiki-storybook-item wiki-storybook-item--rectangle"
            :image="srcset"
            alt="Responsive density"
          />
        </div>
    `}),play:async({canvasElement:e})=>{await A(()=>{let t=e.querySelector(`picture`),n=t?.querySelector(`source`),r=e.querySelector(`img[alt="Responsive density"]`);D(n).toHaveAttribute(`media`,`(min-width: 640px)`),D(n).toHaveAttribute(`srcset`,s),D(t?.querySelector(`img`)).toHaveAttribute(`alt`,`Responsive picture`),D(r).toHaveAttribute(`srcset`,s+` 2x`),D(r).toHaveAttribute(`src`,u)})}},I=[`ImageCrop`,`ImageCropVModel`,`ImageCropTestStatesAndProps`,`ImageCropTestResponsiveSources`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ImageCrop },
    setup: () => ({ args }),
    template: \`
      <D1ImageCrop
      class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible wiki-storybook-dummy--color--blue"
      v-bind="args"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-imageCrop')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelector('.d1-imageCrop__body')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'v-model',
  render: () => ({
    components: { D1ImageCrop },
    setup() {
      return {
        image1,
        coordinator: ref([15, 20, 15, 20])
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="ic-vmodel-output">Coordinates [top, right, bottom, left]: {{ coordinator }}</span>
            <button type="button" class="wiki-storybook-button" @click="coordinator = [25, 25, 25, 25]">Center 50%</button>
            <button type="button" class="wiki-storybook-button" @click="coordinator = [0, 0, 0, 0]">Reset</button>
          </div>

          <D1ImageCrop
            class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible wiki-storybook-dummy--color--blue"
            :image="image1"
            v-model="coordinator"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const output = canvas.getByTestId('ic-vmodel-output')
    await expect(output).toHaveTextContent('[ 15, 20, 15, 20 ]')

    await step('Update coordinates via Center 50% and Reset buttons', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Center 50%' }))
      await expect(output).toHaveTextContent('[ 25, 25, 25, 25 ]')

      await userEvent.click(canvas.getByRole('button', { name: 'Reset' }))
      await expect(output).toHaveTextContent('[ 0, 0, 0, 0 ]')
    })
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Disabled, readonly, alt, атрибуты и слот по умолчанию',
  render: () => ({
    components: { D1ImageCrop },
    setup() {
      return { image1 }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ImageCrop
            data-testid="ic-test-disabled"
            class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible"
            :image="image1"
            alt="Disabled crop alt"
            :value="[10, 10, 10, 10]"
            disabled
            :image-attrs="{ 'data-img-attr': 'ok' }"
          >
            <span data-testid="ic-test-slot">Overlay slot</span>
          </D1ImageCrop>

          <D1ImageCrop
            data-testid="ic-test-readonly"
            class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible"
            :image="image1"
            alt="Readonly crop alt"
            :value="[20, 20, 20, 20]"
            readonly
            :crop-area-attrs="{ disabledTop: true }"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const disabledComponent = canvasElement.querySelector('[data-testid="ic-test-disabled"]')
    const readonlyComponent = canvasElement.querySelector('[data-testid="ic-test-readonly"]')

    await expect(disabledComponent).toHaveAttribute('aria-disabled', 'true')
    await expect(disabledComponent?.querySelector('[data-testid="ic-test-slot"]')).toHaveTextContent('Overlay slot')
    await expect(disabledComponent?.querySelector('img')).toHaveAttribute('alt', 'Disabled crop alt')

    await expect(readonlyComponent?.querySelector('.d1-imageCrop__cropArea')).toBeNull()
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Адаптивные источники и резервное изображение',
  render: () => ({
    components: { D1ImageCrop },
    setup() {
      return {
        picture: { value: image1, picture: [{ media: '(min-width: 640px)', srcset: image2 }] },
        srcset: { value: image1, srcset: image2 + ' 2x' }
      }
    },
    template: \`
        <div class="wiki-storybook-group">
          <D1ImageCrop
            class="wiki-storybook-item wiki-storybook-item--rectangle"
            :image="picture"
            alt="Responsive picture"
          />
          <D1ImageCrop
            class="wiki-storybook-item wiki-storybook-item--rectangle"
            :image="srcset"
            alt="Responsive density"
          />
        </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const picture = canvasElement.querySelector('picture')
      const candidate = picture?.querySelector('source')
      const density = canvasElement.querySelector('img[alt="Responsive density"]')
      expect(candidate).toHaveAttribute('media', '(min-width: 640px)')
      expect(candidate).toHaveAttribute('srcset', image2)
      expect(picture?.querySelector('img')).toHaveAttribute('alt', 'Responsive picture')
      expect(density).toHaveAttribute('srcset', image2 + ' 2x')
      expect(density).toHaveAttribute('src', image1)
    })
  }
}`,...F.parameters?.docs?.source}}}})))()}export{w as a,L as i,M as n,T as o,N as r,E as t};