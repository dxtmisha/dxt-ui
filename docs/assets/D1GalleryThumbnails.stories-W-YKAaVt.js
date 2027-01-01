import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as l,Vn as h,vi as p,yi as a}from"./iframe-iCmjGDZ9.js";import{t as u}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n,o,s,t as c}from"./wiki-DYkaeY2K.js";import{i,n as m,r,t as g}from"./D1GalleryThumbnails-f3bzjpzc.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`ariaLabel`,type:`string`},{name:`control`,type:`boolean`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`list`,type:`GalleryThumbnailsItem[]`},{name:`modelSelected`,type:`string | number`},{name:`onUpdate:modelSelected`,type:`ModelUpdateHandler<number>`},{name:`onUpdate:selected`,type:`ModelUpdateHandler<number>`},{name:`selected`,type:`string | number`},{name:`textSlide`,type:`TextValue`},{name:`textThumbnails`,type:`TextValue`}],v=[{name:`item`,properties:[{name:`props`,type:`(GalleryThumbnailsSlotData) | undefined`}]}],y=[{name:`change`,properties:[{name:`selected`,type:`number`},{name:`item`,type:`GalleryThumbnailsItem | undefined`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`number`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`number`}]}],b={component:`GalleryThumbnails`,props:_,slots:v,events:y,defaults:r,wikiDesign:n}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,u)})))()}var w=t({GalleryThumbnails:()=>P,GalleryThumbnailsEventChange:()=>L,GalleryThumbnailsExposeApi:()=>R,GalleryThumbnailsKeyboard:()=>I,GalleryThumbnailsSlots:()=>z,GalleryThumbnailsTestProps:()=>B,GalleryThumbnailsVModel:()=>F,__namedExportsOrder:()=>V,default:()=>N}),T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{p(),m(),C(),h(),a(),T=`https://picsum.photos/id/10/1600/1000`,E=`https://picsum.photos/id/11/1600/1000`,D=`https://picsum.photos/id/29/900/1400`,{expect:O,within:k,userEvent:A,waitFor:j,fireEvent:M}=__STORYBOOK_MODULE_TEST__,N={title:`Ui/GalleryThumbnails`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},P={render:e=>({components:{D1GalleryThumbnails:g},setup:()=>({args:e}),template:`
      <D1GalleryThumbnails v-bind="args" :list="[{ image: image1 }, { image: image2 }, { image: phone1 }]"/>
    `}),play:async({canvasElement:e})=>{await O(e.querySelectorAll(`.d1-galleryThumbnails__item`).length).toBe(3),await O(e.querySelector(`[aria-current="true"]`)).toHaveAttribute(`data-index`,`1`)}},F={name:`Двусторонняя связь`,render:()=>({components:{D1GalleryThumbnails:g},setup(){return{list:[{image:T,alt:`First`},{image:E,alt:`Second`},{image:D,alt:`Third`}],selected:l(1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="selected = 3">Select 3</button>
          <div class="wiki-storybook-card">Selected: {{ selected }}</div>
          <D1GalleryThumbnails v-model:selected="selected" :list="list"/>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let l=k(e);await t(`The parent selects an image`,async()=>{await A.click(l.getByRole(`button`,{name:`Select 3`})),await j(()=>O(e.querySelector(`[aria-current="true"]`)).toHaveAttribute(`data-index`,`3`))}),await t(`A thumbnail reports the choice back`,async()=>{await A.click(l.getByRole(`button`,{name:`Second`})),await j(()=>O(l.getByText(`Selected: 2`)).toBeInTheDocument())})}},I={name:`Навигация с клавиатуры`,render:()=>({components:{D1GalleryThumbnails:g},setup(){return{list:[{image:T,alt:`First`},{image:E,alt:`Second`},{image:D,alt:`Third`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1GalleryThumbnails data-testid="roving" :list="list"/>
          <D1GalleryThumbnails data-testid="tab-stops" :list="list" :control="false"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="roving"]`),l=()=>t.querySelectorAll(`.d1-galleryThumbnails__item`);await O(l()[1]).toHaveAttribute(`tabindex`,`-1`),l()[0].focus(),await M.keyDown(l()[0],{key:`End`}),await j(()=>O(l()[2]).toHaveAttribute(`aria-current`,`true`)),await O(l()[2]).toHaveAttribute(`tabindex`,`0`);let h=e.querySelectorAll(`[data-testid="tab-stops"] .d1-galleryThumbnails__item[tabindex="0"]`);await O(h.length).toBe(3)}},L={name:`Событие выбора`,render:()=>({components:{D1GalleryThumbnails:g},setup(){let e=[{image:T,alt:`First`},{image:E,alt:`Second`},{image:D,alt:`Third`}],t=l(`No event`);return{list:e,message:t,onChange:(e,l)=>{t.value=e+` `+l?.alt}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <D1GalleryThumbnails :list="list" @change="onChange"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=k(e);await A.click(t.getByRole(`button`,{name:`Third`})),await j(()=>O(t.getByText(`3 Third`)).toBeInTheDocument())}},R={name:`Методы`,render:()=>({components:{D1GalleryThumbnails:g},setup(){return{list:[{image:T,alt:`First`},{image:E,alt:`Second`},{image:D,alt:`Third`}],element:l(),state:l(``)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="element?.setSelected(2)">setSelected(2)</button>
            <button type="button" class="wiki-storybook-button" @click="state = 'Now ' + element?.getSelected()">getSelected()</button>
          </div>
          <div class="wiki-storybook-card">{{ state }}</div>
          <D1GalleryThumbnails ref="element" :list="list"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=k(e);await A.click(t.getByRole(`button`,{name:`setSelected(2)`})),await A.click(t.getByRole(`button`,{name:`getSelected()`})),await j(()=>O(t.getByText(`Now 2`)).toBeInTheDocument())}},z={name:`Слот item`,render:()=>({components:{D1GalleryThumbnails:g},setup(){return{list:[{image:T,alt:`First`},{image:E,alt:`Second`},{image:D,alt:`Third`}]}},template:`
        
        <D1GalleryThumbnails :list="list">
          <template #item="{ index, selected }">
            <span>{{ index }}{{ selected ? ' *' : '' }}</span>
          </template>
        </D1GalleryThumbnails>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-galleryThumbnails__item`);await O(t[0]).toHaveTextContent(`1 *`),await A.click(t[1]),await j(()=>O(t[1]).toHaveTextContent(`2 *`))}},B={name:`Тест: Подписи, источник превью, атрибуты изображения и границы`,render:()=>({components:{D1GalleryThumbnails:g},setup(){return{plain:[{image:T},{image:E}],small:[{image:T,thumbnail:D,alt:`First`,key:`first`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1GalleryThumbnails data-testid="named" aria-label="Photos" :list="plain" text-slide="Photo [index]" :selected="9"/>
          <D1GalleryThumbnails data-testid="text" text-thumbnails="Previews" :list="small" :image-attrs="{ 'data-testid': 'preview' }"/>
          <D1GalleryThumbnails data-testid="empty"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="named"]`);await O(t).toHaveAttribute(`aria-label`,`Photos`),await O(t).toHaveAttribute(`role`,`group`),await O(t?.querySelector(`[data-index="2"]`)).toHaveAttribute(`aria-label`,`Photo 2`),await O(t?.querySelector(`[data-index="2"]`)).toHaveAttribute(`aria-current`,`true`),await O(e.querySelector(`[data-testid="text"]`)).toHaveAttribute(`aria-label`,`Previews`),await O(e.querySelector(`[data-testid="preview"]`)).toBeInTheDocument(),await O(e.querySelectorAll(`[data-testid="empty"] .d1-galleryThumbnails__item`).length).toBe(0)}},V=[`GalleryThumbnails`,`GalleryThumbnailsVModel`,`GalleryThumbnailsKeyboard`,`GalleryThumbnailsEventChange`,`GalleryThumbnailsExposeApi`,`GalleryThumbnailsSlots`,`GalleryThumbnailsTestProps`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1GalleryThumbnails },
    setup: () => ({ args }),
    template: \`
      <D1GalleryThumbnails v-bind="args" :list="[{ image: image1 }, { image: image2 }, { image: phone1 }]"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.d1-galleryThumbnails__item').length).toBe(3)
    await expect(canvasElement.querySelector('[aria-current="true"]')).toHaveAttribute('data-index', '1')
  }
  // :story-main [!] System label / Системная метка
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя связь',
  render: () => ({
    components: { D1GalleryThumbnails },
    setup() {
      const list = [
              { image: image1, alt: 'First' },
              { image: image2, alt: 'Second' },
              { image: phone1, alt: 'Third' }
            ]
            const selected = ref(1)
            return { list, selected }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="selected = 3">Select 3</button>
          <div class="wiki-storybook-card">Selected: {{ selected }}</div>
          <D1GalleryThumbnails v-model:selected="selected" :list="list"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const current = () => canvasElement.querySelector('[aria-current="true"]')

    await step('The parent selects an image', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Select 3' }))
      await waitFor(() => expect(current()).toHaveAttribute('data-index', '3'))
    })
    await step('A thumbnail reports the choice back', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Second' }))
      await waitFor(() => expect(canvas.getByText('Selected: 2')).toBeInTheDocument())
    })
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Навигация с клавиатуры',
  render: () => ({
    components: { D1GalleryThumbnails },
    setup() {
      const list = [
              { image: image1, alt: 'First' },
              { image: image2, alt: 'Second' },
              { image: phone1, alt: 'Third' }
            ]
            return { list }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1GalleryThumbnails data-testid="roving" :list="list"/>
          <D1GalleryThumbnails data-testid="tab-stops" :list="list" :control="false"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const roving = canvasElement.querySelector<HTMLElement>('[data-testid="roving"]')!
    const items = () => roving.querySelectorAll<HTMLElement>('.d1-galleryThumbnails__item')

    await expect(items()[1]).toHaveAttribute('tabindex', '-1')
    items()[0].focus()
    await fireEvent.keyDown(items()[0], { key: 'End' })
    await waitFor(() => expect(items()[2]).toHaveAttribute('aria-current', 'true'))
    await expect(items()[2]).toHaveAttribute('tabindex', '0')

    const separate = canvasElement.querySelectorAll('[data-testid="tab-stops"] .d1-galleryThumbnails__item[tabindex="0"]')
    await expect(separate.length).toBe(3)
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Событие выбора',
  render: () => ({
    components: { D1GalleryThumbnails },
    setup() {
      const list = [
              { image: image1, alt: 'First' },
              { image: image2, alt: 'Second' },
              { image: phone1, alt: 'Third' }
            ]
            const message = ref('No event')
            const onChange = (selected: number, item?: GalleryThumbnailsItem) => {
              message.value = selected + ' ' + item?.alt
            }
            return { list, message, onChange }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <D1GalleryThumbnails :list="list" @change="onChange"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Third' }))
    await waitFor(() => expect(canvas.getByText('3 Third')).toBeInTheDocument())
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Методы',
  render: () => ({
    components: { D1GalleryThumbnails },
    setup() {
      const list = [
              { image: image1, alt: 'First' },
              { image: image2, alt: 'Second' },
              { image: phone1, alt: 'Third' }
            ]
            const element = ref<GalleryThumbnailsExpose>()
            const state = ref('')
            return { list, element, state }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="element?.setSelected(2)">setSelected(2)</button>
            <button type="button" class="wiki-storybook-button" @click="state = 'Now ' + element?.getSelected()">getSelected()</button>
          </div>
          <div class="wiki-storybook-card">{{ state }}</div>
          <D1GalleryThumbnails ref="element" :list="list"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'setSelected(2)' }))
    await userEvent.click(canvas.getByRole('button', { name: 'getSelected()' }))
    await waitFor(() => expect(canvas.getByText('Now 2')).toBeInTheDocument())
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Слот item',
  render: () => ({
    components: { D1GalleryThumbnails },
    setup() {
      const list = [
              { image: image1, alt: 'First' },
              { image: image2, alt: 'Second' },
              { image: phone1, alt: 'Third' }
            ]
            return { list }
    },
    template: \`
        
        <D1GalleryThumbnails :list="list">
          <template #item="{ index, selected }">
            <span>{{ index }}{{ selected ? ' *' : '' }}</span>
          </template>
        </D1GalleryThumbnails>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-galleryThumbnails__item')
    await expect(items[0]).toHaveTextContent('1 *')
    await userEvent.click(items[1])
    await waitFor(() => expect(items[1]).toHaveTextContent('2 *'))
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Подписи, источник превью, атрибуты изображения и границы',
  render: () => ({
    components: { D1GalleryThumbnails },
    setup() {
      const plain = [{ image: image1 }, { image: image2 }]
            const small = [{ image: image1, thumbnail: phone1, alt: 'First', key: 'first' }]
            return { plain, small }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1GalleryThumbnails data-testid="named" aria-label="Photos" :list="plain" text-slide="Photo [index]" :selected="9"/>
          <D1GalleryThumbnails data-testid="text" text-thumbnails="Previews" :list="small" :image-attrs="{ 'data-testid': 'preview' }"/>
          <D1GalleryThumbnails data-testid="empty"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const named = canvasElement.querySelector('[data-testid="named"]')
    await expect(named).toHaveAttribute('aria-label', 'Photos')
    await expect(named).toHaveAttribute('role', 'group')
    await expect(named?.querySelector('[data-index="2"]')).toHaveAttribute('aria-label', 'Photo 2')
    await expect(named?.querySelector('[data-index="2"]')).toHaveAttribute('aria-current', 'true')
    await expect(canvasElement.querySelector('[data-testid="text"]')).toHaveAttribute('aria-label', 'Previews')
    await expect(canvasElement.querySelector('[data-testid="preview"]')).toBeInTheDocument()
    await expect(canvasElement.querySelectorAll('[data-testid="empty"] .d1-galleryThumbnails__item').length).toBe(0)
  }
}`,...B.parameters?.docs?.source}}}})))()}export{I as a,H as c,R as i,S as l,P as n,z as o,L as r,F as s,w as t,C as u};