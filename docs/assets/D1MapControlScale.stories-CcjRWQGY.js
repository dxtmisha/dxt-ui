import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,bi as p,yi as a}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t}from"./wiki-_4Is9OVk.js";import{i,n as m,r as h,t as g}from"./D1MapControlScale-DSdzQxvH.js";var _,v,y,b;function x(){return(x=n((()=>{t(),i(),_=[{name:`latitude`,type:`number`},{name:`maxWidth`,type:`number`},{name:`textMapScale`,type:`TextValue`},{name:`unit`,type:`string`,option:[`metric`,`imperial`]},{name:`zoom`,type:`number`}],v=[{name:`default`,description:`Custom scale bar label content / Пользовательское содержимое подписи масштаба`,properties:[{name:`props`,type:`(MapScaleBarResult) | undefined`}]}],y=[],b={component:`MapControlScale`,props:_,slots:v,events:y,defaults:h,wikiDesign:u}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,s)})))()}var w=r({MapControlScale:()=>k,MapControlScaleTestSlotAndExpose:()=>j,MapControlScaleUnits:()=>A,__namedExportsOrder:()=>M,default:()=>O}),T,E,D,O,k,A,j,M;function N(){return(N=n((()=>{a(),m(),C(),c(),p(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/MapControlScale`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:n=>({components:{D1MapControlScale:g},setup:()=>({args:n}),template:`
      <D1MapControlScale v-bind="args" :latitude="args.latitude ?? 16.0544" :zoom="args.zoom ?? 13" />
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-mapControlScale`);await T(r).toBeInTheDocument(),await T(r?.querySelector(`.d1-mapControlScale__bar`)).toBeInTheDocument()}},A={name:`Единицы измерения и реакция на масштаб`,render:()=>({components:{D1MapControlScale:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">metric z=14</div>
            <D1MapControlScale unit="metric" :latitude="16.0544" :zoom="14" data-testid="scale-metric-14" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">metric z=8</div>
            <D1MapControlScale unit="metric" :latitude="55.7558" :zoom="8" data-testid="scale-metric-8" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">imperial z=14</div>
            <D1MapControlScale unit="imperial" :latitude="40.7128" :zoom="14" data-testid="scale-imperial-14" />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=E(n);await T(r.getByTestId(`scale-metric-14`).querySelector(`.d1-mapControlScale__label`)?.textContent?.trim()).toBeTruthy(),await T(r.getByTestId(`scale-metric-8`).querySelector(`.d1-mapControlScale__label`)?.textContent?.trim()).toBeTruthy(),await T(r.getByTestId(`scale-imperial-14`).querySelector(`.d1-mapControlScale__label`)?.textContent?.trim()).toBeTruthy()}},j={name:`Тест: Слот default, maxWidth и метод getScale()`,render:()=>({components:{D1MapControlScale:g},setup(){let n=e(),r=e(``);return{scaleReference:n,inspectedWidth:r,readScale:()=>{let e=n.value?.getScale();r.value=e?String(e.widthPixels)+`px`:``}}},template:`
        
        <div class="wiki-storybook-flex">
          <D1MapControlScale
            ref="scaleReference"
            unit="metric"
            :latitude="0"
            :zoom="12"
            :max-width="140"
            data-testid="scale-slotted"
          >
            <template #default="{ label, widthPixels }">
              <span data-testid="scale-slot-text">{{ label }} ({{ widthPixels }}px)</span>
            </template>
          </D1MapControlScale>
          <button type="button" class="wiki-storybook-button" data-testid="scale-read-button" @click="readScale">
            getScale()
          </button>
          <span class="wiki-storybook-card" data-testid="scale-width-out">{{ inspectedWidth }}</span>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=E(n);await T(r.getByTestId(`scale-slot-text`).textContent).toContain(`px`),await D.click(r.getByTestId(`scale-read-button`)),await T(r.getByTestId(`scale-width-out`).textContent).toContain(`px`)}},M=[`MapControlScale`,`MapControlScaleUnits`,`MapControlScaleTestSlotAndExpose`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MapControlScale },
    setup: () => ({ args }),
    template: \`
      <D1MapControlScale v-bind="args" :latitude="args.latitude ?? 16.0544" :zoom="args.zoom ?? 13" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-mapControlScale')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelector('.d1-mapControlScale__bar')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Единицы измерения и реакция на масштаб',
  render: () => ({
    components: { D1MapControlScale },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">metric z=14</div>
            <D1MapControlScale unit="metric" :latitude="16.0544" :zoom="14" data-testid="scale-metric-14" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">metric z=8</div>
            <D1MapControlScale unit="metric" :latitude="55.7558" :zoom="8" data-testid="scale-metric-8" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">imperial z=14</div>
            <D1MapControlScale unit="imperial" :latitude="40.7128" :zoom="14" data-testid="scale-imperial-14" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('scale-metric-14').querySelector('.d1-mapControlScale__label')?.textContent?.trim()).toBeTruthy()
    await expect(canvas.getByTestId('scale-metric-8').querySelector('.d1-mapControlScale__label')?.textContent?.trim()).toBeTruthy()
    await expect(canvas.getByTestId('scale-imperial-14').querySelector('.d1-mapControlScale__label')?.textContent?.trim()).toBeTruthy()
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Слот default, maxWidth и метод getScale()',
  render: () => ({
    components: { D1MapControlScale },
    setup() {
      const scaleReference = ref<MapControlScaleExpose>()
      const inspectedWidth = ref('')
      const readScale = () => {
        const metrics = scaleReference.value?.getScale()
        inspectedWidth.value = metrics ? String(metrics.widthPixels) + 'px' : ''
      }
      return { scaleReference, inspectedWidth, readScale }
    },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1MapControlScale
            ref="scaleReference"
            unit="metric"
            :latitude="0"
            :zoom="12"
            :max-width="140"
            data-testid="scale-slotted"
          >
            <template #default="{ label, widthPixels }">
              <span data-testid="scale-slot-text">{{ label }} ({{ widthPixels }}px)</span>
            </template>
          </D1MapControlScale>
          <button type="button" class="wiki-storybook-button" data-testid="scale-read-button" @click="readScale">
            getScale()
          </button>
          <span class="wiki-storybook-card" data-testid="scale-width-out">{{ inspectedWidth }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('scale-slot-text').textContent).toContain('px')
    await userEvent.click(canvas.getByTestId('scale-read-button'))
    await expect(canvas.getByTestId('scale-width-out').textContent).toContain('px')
  }
}`,...j.parameters?.docs?.source}}}})))()}export{S as a,N as i,k as n,C as o,A as r,w as t};