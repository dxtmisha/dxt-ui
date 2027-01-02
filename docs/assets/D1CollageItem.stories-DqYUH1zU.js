import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as m,bi as h,yi as s}from"./iframe-DcaNqZNv.js";import{n as u}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{a,d,f,l,n as c,o,r as p,t}from"./wiki-_4Is9OVk.js";import{i,n as g,r as _,t as v}from"./D1CollageItem-Q-znHHDx.js";var y,b,x,S;function C(){return(C=n((()=>{t(),i(),y=[{name:`collageBarAttrs`,type:`ConstrBind<CollageBarProps>`},{name:`collageBarPosition`,type:`string`,option:[`top`,`bottom`,`static`]},{name:`compact`,type:`boolean`},{name:`coordinator`,type:`ImageCoordinatorItem`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`detail`,type:`Record<string, any>`},{name:`focus`,type:`boolean`},{name:`href`,type:`string`},{name:`iconCheck`,type:`IconValue<IconProps>`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`index`,type:`string | number`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`selected`,type:`boolean`},{name:`size`,type:`string`,option:[`auto`,`contain`,`cover`]},{name:`span`,type:`string`,option:[`standard`,`banner`,`huge`,`large`,`tall`,`wide`]},{name:`tag`,type:`string`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`value`,type:`EventClickValue['value']`},{name:`x`,type:`string | number`},{name:`y`,type:`string | number`}],b=[{name:`barBody`,description:`Body slot forwarded to the bar / Слот тела, передаваемый в панель`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`barTrailing`,description:`Trailing slot forwarded to the bar / Замыкающий слот, передаваемый в панель`,properties:[{name:`props`,type:`(any) | undefined`}]}],x=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`load`,description:`Triggered when the image is loaded / Вызывается при загрузке изображения`,properties:[{name:`image`,type:`ImageEventData`}]}],S={component:`CollageItem`,props:y,slots:b,events:x,defaults:_,wikiDesign:c}})))()}var w;function T(){return(T=n((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,l,u)})))()}var E=r({CollageItem:()=>j,CollageItemSpans:()=>M,CollageItemTestStatesSlotsAndEvents:()=>P,ImageSize:()=>N,__namedExportsOrder:()=>F,default:()=>A}),D,O,k,A,j,M,N,P,F;function I(){return(I=n((()=>{s(),g(),T(),m(),o(),h(),{expect:D,within:O,userEvent:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/CollageItem`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},j={render:n=>({components:{D1CollageItem:v},setup:()=>({args:n}),template:`
      <div class="wiki-storybook-container">
      <div class="wiki-storybook-group wiki-storybook-group--col4 wiki-storybook-group--squared">
        <D1CollageItem v-bind="args"/>
      </div>
    </div>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-collageItem`);await D(r).toBeInTheDocument(),await D(r?.tagName).toBe(`FIGURE`)}},M={name:`Варианты Bento-охвата`,render:()=>({components:{D1CollageItem:v},template:`
        
        <div class="wiki-storybook-container">
          <div class="wiki-storybook-group wiki-storybook-group--col4 wiki-storybook-group--squared">
            <D1CollageItem
              image="https://picsum.photos/800/600?random=1"
              span="wide"
              collage-bar-position="static"
              label="Standard Position"
              description="Static bar placed below the image"
              :collage-bar-attrs="{ button: 'Explore' }"
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=2"
              span="wide"
              selected
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=3"
              span="tall"
              collage-bar-position="top"
              label="Vertical Panorama"
              description="Top overlay bar"
              :collage-bar-attrs="{ icon: 'bookmark' }"
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=4"
              span="huge"
              collage-bar-position="bottom"
              label="Huge Showcase (Enlarged 3x2)"
              description="3 columns x 2 rows enlarged element with action button"
              :collage-bar-attrs="{ button: 'Explore Project' }"
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=5"
              span="large"
              collage-bar-position="static"
              label="Large Card"
              description="2 columns x 2 rows with static caption bar"
              :collage-bar-attrs="{ button: 'Details' }"
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=6"
              span="standard"
              collage-bar-position="top"
              selected
              label="Top Label"
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=7"
              span="banner"
              collage-bar-position="bottom"
              label="Banner Span"
              description="3 columns x 1 row banner"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-collageItem`);await D(r.length).toBe(7),await D(r[0]).toHaveClass(`d1-collageItem--span--wide`),await D(r[1]).toHaveClass(`d1-collageItem--selected`),await D(r[2]).toHaveClass(`d1-collageItem--span--tall`),await D(r[2]).toHaveClass(`d1-collageItem--collageBarPosition--top`),await D(r[3]).toHaveClass(`d1-collageItem--span--huge`),await D(r[4]).toHaveClass(`d1-collageItem--span--large`),await D(r[5]).toHaveClass(`d1-collageItem--span--standard`),await D(r[6]).toHaveClass(`d1-collageItem--span--banner`)}},N={name:`Отображение`,render:()=>({components:{D1CollageItem:v},template:`
        
        <div class="wiki-storybook-container">
          <div class="wiki-storybook-group wiki-storybook-group--col4 wiki-storybook-group--squared">
            <D1CollageItem
              image="https://picsum.photos/800/600?random=1"
              size="cover"
              collage-bar-position="static"
              label="size: cover (default)"
              description="Fills container, cropping overflow"
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=1"
              size="contain"
              collage-bar-position="static"
              label="size: contain"
              description="Scales image to fit within bounds"
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=1"
              size="auto"
              collage-bar-position="static"
              label="size: auto"
              description="Displays image without scaling"
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=1"
              :coordinator="[60, 10, 10, 40]"
              collage-bar-position="static"
              label="coordinator"
              description="Crops to specified coordinate bounds"
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=1"
              x="20%"
              y="-10%"
              collage-bar-position="static"
              label="x, y offset"
              description="Custom coordinate shift along axes"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-collageItem`);await D(r.length).toBe(5);for(let n of r)await D(n.querySelector(`.d1-collageItem__image`)).toBeInTheDocument()}},P={name:`Тест: Состояния, тег, слоты, числовой 0 и событие клика`,render:()=>({components:{D1CollageItem:v},setup(){let n=e(``);return{image1:a,image2:p,lastClicked:n,onClickLite:r=>{n.value=String(r.value)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <span data-testid="collage-item-test-click">{{ lastClicked }}</span>
          <div class="wiki-storybook-group wiki-storybook-group--col4 wiki-storybook-group--squared">
            <D1CollageItem
              :image="image1"
              focus
              compact
              selected
              icon-check="star"
              tag="div"
              value="item-99"
              collage-bar-position="bottom"
              label="Interactive Card"
              @click-lite="onClickLite"
            >
              <template #barTrailing>TRAIL</template>
            </D1CollageItem>
            <D1CollageItem
              :image="image2"
              collage-bar-position="static"
            >
              <template #barBody>CUSTOM BODY</template>
            </D1CollageItem>
            <D1CollageItem
              :image="image1"
              collage-bar-position="static"
              :label="0"
              :description="0"
            />
            <D1CollageItem
              :image="image2"
              selected
              :icon-check="null"
              collage-bar-position="static"
              label="No Check Icon"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=O(n),e=n.querySelectorAll(`.d1-collageItem`);await D(e.length).toBe(4),await D(e[0]).toHaveClass(`d1-collageItem--focus`),await D(e[0]).toHaveClass(`d1-collageItem--compact`),await D(e[0]).toHaveClass(`d1-collageItem--selected`),await D(e[0].querySelector(`.d1-collageItem__body`)?.tagName).toBe(`DIV`),await D(e[0]).toHaveTextContent(`TRAIL`),await D(e[1]).toHaveTextContent(`CUSTOM BODY`),await D(e[2]).toHaveTextContent(`0`),await D(e[3].querySelector(`.d1-collageItem__icon`)).toBeNull();let m=e[0].querySelector(`.d1-collageItem__body`);m&&await k.click(m),await D(r.getByTestId(`collage-item-test-click`)).toHaveTextContent(`item-99`)}},F=[`CollageItem`,`CollageItemSpans`,`ImageSize`,`CollageItemTestStatesSlotsAndEvents`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CollageItem },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-container">
      <div class="wiki-storybook-group wiki-storybook-group--col4 wiki-storybook-group--squared">
        <D1CollageItem v-bind="args"/>
      </div>
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-collageItem')
    await expect(component).toBeInTheDocument()
    await expect(component?.tagName).toBe('FIGURE')
  }
  // :story-main [!] System label / Системная метка
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Варианты Bento-охвата',
  render: () => ({
    components: { D1CollageItem },
    template: \`
        
        <div class="wiki-storybook-container">
          <div class="wiki-storybook-group wiki-storybook-group--col4 wiki-storybook-group--squared">
            <D1CollageItem
              image="https://picsum.photos/800/600?random=1"
              span="wide"
              collage-bar-position="static"
              label="Standard Position"
              description="Static bar placed below the image"
              :collage-bar-attrs="{ button: 'Explore' }"
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=2"
              span="wide"
              selected
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=3"
              span="tall"
              collage-bar-position="top"
              label="Vertical Panorama"
              description="Top overlay bar"
              :collage-bar-attrs="{ icon: 'bookmark' }"
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=4"
              span="huge"
              collage-bar-position="bottom"
              label="Huge Showcase (Enlarged 3x2)"
              description="3 columns x 2 rows enlarged element with action button"
              :collage-bar-attrs="{ button: 'Explore Project' }"
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=5"
              span="large"
              collage-bar-position="static"
              label="Large Card"
              description="2 columns x 2 rows with static caption bar"
              :collage-bar-attrs="{ button: 'Details' }"
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=6"
              span="standard"
              collage-bar-position="top"
              selected
              label="Top Label"
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=7"
              span="banner"
              collage-bar-position="bottom"
              label="Banner Span"
              description="3 columns x 1 row banner"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-collageItem')
    await expect(items.length).toBe(7)
    await expect(items[0]).toHaveClass('d1-collageItem--span--wide')
    await expect(items[1]).toHaveClass('d1-collageItem--selected')
    await expect(items[2]).toHaveClass('d1-collageItem--span--tall')
    await expect(items[2]).toHaveClass('d1-collageItem--collageBarPosition--top')
    await expect(items[3]).toHaveClass('d1-collageItem--span--huge')
    await expect(items[4]).toHaveClass('d1-collageItem--span--large')
    await expect(items[5]).toHaveClass('d1-collageItem--span--standard')
    await expect(items[6]).toHaveClass('d1-collageItem--span--banner')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Отображение',
  render: () => ({
    components: { D1CollageItem },
    template: \`
        
        <div class="wiki-storybook-container">
          <div class="wiki-storybook-group wiki-storybook-group--col4 wiki-storybook-group--squared">
            <D1CollageItem
              image="https://picsum.photos/800/600?random=1"
              size="cover"
              collage-bar-position="static"
              label="size: cover (default)"
              description="Fills container, cropping overflow"
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=1"
              size="contain"
              collage-bar-position="static"
              label="size: contain"
              description="Scales image to fit within bounds"
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=1"
              size="auto"
              collage-bar-position="static"
              label="size: auto"
              description="Displays image without scaling"
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=1"
              :coordinator="[60, 10, 10, 40]"
              collage-bar-position="static"
              label="coordinator"
              description="Crops to specified coordinate bounds"
            />
            <D1CollageItem
              image="https://picsum.photos/800/600?random=1"
              x="20%"
              y="-10%"
              collage-bar-position="static"
              label="x, y offset"
              description="Custom coordinate shift along axes"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-collageItem')
    await expect(items.length).toBe(5)
    for (const item of items) {
      await expect(item.querySelector('.d1-collageItem__image')).toBeInTheDocument()
    }
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния, тег, слоты, числовой 0 и событие клика',
  render: () => ({
    components: { D1CollageItem },
    setup() {
      const lastClicked = ref('')
      const onClickLite = (value: EventClickValue) => {
        lastClicked.value = String(value.value)
      }
      return { image1, image2, lastClicked, onClickLite }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <span data-testid="collage-item-test-click">{{ lastClicked }}</span>
          <div class="wiki-storybook-group wiki-storybook-group--col4 wiki-storybook-group--squared">
            <D1CollageItem
              :image="image1"
              focus
              compact
              selected
              icon-check="star"
              tag="div"
              value="item-99"
              collage-bar-position="bottom"
              label="Interactive Card"
              @click-lite="onClickLite"
            >
              <template #barTrailing>TRAIL</template>
            </D1CollageItem>
            <D1CollageItem
              :image="image2"
              collage-bar-position="static"
            >
              <template #barBody>CUSTOM BODY</template>
            </D1CollageItem>
            <D1CollageItem
              :image="image1"
              collage-bar-position="static"
              :label="0"
              :description="0"
            />
            <D1CollageItem
              :image="image2"
              selected
              :icon-check="null"
              collage-bar-position="static"
              label="No Check Icon"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const items = canvasElement.querySelectorAll('.d1-collageItem')
    await expect(items.length).toBe(4)
    await expect(items[0]).toHaveClass('d1-collageItem--focus')
    await expect(items[0]).toHaveClass('d1-collageItem--compact')
    await expect(items[0]).toHaveClass('d1-collageItem--selected')
    await expect(items[0].querySelector('.d1-collageItem__body')?.tagName).toBe('DIV')
    await expect(items[0]).toHaveTextContent('TRAIL')
    await expect(items[1]).toHaveTextContent('CUSTOM BODY')
    await expect(items[2]).toHaveTextContent('0')
    await expect(items[3].querySelector('.d1-collageItem__icon')).toBeNull()
    const body = items[0].querySelector('.d1-collageItem__body') as HTMLElement | null
    if (body) {
      await userEvent.click(body)
    }
    await expect(canvas.getByTestId('collage-item-test-click')).toHaveTextContent('item-99')
  }
}`,...P.parameters?.docs?.source}}}})))()}export{I as a,N as i,M as n,w as o,E as r,T as s,j as t};