import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,bi as p,yi as a}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t}from"./wiki-_4Is9OVk.js";import{i,n as m,r as h,t as g}from"./D1MapControlMapType-BJN4L6-c.js";var _,v,y,b;function x(){return(x=n((()=>{t(),i(),_=[{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`direction`,type:`string`,option:[`vertical`,`horizontal`]},{name:`disabled`,type:`boolean`},{name:`disableFocusReturn`,type:`boolean`},{name:`iconMapType`,type:`IconValue`},{name:`mapType`,type:`string`,option:[`roadmap`,`satellite`,`hybrid`,`terrain`]},{name:`menuAttrs`,type:`ConstrBind<MenuProps>`},{name:`mode`,type:`string`,option:[`menu`,`buttons`]},{name:`modelMapType`,type:`string`,option:[`roadmap`,`satellite`,`hybrid`,`terrain`]},{name:`onUpdate:mapType`,type:`ModelUpdateHandler<MapType>`},{name:`onUpdate:modelMapType`,type:`ModelUpdateHandler<MapType>`},{name:`textMapHybrid`,type:`TextValue`},{name:`textMapRoadmap`,type:`TextValue`},{name:`textMapSatellite`,type:`TextValue`},{name:`textMapTerrain`,type:`TextValue`},{name:`textMapType`,type:`TextValue`},{name:`types`,type:`readonly MapType[]`}],v=[{name:`option`,description:`Custom option label in buttons mode / Пользовательское содержимое кнопки слоя`,properties:[{name:`props`,type:`(MapControlMapTypeOption) | undefined`}]},{name:`trigger`,description:`Custom trigger content in menu mode / Пользовательское содержимое триггера в режиме меню`,properties:[{name:`props`,type:`({ mapType: MapType; label: string; disabled: boolean; }) | undefined`}]}],y=[{name:`change`,description:`Emitted when active map layer type changes / Событие смены типа базового слоя карты`,properties:[{name:`mapType`,type:`MapType`}]},{name:`update:mapType`,description:`Update map type event/ Событие обновления типа карты`,properties:[{name:`value`,type:`MapType`}]},{name:`update:modelMapType`,description:`Update model map type event/ Событие обновления типа карты модели`,properties:[{name:`value`,type:`MapType`}]}],b={component:`MapControlMapType`,props:_,slots:v,events:y,defaults:h,wikiDesign:u}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,s)})))()}var w=r({MapControlMapType:()=>k,MapControlMapTypeModes:()=>A,MapControlMapTypeTestSelectionAndSlots:()=>j,__namedExportsOrder:()=>M,default:()=>O}),T,E,D,O,k,A,j,M;function N(){return(N=n((()=>{a(),m(),C(),c(),p(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/MapControlMapType`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:n=>({components:{D1MapControlMapType:g},setup:()=>({args:n}),template:`
      <D1MapControlMapType v-bind="args" />
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-mapControlMapType`);await T(r).toBeInTheDocument(),await T(r).toHaveAttribute(`role`,`group`)}},A={name:`Режимы отображения (menu и buttons)`,render:()=>({components:{D1MapControlMapType:g},setup(){let n=e(`roadmap`);return{activeType:n,onChange:r=>{n.value=r}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--auto">
              <div class="wiki-storybook-item__label">mode: menu</div>
              <D1MapControlMapType
                v-model:map-type="activeType"
                mode="menu"
                data-testid="map-type-menu"
                @change="onChange"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto">
              <div class="wiki-storybook-item__label">mode: buttons (horizontal)</div>
              <D1MapControlMapType
                v-model:map-type="activeType"
                mode="buttons"
                direction="horizontal"
                data-testid="map-type-buttons-h"
                @change="onChange"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto">
              <div class="wiki-storybook-item__label">mode: buttons (vertical)</div>
              <D1MapControlMapType
                v-model:map-type="activeType"
                mode="buttons"
                direction="vertical"
                :types="['roadmap', 'satellite']"
                data-testid="map-type-buttons-v"
                @change="onChange"
              />
            </div>
          </div>
          <span class="wiki-storybook-card" data-testid="map-type-active">{{ activeType }}</span>
        </div>
      
    `}),play:async({canvasElement:n,step:r})=>{let e=E(n),c=e.getByTestId(`map-type-buttons-h`).querySelectorAll(`button`);await T(c.length).toBe(4),await T(e.getByTestId(`map-type-buttons-v`)).toHaveClass(`d1-mapControlMapType--direction--vertical`),await r(`Switch base layer to satellite via buttons mode`,async()=>{await D.click(c[1])}),await T(e.getByTestId(`map-type-active`)).toHaveTextContent(`satellite`),await T(c[1]).toHaveAttribute(`aria-pressed`,`true`)}},j={name:`Тест: Отключённое состояние, слот option и expose API`,render:()=>({components:{D1MapControlMapType:g},setup(){let n=e();return{switcherReference:n,currentType:e(`roadmap`),setTerrain:()=>{n.value?.setMapType(`terrain`)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1MapControlMapType
            ref="switcherReference"
            v-model:map-type="currentType"
            mode="buttons"
            data-testid="map-type-slotted"
          >
            <template #option="{ label, selected }">
              <span>{{ selected ? '[' + label + ']' : label }}</span>
            </template>
          </D1MapControlMapType>
          <D1MapControlMapType mode="buttons" disabled data-testid="map-type-disabled" />
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="map-type-set-terrain" @click="setTerrain">
              setMapType("terrain")
            </button>
            <span class="wiki-storybook-card" data-testid="map-type-expose-out">{{ currentType }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=E(n);await T(r.getByTestId(`map-type-disabled`)).toHaveClass(`d1-mapControlMapType--disabled`),await D.click(r.getByTestId(`map-type-set-terrain`)),await T(r.getByTestId(`map-type-expose-out`)).toHaveTextContent(`terrain`)}},M=[`MapControlMapType`,`MapControlMapTypeModes`,`MapControlMapTypeTestSelectionAndSlots`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MapControlMapType },
    setup: () => ({ args }),
    template: \`
      <D1MapControlMapType v-bind="args" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-mapControlMapType')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'group')
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Режимы отображения (menu и buttons)',
  render: () => ({
    components: { D1MapControlMapType },
    setup() {
      const activeType = ref<MapType>('roadmap')
      const onChange = (nextType: MapType) => {
        activeType.value = nextType
      }
      return { activeType, onChange }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--auto">
              <div class="wiki-storybook-item__label">mode: menu</div>
              <D1MapControlMapType
                v-model:map-type="activeType"
                mode="menu"
                data-testid="map-type-menu"
                @change="onChange"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto">
              <div class="wiki-storybook-item__label">mode: buttons (horizontal)</div>
              <D1MapControlMapType
                v-model:map-type="activeType"
                mode="buttons"
                direction="horizontal"
                data-testid="map-type-buttons-h"
                @change="onChange"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto">
              <div class="wiki-storybook-item__label">mode: buttons (vertical)</div>
              <D1MapControlMapType
                v-model:map-type="activeType"
                mode="buttons"
                direction="vertical"
                :types="['roadmap', 'satellite']"
                data-testid="map-type-buttons-v"
                @change="onChange"
              />
            </div>
          </div>
          <span class="wiki-storybook-card" data-testid="map-type-active">{{ activeType }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const horizontalButtons = canvas.getByTestId('map-type-buttons-h').querySelectorAll<HTMLButtonElement>('button')
    await expect(horizontalButtons.length).toBe(4)
    await expect(canvas.getByTestId('map-type-buttons-v')).toHaveClass('d1-mapControlMapType--direction--vertical')
    await step('Switch base layer to satellite via buttons mode', async () => {
      await userEvent.click(horizontalButtons[1])
    })
    await expect(canvas.getByTestId('map-type-active')).toHaveTextContent('satellite')
    await expect(horizontalButtons[1]).toHaveAttribute('aria-pressed', 'true')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отключённое состояние, слот option и expose API',
  render: () => ({
    components: { D1MapControlMapType },
    setup() {
      const switcherReference = ref<MapControlMapTypeExpose>()
      const currentType = ref<MapType>('roadmap')
      const setTerrain = () => {
        switcherReference.value?.setMapType('terrain')
      }
      return { switcherReference, currentType, setTerrain }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1MapControlMapType
            ref="switcherReference"
            v-model:map-type="currentType"
            mode="buttons"
            data-testid="map-type-slotted"
          >
            <template #option="{ label, selected }">
              <span>{{ selected ? '[' + label + ']' : label }}</span>
            </template>
          </D1MapControlMapType>
          <D1MapControlMapType mode="buttons" disabled data-testid="map-type-disabled" />
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="map-type-set-terrain" @click="setTerrain">
              setMapType("terrain")
            </button>
            <span class="wiki-storybook-card" data-testid="map-type-expose-out">{{ currentType }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('map-type-disabled')).toHaveClass('d1-mapControlMapType--disabled')
    await userEvent.click(canvas.getByTestId('map-type-set-terrain'))
    await expect(canvas.getByTestId('map-type-expose-out')).toHaveTextContent('terrain')
  }
}`,...j.parameters?.docs?.source}}}})))()}export{S as a,N as i,k as n,C as o,A as r,w as t};