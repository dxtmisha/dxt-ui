import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as s,t as c}from"./D1Icon-C25Ab_cT.js";import{d as l,f as u,l as d,n as f,o as p,s as m,t as h}from"./wiki-DjMatuzr.js";import{i as g,n as _,r as v,t as y}from"./D1Skeleton-F1XB6x8C.js";import{n as b,t as x}from"./D1SkeletonItem-B0P6485Y.js";var S,C,w,T;function E(){return(E=e((()=>{h(),g(),S=[{name:`active`,type:`boolean`},{name:`delay`,type:`string | number`},{name:`delayHide`,type:`string | number`},{name:`invisible`,type:`boolean`}],C=[{name:`default`,description:`Slot for default skeleton content / Слот для основного содержимого скелета`,properties:[{name:`props`,type:`((props: SkeletonClassesList) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],w=[],T={component:`Skeleton`,props:S,slots:C,events:w,defaults:v,wikiDesign:f}})))()}var D;function O(){return(O=e((()=>{u(),p(),E(),D=new l(T.component,T.props,T.defaults,T.wikiDesign,m,o)})))()}var k=t({Skeleton:()=>F,SkeletonBasic:()=>I,SkeletonDelays:()=>L,SkeletonTestEmptyAndUnmount:()=>H,SkeletonTestExpose:()=>V,SkeletonTestInvisibleAndStates:()=>z,SkeletonTestProviderAndChildren:()=>B,SkeletonTestSlot:()=>R,__namedExportsOrder:()=>U,default:()=>P}),A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{i(),_(),O(),s(),b(),r(),p(),a(),{expect:A,within:j,userEvent:M,waitFor:N}=__STORYBOOK_MODULE_TEST__,P={title:`Ui/Skeleton`,component:y,parameters:{design:`d1`,docs:{description:{component:D.getDescription()}}},argTypes:D.getWiki(),args:D.getValues()},F={render:e=>({components:{D1Skeleton:y},setup:()=>({args:e}),template:`
      <D1Skeleton v-bind="args">
      <div class="wiki-storybook-card d1-skeleton__background">
        <div class="wiki-storybook-card__image d1-skeleton__background" style="background-image: url('${d}')"/>
        <div class="wiki-storybook-card__content">
          <div>
            <div class="wiki-storybook-card__label d1-skeleton__text">Product Name</div>
            <div class="wiki-storybook-card__information d1-skeleton__textVariant">Short description</div>
          </div>
          <div class="wiki-storybook-card__description d1-skeleton__text">
            Detailed product description that tells about its main features and advantages.
          </div>
          <div class="wiki-storybook-card__actions">
            <button class="wiki-storybook-button d1-skeleton__background">Buy Now</button>
          </div>
        </div>
      </div>
    </D1Skeleton>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-skeleton`);await A(t).toBeInTheDocument(),await A(t).not.toHaveAttribute(`aria-live`),await A(t).toHaveAttribute(`aria-busy`),await A(t?.querySelector(`.d1-skeleton__background`)).toBeInTheDocument(),await A(t?.querySelector(`.d1-skeleton__text`)).toBeInTheDocument(),await A(t?.querySelector(`.d1-skeleton__textVariant`)).toBeInTheDocument()}},I={name:`Базовое использование`,render:()=>({components:{D1Skeleton:y},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">text</div>
            <D1Skeleton :active="true">
              <div class="d1-skeleton__text">Text placeholder</div>
              <div class="d1-skeleton__text">Text placeholder</div>
              <div class="d1-skeleton__text">Text placeholder</div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">textVariant</div>
            <D1Skeleton :active="true">
              <div class="d1-skeleton__textVariant">Text placeholder</div>
              <div class="d1-skeleton__textVariant">Text placeholder</div>
              <div class="d1-skeleton__textVariant">Text placeholder</div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">background</div>
            <D1Skeleton :active="true">
              <div
                class="d1-skeleton__background"
                style="width: 128px; height: 128px;"
              >
                Text placeholder
              </div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">backgroundVariant</div>
            <D1Skeleton :active="true">
              <div
                class="d1-skeleton__backgroundVariant"
                style="width: 128px; height: 128px;"
              >
                Background Variant
              </div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">border</div>
            <D1Skeleton :active="true">
              <div
                class="d1-skeleton__border"
                style="width: 128px; height: 128px; border-width: 2px; border-style: solid;"
              >
                Border placeholder
              </div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">borderVariant</div>
            <D1Skeleton :active="true">
              <div
                class="d1-skeleton__borderVariant"
                style="width: 128px; height: 128px; border-width: 2px; border-style: solid;"
              >
                Border Variant
              </div>
            </D1Skeleton>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-skeleton`);await A(t.length).toBe(6);for(let e of t)await A(e).toHaveClass(`d1-skeleton--active`),await A(e).toHaveClass(`d1-skeleton--visible`),await A(e).toHaveClass(`d1-skeleton--invisible`),await A(e).toHaveAttribute(`aria-busy`,`true`),await A(e).not.toHaveAttribute(`aria-live`);await A(t[0].querySelectorAll(`.d1-skeleton__text`).length).toBe(3),await A(t[1].querySelectorAll(`.d1-skeleton__textVariant`).length).toBe(3),await A(t[2].querySelector(`.d1-skeleton__background`)).toBeInTheDocument(),await A(t[3].querySelector(`.d1-skeleton__backgroundVariant`)).toBeInTheDocument(),await A(t[4].querySelector(`.d1-skeleton__border`)).toBeInTheDocument(),await A(t[5].querySelector(`.d1-skeleton__borderVariant`)).toBeInTheDocument()}},L={name:`Задержки`,render:()=>({components:{D1Skeleton:y},setup(){let e=n(!1);return{active:e,onClick:()=>{e.value=!e.value}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="onClick">Active: {{ active }}</button>
          </div>

          <div>
            <div class="wiki-storybook-group">
              <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
                <div class="wiki-storybook-item__label">Standard delay (360/0)</div>
                <D1Skeleton :active="active" delay="360" delayHide="0">
                  <div class="d1-skeleton__text">Text placeholder</div>
                  <div class="d1-skeleton__text">Text placeholder</div>
                  <div class="d1-skeleton__text">Text placeholder</div>
                </D1Skeleton>
              </div>

              <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
                <div class="wiki-storybook-item__label">Slow appearance (1000/0)</div>
                <D1Skeleton :active="active" delay="1000" delayHide="0">
                  <div class="d1-skeleton__text">Text placeholder</div>
                  <div class="d1-skeleton__text">Text placeholder</div>
                  <div class="d1-skeleton__text">Text placeholder</div>
                </D1Skeleton>
              </div>

              <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
                <div class="wiki-storybook-item__label">Delay before hiding (0/1000)</div>
                <D1Skeleton :active="active" delay="0" delayHide="1000">
                  <div class="d1-skeleton__text">Text placeholder</div>
                  <div class="d1-skeleton__text">Text placeholder</div>
                  <div class="d1-skeleton__text">Text placeholder</div>
                </D1Skeleton>
              </div>

              <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
                <div class="wiki-storybook-item__label">No delays (0/0)</div>
                <D1Skeleton :active="active" delay="0" delayHide="0">
                  <div class="d1-skeleton__text">Text placeholder</div>
                  <div class="d1-skeleton__text">Text placeholder</div>
                  <div class="d1-skeleton__text">Text placeholder</div>
                </D1Skeleton>
              </div>
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=j(e),r=e.querySelectorAll(`.d1-skeleton`);await A(r.length).toBe(4);for(let e of r)await A(e).not.toHaveClass(`d1-skeleton--active`),await A(e).not.toHaveClass(`d1-skeleton--visible`),await A(e).not.toHaveClass(`d1-skeleton--invisible`),await A(e).toHaveAttribute(`aria-busy`,`false`);await t(`Activate skeletons and verify immediate vs delayed visibility`,async()=>{let e=n.getByRole(`button`,{name:/Active:/i});await M.click(e),await A(r[2]).toHaveClass(`d1-skeleton--active`),await A(r[2]).toHaveClass(`d1-skeleton--visible`),await A(r[2]).toHaveClass(`d1-skeleton--invisible`),await A(r[2]).toHaveAttribute(`aria-busy`,`true`),await A(r[3]).toHaveClass(`d1-skeleton--active`),await A(r[3]).toHaveClass(`d1-skeleton--visible`),await A(r[3]).toHaveClass(`d1-skeleton--invisible`),await N(async()=>{await A(r[0]).toHaveClass(`d1-skeleton--visible`)})}),await t(`Deactivate skeletons and verify immediate vs delayed hiding`,async()=>{let e=n.getByRole(`button`,{name:/Active:/i});await M.click(e),await A(r[3]).not.toHaveClass(`d1-skeleton--active`),await A(r[3]).not.toHaveClass(`d1-skeleton--visible`),await A(r[3]).not.toHaveClass(`d1-skeleton--invisible`),await A(r[3]).toHaveAttribute(`aria-busy`,`false`),await A(r[2]).not.toHaveClass(`d1-skeleton--active`),await A(r[2]).toHaveClass(`d1-skeleton--invisible`),await A(r[2]).toHaveClass(`d1-skeleton--visible`)})}},R={name:`Тест: Классы scoped-слота`,render:()=>({components:{D1Skeleton:y},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">Scoped slot SkeletonClassesList (9 classes)</div>
            <D1Skeleton :active="true">
              <template #default="{ classText, classTextVariant, classBackground, classBackgroundAfter, classBackgroundBefore, classBackgroundVariant, classBorder, classBorderVariant, classNone }">
                <div class="wiki-storybook-flex">
                  <span data-testid="slot-text" :class="classText">Text</span>
                  <span data-testid="slot-text-variant" :class="classTextVariant">Text Variant</span>
                  <div data-testid="slot-background" :class="classBackground" style="width: 48px; height: 32px;">BG</div>
                  <div data-testid="slot-background-after" :class="classBackgroundAfter" style="width: 48px; height: 32px;">After</div>
                  <div data-testid="slot-background-before" :class="classBackgroundBefore" style="width: 48px; height: 32px;">Before</div>
                  <div data-testid="slot-background-variant" :class="classBackgroundVariant" style="width: 48px; height: 32px;">BG Variant</div>
                  <div data-testid="slot-border" :class="classBorder" style="width: 48px; height: 32px; border-width: 2px; border-style: solid;">Border</div>
                  <div data-testid="slot-border-variant" :class="classBorderVariant" style="width: 48px; height: 32px; border-width: 2px; border-style: solid;">Border Variant</div>
                  <span data-testid="slot-none" :class="classNone">Hidden Content</span>
                </div>
              </template>
            </D1Skeleton>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=j(e),n=e.querySelector(`.d1-skeleton`);await A(n).toBeInTheDocument(),await A(n).toHaveClass(`d1-skeleton--active`),await A(n).toHaveClass(`d1-skeleton--visible`),await A(n).toHaveClass(`d1-skeleton--invisible`),await A(t.getByTestId(`slot-text`)).toHaveClass(`d1-skeleton__text`),await A(t.getByTestId(`slot-text-variant`)).toHaveClass(`d1-skeleton__textVariant`),await A(t.getByTestId(`slot-background`)).toHaveClass(`d1-skeleton__background`),await A(t.getByTestId(`slot-background-after`)).toHaveClass(`d1-skeleton__backgroundAfter`),await A(t.getByTestId(`slot-background-before`)).toHaveClass(`d1-skeleton__backgroundBefore`),await A(t.getByTestId(`slot-background-variant`)).toHaveClass(`d1-skeleton__backgroundVariant`),await A(t.getByTestId(`slot-border`)).toHaveClass(`d1-skeleton__border`),await A(t.getByTestId(`slot-border-variant`)).toHaveClass(`d1-skeleton__borderVariant`),await A(t.getByTestId(`slot-none`)).toHaveClass(`d1-skeleton__none`)}},z={name:`Тест: Режим невидимости и комбинации состояний`,render:()=>({components:{D1Skeleton:y},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">active=false (default)</div>
            <D1Skeleton :active="false">
              <div class="d1-skeleton__text">Inactive text</div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">active=false + invisible=false</div>
            <D1Skeleton :active="false" :invisible="false">
              <div class="d1-skeleton__text">Inactive visible</div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">active=true + invisible=true</div>
            <D1Skeleton :active="true" :invisible="true">
              <div class="d1-skeleton__text">Active invisible</div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">active=true + invisible=false</div>
            <D1Skeleton :active="true" :invisible="false">
              <div class="d1-skeleton__text">Active not invisible</div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">active + invisible=true + delay=60000</div>
            <D1Skeleton :active="true" :invisible="true" :delay="60000">
              <div class="d1-skeleton__text">Masked during delay</div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">active + invisible=false + delay=60000</div>
            <D1Skeleton :active="true" :invisible="false" :delay="60000">
              <div class="d1-skeleton__text">Unmasked during delay</div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">active + negative delays (-50/-100)</div>
            <D1Skeleton :active="true" :delay="-50" :delay-hide="-100">
              <div class="d1-skeleton__text">Negative delay fallback</div>
            </D1Skeleton>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-skeleton`);await A(t.length).toBe(7),await A(t[0]).not.toHaveClass(`d1-skeleton--active`),await A(t[0]).not.toHaveClass(`d1-skeleton--visible`),await A(t[0]).not.toHaveClass(`d1-skeleton--invisible`),await A(t[0]).toHaveAttribute(`aria-busy`,`false`),await A(t[0]).not.toHaveAttribute(`aria-live`),await A(t[1]).not.toHaveClass(`d1-skeleton--active`),await A(t[1]).not.toHaveClass(`d1-skeleton--visible`),await A(t[1]).not.toHaveClass(`d1-skeleton--invisible`),await A(t[1]).toHaveAttribute(`aria-busy`,`false`),await A(t[2]).toHaveClass(`d1-skeleton--active`),await A(t[2]).toHaveClass(`d1-skeleton--visible`),await A(t[2]).toHaveClass(`d1-skeleton--invisible`),await A(t[2]).toHaveAttribute(`aria-busy`,`true`),await A(t[3]).toHaveClass(`d1-skeleton--active`),await A(t[3]).toHaveClass(`d1-skeleton--visible`),await A(t[3]).not.toHaveClass(`d1-skeleton--invisible`),await A(t[3]).toHaveAttribute(`aria-busy`,`true`),await A(t[4]).toHaveClass(`d1-skeleton--active`),await A(t[4]).not.toHaveClass(`d1-skeleton--visible`),await A(t[4]).toHaveClass(`d1-skeleton--invisible`),await A(t[4]).toHaveAttribute(`aria-busy`,`true`),await A(t[5]).toHaveClass(`d1-skeleton--active`),await A(t[5]).not.toHaveClass(`d1-skeleton--visible`),await A(t[5]).not.toHaveClass(`d1-skeleton--invisible`),await A(t[5]).toHaveAttribute(`aria-busy`,`true`),await A(t[6]).toHaveClass(`d1-skeleton--active`),await A(t[6]).toHaveClass(`d1-skeleton--visible`),await A(t[6]).toHaveClass(`d1-skeleton--invisible`),await A(t[6]).toHaveAttribute(`aria-busy`,`true`)}},B={name:`Тест: Наследование провайдера и дочерние компоненты`,render:()=>({components:{D1Skeleton:y,D1Icon:c,D1SkeletonItem:x},setup(){return{parentActive:n(!0),childActive:n(!1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="parentActive = !parentActive">Parent Active: {{ parentActive }}</button>
            <button class="wiki-storybook-button" @click="childActive = !childActive">Child Active: {{ childActive }}</button>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--auto">
            <D1Skeleton data-testid="parent-skeleton" :active="parentActive">
              <div class="wiki-storybook-flex-align-center">
                <D1Icon data-testid="child-icon" icon="home" is-skeleton/>
                <D1SkeletonItem data-testid="child-skeleton-item" label="Skeleton item text" text/>
                <D1Skeleton data-testid="nested-skeleton" :active="childActive">
                  <span class="d1-skeleton__text">Nested inherited text</span>
                </D1Skeleton>
              </div>
            </D1Skeleton>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=j(e),r=n.getByTestId(`parent-skeleton`),i=n.getByTestId(`nested-skeleton`),a=n.getByTestId(`child-icon`),o=n.getByTestId(`child-skeleton-item`);await A(r).toHaveClass(`d1-skeleton--active`),await A(r).toHaveClass(`d1-skeleton--visible`),await A(r).toHaveClass(`d1-skeleton--invisible`),await A(r).toHaveAttribute(`aria-busy`,`true`),await A(i).toHaveClass(`d1-skeleton--active`),await A(i).toHaveClass(`d1-skeleton--visible`),await A(i).toHaveClass(`d1-skeleton--invisible`),await A(i).toHaveAttribute(`aria-busy`,`true`),await A(a).toHaveClass(`d1-skeleton__backgroundVariant`),await A(o).toHaveClass(`d1-skeleton__text`),await t(`Keep the nested Skeleton busy when local loading outlasts the parent`,async()=>{let e=n.getByRole(`button`,{name:/Parent Active:/i}),t=n.getByRole(`button`,{name:/Child Active:/i});await M.click(t),await M.click(e),await A(r).toHaveAttribute(`aria-busy`,`false`),await A(i).toHaveAttribute(`aria-busy`,`true`),await A(i).toHaveAttribute(`inert`),await A(i).toHaveClass(`d1-skeleton--visible`),await M.click(e),await M.click(t)}),await t(`Deactivate parent Skeleton and verify nested Skeleton also deactivates`,async()=>{let e=n.getByRole(`button`,{name:/Parent Active:/i});await M.click(e),await A(r).not.toHaveClass(`d1-skeleton--visible`),await A(r).not.toHaveClass(`d1-skeleton--invisible`),await A(r).toHaveAttribute(`aria-busy`,`false`),await A(i).not.toHaveClass(`d1-skeleton--visible`),await A(i).not.toHaveClass(`d1-skeleton--invisible`),await A(i).toHaveAttribute(`aria-busy`,`false`)}),await t(`Activate nested Skeleton independently while parent is inactive`,async()=>{let e=n.getByRole(`button`,{name:/Child Active:/i});await M.click(e),await A(r).not.toHaveClass(`d1-skeleton--visible`),await A(r).toHaveAttribute(`aria-busy`,`false`),await A(i).toHaveClass(`d1-skeleton--active`),await A(i).toHaveClass(`d1-skeleton--visible`),await A(i).toHaveClass(`d1-skeleton--invisible`),await A(i).toHaveAttribute(`aria-busy`,`true`)}),await t(`Restore initial state`,async()=>{let e=n.getByRole(`button`,{name:/Child Active:/i}),t=n.getByRole(`button`,{name:/Parent Active:/i});await M.click(e),await M.click(t),await A(r).toHaveClass(`d1-skeleton--visible`),await A(i).toHaveClass(`d1-skeleton--visible`)})}},V={name:`Тест: Метод isActive и переходы с задержкой`,render:()=>({components:{D1Skeleton:y},setup(){let e=n(),t=n(!1),r=n(0),i=n(120),a=n(!1),o=()=>{a.value=!!e.value?.isActive?.()};return{skeletonRef:e,active:t,delayValue:r,delayHideValue:i,exposedActive:a,syncExposed:o,setActive:e=>{t.value=e,o()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="delayValue = 0; delayHideValue = 120; setActive(true)">Activate Immediate</button>
            <button class="wiki-storybook-button" @click="setActive(false)">Deactivate</button>
            <button class="wiki-storybook-button" @click="delayValue = 120; delayHideValue = 0; setActive(true)">Activate Delayed (120ms)</button>
            <button class="wiki-storybook-button" @click="syncExposed()">Read Expose</button>
            <span data-testid="exposed-status">isActive(): {{ exposedActive }}</span>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <D1Skeleton
              ref="skeletonRef"
              data-testid="expose-skeleton"
              :active="active"
              :delay="delayValue"
              :delay-hide="delayHideValue"
            >
              <div class="d1-skeleton__text">Exposed skeleton state target</div>
            </D1Skeleton>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=j(e),r=n.getByTestId(`expose-skeleton`),i=n.getByTestId(`exposed-status`),a=n.getByRole(`button`,{name:`Activate Immediate`}),o=n.getByRole(`button`,{name:`Deactivate`}),s=n.getByRole(`button`,{name:`Activate Delayed (120ms)`}),c=n.getByRole(`button`,{name:`Read Expose`});await A(r).toHaveAttribute(`aria-busy`,`false`),await A(i).toHaveTextContent(`isActive(): false`),await t(`Activate immediately and verify exposed isActive() returns true`,async()=>{await M.click(a),await M.click(c),await A(i).toHaveTextContent(`isActive(): true`),await A(r).toHaveClass(`d1-skeleton--visible`),await A(r).toHaveClass(`d1-skeleton--invisible`),await A(r).toHaveAttribute(`aria-busy`,`true`)}),await t(`Deactivate and verify delayHide keeps visible briefly then hides`,async()=>{await M.click(o),await M.click(c),await A(i).toHaveTextContent(`isActive(): false`),await A(r).toHaveClass(`d1-skeleton--invisible`),await N(async()=>{await A(r).not.toHaveClass(`d1-skeleton--visible`),await A(r).not.toHaveClass(`d1-skeleton--invisible`)})}),await t(`Activate with 120ms delay and wait for visible state`,async()=>{await M.click(s),await M.click(c),await A(i).toHaveTextContent(`isActive(): true`),await A(r).toHaveClass(`d1-skeleton--invisible`),await N(async()=>{await A(r).toHaveClass(`d1-skeleton--visible`)})})}},H={name:`Тест: Пустые слоты и размонтирование во время задержки`,render:()=>({components:{D1Skeleton:y},setup(){return{mounted:n(!1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <button class="wiki-storybook-button" @click="mounted = !mounted">Toggle Mount</button>
          <D1Skeleton data-testid="empty-inactive"/>
          <D1Skeleton data-testid="empty-active" active/>
          <D1Skeleton v-if="mounted" data-testid="delayed-mount" active :delay="120">
            <span class="d1-skeleton__text">Delayed content</span>
          </D1Skeleton>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=j(e),r=n.getByRole(`button`,{name:`Toggle Mount`});await A(n.getByTestId(`empty-inactive`)).toHaveAttribute(`aria-busy`,`false`),await A(n.getByTestId(`empty-active`)).toHaveAttribute(`aria-busy`,`true`),await A(n.getByTestId(`empty-inactive`).children.length).toBe(0),await A(n.getByTestId(`empty-active`).children.length).toBe(0),await A(n.queryByTestId(`delayed-mount`)).not.toBeInTheDocument(),await t(`Unmount while the appearance timer is pending`,async()=>{await M.click(r),await A(n.getByTestId(`delayed-mount`)).toHaveAttribute(`aria-busy`,`true`),await M.click(r),await A(n.queryByTestId(`delayed-mount`)).not.toBeInTheDocument()}),await t(`Remount and allow the new instance to become visible`,async()=>{await M.click(r),await N(async()=>{await A(n.getByTestId(`delayed-mount`)).toHaveClass(`d1-skeleton--visible`)}),await M.click(r),await A(n.queryByTestId(`delayed-mount`)).not.toBeInTheDocument()})}},U=[`Skeleton`,`SkeletonBasic`,`SkeletonDelays`,`SkeletonTestSlot`,`SkeletonTestInvisibleAndStates`,`SkeletonTestProviderAndChildren`,`SkeletonTestExpose`,`SkeletonTestEmptyAndUnmount`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Skeleton },
    setup: () => ({ args }),
    template: \`
      <D1Skeleton v-bind="args">
      <div class="wiki-storybook-card d1-skeleton__background">
        <div class="wiki-storybook-card__image d1-skeleton__background" style="background-image: url('\${image1}')"/>
        <div class="wiki-storybook-card__content">
          <div>
            <div class="wiki-storybook-card__label d1-skeleton__text">Product Name</div>
            <div class="wiki-storybook-card__information d1-skeleton__textVariant">Short description</div>
          </div>
          <div class="wiki-storybook-card__description d1-skeleton__text">
            Detailed product description that tells about its main features and advantages.
          </div>
          <div class="wiki-storybook-card__actions">
            <button class="wiki-storybook-button d1-skeleton__background">Buy Now</button>
          </div>
        </div>
      </div>
    </D1Skeleton>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-skeleton')
    await expect(component).toBeInTheDocument()
    await expect(component).not.toHaveAttribute('aria-live')
    await expect(component).toHaveAttribute('aria-busy')
    await expect(component?.querySelector('.d1-skeleton__background')).toBeInTheDocument()
    await expect(component?.querySelector('.d1-skeleton__text')).toBeInTheDocument()
    await expect(component?.querySelector('.d1-skeleton__textVariant')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Базовое использование',
  render: () => ({
    components: { D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">text</div>
            <D1Skeleton :active="true">
              <div class="d1-skeleton__text">Text placeholder</div>
              <div class="d1-skeleton__text">Text placeholder</div>
              <div class="d1-skeleton__text">Text placeholder</div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">textVariant</div>
            <D1Skeleton :active="true">
              <div class="d1-skeleton__textVariant">Text placeholder</div>
              <div class="d1-skeleton__textVariant">Text placeholder</div>
              <div class="d1-skeleton__textVariant">Text placeholder</div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">background</div>
            <D1Skeleton :active="true">
              <div
                class="d1-skeleton__background"
                style="width: 128px; height: 128px;"
              >
                Text placeholder
              </div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">backgroundVariant</div>
            <D1Skeleton :active="true">
              <div
                class="d1-skeleton__backgroundVariant"
                style="width: 128px; height: 128px;"
              >
                Background Variant
              </div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">border</div>
            <D1Skeleton :active="true">
              <div
                class="d1-skeleton__border"
                style="width: 128px; height: 128px; border-width: 2px; border-style: solid;"
              >
                Border placeholder
              </div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">borderVariant</div>
            <D1Skeleton :active="true">
              <div
                class="d1-skeleton__borderVariant"
                style="width: 128px; height: 128px; border-width: 2px; border-style: solid;"
              >
                Border Variant
              </div>
            </D1Skeleton>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const skeletons = canvasElement.querySelectorAll<HTMLElement>('.d1-skeleton')
    await expect(skeletons.length).toBe(6)

    for (const skeleton of skeletons) {
      await expect(skeleton).toHaveClass('d1-skeleton--active')
      await expect(skeleton).toHaveClass('d1-skeleton--visible')
      await expect(skeleton).toHaveClass('d1-skeleton--invisible')
      await expect(skeleton).toHaveAttribute('aria-busy', 'true')
      await expect(skeleton).not.toHaveAttribute('aria-live')
    }

    await expect(skeletons[0].querySelectorAll('.d1-skeleton__text').length).toBe(3)
    await expect(skeletons[1].querySelectorAll('.d1-skeleton__textVariant').length).toBe(3)
    await expect(skeletons[2].querySelector('.d1-skeleton__background')).toBeInTheDocument()
    await expect(skeletons[3].querySelector('.d1-skeleton__backgroundVariant')).toBeInTheDocument()
    await expect(skeletons[4].querySelector('.d1-skeleton__border')).toBeInTheDocument()
    await expect(skeletons[5].querySelector('.d1-skeleton__borderVariant')).toBeInTheDocument()
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Задержки',
  render: () => ({
    components: { D1Skeleton },
    setup() {
      const active = ref(false)
      return {
        active,
        onClick: () => {
          active.value = !active.value
        }
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="onClick">Active: {{ active }}</button>
          </div>

          <div>
            <div class="wiki-storybook-group">
              <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
                <div class="wiki-storybook-item__label">Standard delay (360/0)</div>
                <D1Skeleton :active="active" delay="360" delayHide="0">
                  <div class="d1-skeleton__text">Text placeholder</div>
                  <div class="d1-skeleton__text">Text placeholder</div>
                  <div class="d1-skeleton__text">Text placeholder</div>
                </D1Skeleton>
              </div>

              <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
                <div class="wiki-storybook-item__label">Slow appearance (1000/0)</div>
                <D1Skeleton :active="active" delay="1000" delayHide="0">
                  <div class="d1-skeleton__text">Text placeholder</div>
                  <div class="d1-skeleton__text">Text placeholder</div>
                  <div class="d1-skeleton__text">Text placeholder</div>
                </D1Skeleton>
              </div>

              <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
                <div class="wiki-storybook-item__label">Delay before hiding (0/1000)</div>
                <D1Skeleton :active="active" delay="0" delayHide="1000">
                  <div class="d1-skeleton__text">Text placeholder</div>
                  <div class="d1-skeleton__text">Text placeholder</div>
                  <div class="d1-skeleton__text">Text placeholder</div>
                </D1Skeleton>
              </div>

              <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
                <div class="wiki-storybook-item__label">No delays (0/0)</div>
                <D1Skeleton :active="active" delay="0" delayHide="0">
                  <div class="d1-skeleton__text">Text placeholder</div>
                  <div class="d1-skeleton__text">Text placeholder</div>
                  <div class="d1-skeleton__text">Text placeholder</div>
                </D1Skeleton>
              </div>
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const skeletons = canvasElement.querySelectorAll<HTMLElement>('.d1-skeleton')
    await expect(skeletons.length).toBe(4)

    // Initial inactive state
    for (const skeleton of skeletons) {
      await expect(skeleton).not.toHaveClass('d1-skeleton--active')
      await expect(skeleton).not.toHaveClass('d1-skeleton--visible')
      await expect(skeleton).not.toHaveClass('d1-skeleton--invisible')
      await expect(skeleton).toHaveAttribute('aria-busy', 'false')
    }

    await step('Activate skeletons and verify immediate vs delayed visibility', async () => {
      const toggleButton = canvas.getByRole('button', { name: /Active:/i })
      await userEvent.click(toggleButton)

      // Immediate delay="0" skeletons (indices 2 and 3) become visible right away
      await expect(skeletons[2]).toHaveClass('d1-skeleton--active')
      await expect(skeletons[2]).toHaveClass('d1-skeleton--visible')
      await expect(skeletons[2]).toHaveClass('d1-skeleton--invisible')
      await expect(skeletons[2]).toHaveAttribute('aria-busy', 'true')

      await expect(skeletons[3]).toHaveClass('d1-skeleton--active')
      await expect(skeletons[3]).toHaveClass('d1-skeleton--visible')
      await expect(skeletons[3]).toHaveClass('d1-skeleton--invisible')

      // Standard delay="360" skeleton (index 0) becomes visible after timer elapses
      await waitFor(async () => {
        await expect(skeletons[0]).toHaveClass('d1-skeleton--visible')
      })
    })

    await step('Deactivate skeletons and verify immediate vs delayed hiding', async () => {
      const toggleButton = canvas.getByRole('button', { name: /Active:/i })
      await userEvent.click(toggleButton)

      // No-delay skeleton (index 3) hides immediately
      await expect(skeletons[3]).not.toHaveClass('d1-skeleton--active')
      await expect(skeletons[3]).not.toHaveClass('d1-skeleton--visible')
      await expect(skeletons[3]).not.toHaveClass('d1-skeleton--invisible')
      await expect(skeletons[3]).toHaveAttribute('aria-busy', 'false')

      // Delay-before-hiding skeleton (index 2, delayHide="1000") keeps invisible and visible during delayHide
      await expect(skeletons[2]).not.toHaveClass('d1-skeleton--active')
      await expect(skeletons[2]).toHaveClass('d1-skeleton--invisible')
      await expect(skeletons[2]).toHaveClass('d1-skeleton--visible')
    })
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Классы scoped-слота',
  render: () => ({
    components: { D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">Scoped slot SkeletonClassesList (9 classes)</div>
            <D1Skeleton :active="true">
              <template #default="{ classText, classTextVariant, classBackground, classBackgroundAfter, classBackgroundBefore, classBackgroundVariant, classBorder, classBorderVariant, classNone }">
                <div class="wiki-storybook-flex">
                  <span data-testid="slot-text" :class="classText">Text</span>
                  <span data-testid="slot-text-variant" :class="classTextVariant">Text Variant</span>
                  <div data-testid="slot-background" :class="classBackground" style="width: 48px; height: 32px;">BG</div>
                  <div data-testid="slot-background-after" :class="classBackgroundAfter" style="width: 48px; height: 32px;">After</div>
                  <div data-testid="slot-background-before" :class="classBackgroundBefore" style="width: 48px; height: 32px;">Before</div>
                  <div data-testid="slot-background-variant" :class="classBackgroundVariant" style="width: 48px; height: 32px;">BG Variant</div>
                  <div data-testid="slot-border" :class="classBorder" style="width: 48px; height: 32px; border-width: 2px; border-style: solid;">Border</div>
                  <div data-testid="slot-border-variant" :class="classBorderVariant" style="width: 48px; height: 32px; border-width: 2px; border-style: solid;">Border Variant</div>
                  <span data-testid="slot-none" :class="classNone">Hidden Content</span>
                </div>
              </template>
            </D1Skeleton>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const skeleton = canvasElement.querySelector<HTMLElement>('.d1-skeleton')
    await expect(skeleton).toBeInTheDocument()
    await expect(skeleton).toHaveClass('d1-skeleton--active')
    await expect(skeleton).toHaveClass('d1-skeleton--visible')
    await expect(skeleton).toHaveClass('d1-skeleton--invisible')

    await expect(canvas.getByTestId('slot-text')).toHaveClass('d1-skeleton__text')
    await expect(canvas.getByTestId('slot-text-variant')).toHaveClass('d1-skeleton__textVariant')
    await expect(canvas.getByTestId('slot-background')).toHaveClass('d1-skeleton__background')
    await expect(canvas.getByTestId('slot-background-after')).toHaveClass('d1-skeleton__backgroundAfter')
    await expect(canvas.getByTestId('slot-background-before')).toHaveClass('d1-skeleton__backgroundBefore')
    await expect(canvas.getByTestId('slot-background-variant')).toHaveClass('d1-skeleton__backgroundVariant')
    await expect(canvas.getByTestId('slot-border')).toHaveClass('d1-skeleton__border')
    await expect(canvas.getByTestId('slot-border-variant')).toHaveClass('d1-skeleton__borderVariant')
    await expect(canvas.getByTestId('slot-none')).toHaveClass('d1-skeleton__none')
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Режим невидимости и комбинации состояний',
  render: () => ({
    components: { D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">active=false (default)</div>
            <D1Skeleton :active="false">
              <div class="d1-skeleton__text">Inactive text</div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">active=false + invisible=false</div>
            <D1Skeleton :active="false" :invisible="false">
              <div class="d1-skeleton__text">Inactive visible</div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">active=true + invisible=true</div>
            <D1Skeleton :active="true" :invisible="true">
              <div class="d1-skeleton__text">Active invisible</div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">active=true + invisible=false</div>
            <D1Skeleton :active="true" :invisible="false">
              <div class="d1-skeleton__text">Active not invisible</div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">active + invisible=true + delay=60000</div>
            <D1Skeleton :active="true" :invisible="true" :delay="60000">
              <div class="d1-skeleton__text">Masked during delay</div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">active + invisible=false + delay=60000</div>
            <D1Skeleton :active="true" :invisible="false" :delay="60000">
              <div class="d1-skeleton__text">Unmasked during delay</div>
            </D1Skeleton>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">active + negative delays (-50/-100)</div>
            <D1Skeleton :active="true" :delay="-50" :delay-hide="-100">
              <div class="d1-skeleton__text">Negative delay fallback</div>
            </D1Skeleton>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const skeletons = canvasElement.querySelectorAll<HTMLElement>('.d1-skeleton')
    await expect(skeletons.length).toBe(7)

    // 0. active=false, invisible=true (default)
    await expect(skeletons[0]).not.toHaveClass('d1-skeleton--active')
    await expect(skeletons[0]).not.toHaveClass('d1-skeleton--visible')
    await expect(skeletons[0]).not.toHaveClass('d1-skeleton--invisible')
    await expect(skeletons[0]).toHaveAttribute('aria-busy', 'false')
    await expect(skeletons[0]).not.toHaveAttribute('aria-live')

    // 1. active=false, invisible=false
    await expect(skeletons[1]).not.toHaveClass('d1-skeleton--active')
    await expect(skeletons[1]).not.toHaveClass('d1-skeleton--visible')
    await expect(skeletons[1]).not.toHaveClass('d1-skeleton--invisible')
    await expect(skeletons[1]).toHaveAttribute('aria-busy', 'false')

    // 2. active=true, invisible=true (default immediate)
    await expect(skeletons[2]).toHaveClass('d1-skeleton--active')
    await expect(skeletons[2]).toHaveClass('d1-skeleton--visible')
    await expect(skeletons[2]).toHaveClass('d1-skeleton--invisible')
    await expect(skeletons[2]).toHaveAttribute('aria-busy', 'true')

    // 3. active=true, invisible=false (visible without invisible modifier)
    await expect(skeletons[3]).toHaveClass('d1-skeleton--active')
    await expect(skeletons[3]).toHaveClass('d1-skeleton--visible')
    await expect(skeletons[3]).not.toHaveClass('d1-skeleton--invisible')
    await expect(skeletons[3]).toHaveAttribute('aria-busy', 'true')

    // 4. active=true, invisible=true, delay=60000 (immediately invisible while waiting for delay)
    await expect(skeletons[4]).toHaveClass('d1-skeleton--active')
    await expect(skeletons[4]).not.toHaveClass('d1-skeleton--visible')
    await expect(skeletons[4]).toHaveClass('d1-skeleton--invisible')
    await expect(skeletons[4]).toHaveAttribute('aria-busy', 'true')

    // 5. active=true, invisible=false, delay=60000 (neither visible nor invisible while waiting for delay)
    await expect(skeletons[5]).toHaveClass('d1-skeleton--active')
    await expect(skeletons[5]).not.toHaveClass('d1-skeleton--visible')
    await expect(skeletons[5]).not.toHaveClass('d1-skeleton--invisible')
    await expect(skeletons[5]).toHaveAttribute('aria-busy', 'true')

    // 6. active=true, delay=-50, delayHide=-100 (negative values treated as <= 0, immediately visible)
    await expect(skeletons[6]).toHaveClass('d1-skeleton--active')
    await expect(skeletons[6]).toHaveClass('d1-skeleton--visible')
    await expect(skeletons[6]).toHaveClass('d1-skeleton--invisible')
    await expect(skeletons[6]).toHaveAttribute('aria-busy', 'true')
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Наследование провайдера и дочерние компоненты',
  render: () => ({
    components: { D1Skeleton, D1Icon, D1SkeletonItem },
    setup() {
      const parentActive = ref(true)
      const childActive = ref(false)

      return {
        parentActive,
        childActive
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="parentActive = !parentActive">Parent Active: {{ parentActive }}</button>
            <button class="wiki-storybook-button" @click="childActive = !childActive">Child Active: {{ childActive }}</button>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--auto">
            <D1Skeleton data-testid="parent-skeleton" :active="parentActive">
              <div class="wiki-storybook-flex-align-center">
                <D1Icon data-testid="child-icon" icon="home" is-skeleton/>
                <D1SkeletonItem data-testid="child-skeleton-item" label="Skeleton item text" text/>
                <D1Skeleton data-testid="nested-skeleton" :active="childActive">
                  <span class="d1-skeleton__text">Nested inherited text</span>
                </D1Skeleton>
              </div>
            </D1Skeleton>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const parentSkeleton = canvas.getByTestId('parent-skeleton')
    const nestedSkeleton = canvas.getByTestId('nested-skeleton')
    const childIcon = canvas.getByTestId('child-icon')
    const childSkeletonItem = canvas.getByTestId('child-skeleton-item')

    // Initial state: parentActive=true, childActive=false -> nested Skeleton inherits active status from parent provider
    await expect(parentSkeleton).toHaveClass('d1-skeleton--active')
    await expect(parentSkeleton).toHaveClass('d1-skeleton--visible')
    await expect(parentSkeleton).toHaveClass('d1-skeleton--invisible')
    await expect(parentSkeleton).toHaveAttribute('aria-busy', 'true')

    await expect(nestedSkeleton).toHaveClass('d1-skeleton--active')
    await expect(nestedSkeleton).toHaveClass('d1-skeleton--visible')
    await expect(nestedSkeleton).toHaveClass('d1-skeleton--invisible')
    await expect(nestedSkeleton).toHaveAttribute('aria-busy', 'true')

    await expect(childIcon).toHaveClass('d1-skeleton__backgroundVariant')
    await expect(childSkeletonItem).toHaveClass('d1-skeleton__text')

    await step('Keep the nested Skeleton busy when local loading outlasts the parent', async () => {
      const parentButton = canvas.getByRole('button', { name: /Parent Active:/i })
      const childButton = canvas.getByRole('button', { name: /Child Active:/i })
      await userEvent.click(childButton)
      await userEvent.click(parentButton)

      await expect(parentSkeleton).toHaveAttribute('aria-busy', 'false')
      await expect(nestedSkeleton).toHaveAttribute('aria-busy', 'true')
      await expect(nestedSkeleton).toHaveAttribute('inert')
      await expect(nestedSkeleton).toHaveClass('d1-skeleton--visible')

      await userEvent.click(parentButton)
      await userEvent.click(childButton)
    })

    await step('Deactivate parent Skeleton and verify nested Skeleton also deactivates', async () => {
      const parentButton = canvas.getByRole('button', { name: /Parent Active:/i })
      await userEvent.click(parentButton)

      await expect(parentSkeleton).not.toHaveClass('d1-skeleton--visible')
      await expect(parentSkeleton).not.toHaveClass('d1-skeleton--invisible')
      await expect(parentSkeleton).toHaveAttribute('aria-busy', 'false')

      await expect(nestedSkeleton).not.toHaveClass('d1-skeleton--visible')
      await expect(nestedSkeleton).not.toHaveClass('d1-skeleton--invisible')
      await expect(nestedSkeleton).toHaveAttribute('aria-busy', 'false')
    })

    await step('Activate nested Skeleton independently while parent is inactive', async () => {
      const childButton = canvas.getByRole('button', { name: /Child Active:/i })
      await userEvent.click(childButton)

      await expect(parentSkeleton).not.toHaveClass('d1-skeleton--visible')
      await expect(parentSkeleton).toHaveAttribute('aria-busy', 'false')

      await expect(nestedSkeleton).toHaveClass('d1-skeleton--active')
      await expect(nestedSkeleton).toHaveClass('d1-skeleton--visible')
      await expect(nestedSkeleton).toHaveClass('d1-skeleton--invisible')
      await expect(nestedSkeleton).toHaveAttribute('aria-busy', 'true')
    })

    await step('Restore initial state', async () => {
      const childButton = canvas.getByRole('button', { name: /Child Active:/i })
      const parentButton = canvas.getByRole('button', { name: /Parent Active:/i })
      await userEvent.click(childButton)
      await userEvent.click(parentButton)

      await expect(parentSkeleton).toHaveClass('d1-skeleton--visible')
      await expect(nestedSkeleton).toHaveClass('d1-skeleton--visible')
    })
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Метод isActive и переходы с задержкой',
  render: () => ({
    components: { D1Skeleton },
    setup() {
      const skeletonRef = ref<{ isActive: () => boolean }>()
      const active = ref(false)
      const delayValue = ref<number | string>(0)
      const delayHideValue = ref<number | string>(120)
      const exposedActive = ref(false)

      const syncExposed = () => {
        exposedActive.value = Boolean(skeletonRef.value?.isActive?.())
      }

      const setActive = (nextState: boolean) => {
        active.value = nextState
        syncExposed()
      }

      return {
        skeletonRef,
        active,
        delayValue,
        delayHideValue,
        exposedActive,
        syncExposed,
        setActive
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="delayValue = 0; delayHideValue = 120; setActive(true)">Activate Immediate</button>
            <button class="wiki-storybook-button" @click="setActive(false)">Deactivate</button>
            <button class="wiki-storybook-button" @click="delayValue = 120; delayHideValue = 0; setActive(true)">Activate Delayed (120ms)</button>
            <button class="wiki-storybook-button" @click="syncExposed()">Read Expose</button>
            <span data-testid="exposed-status">isActive(): {{ exposedActive }}</span>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <D1Skeleton
              ref="skeletonRef"
              data-testid="expose-skeleton"
              :active="active"
              :delay="delayValue"
              :delay-hide="delayHideValue"
            >
              <div class="d1-skeleton__text">Exposed skeleton state target</div>
            </D1Skeleton>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const skeleton = canvas.getByTestId('expose-skeleton')
    const exposedStatus = canvas.getByTestId('exposed-status')
    const activateImmediateButton = canvas.getByRole('button', { name: 'Activate Immediate' })
    const deactivateButton = canvas.getByRole('button', { name: 'Deactivate' })
    const activateDelayedButton = canvas.getByRole('button', { name: 'Activate Delayed (120ms)' })
    const readExposeButton = canvas.getByRole('button', { name: 'Read Expose' })

    await expect(skeleton).toHaveAttribute('aria-busy', 'false')
    await expect(exposedStatus).toHaveTextContent('isActive(): false')

    await step('Activate immediately and verify exposed isActive() returns true', async () => {
      await userEvent.click(activateImmediateButton)
      await userEvent.click(readExposeButton)

      await expect(exposedStatus).toHaveTextContent('isActive(): true')
      await expect(skeleton).toHaveClass('d1-skeleton--visible')
      await expect(skeleton).toHaveClass('d1-skeleton--invisible')
      await expect(skeleton).toHaveAttribute('aria-busy', 'true')
    })

    await step('Deactivate and verify delayHide keeps visible briefly then hides', async () => {
      await userEvent.click(deactivateButton)
      await userEvent.click(readExposeButton)

      await expect(exposedStatus).toHaveTextContent('isActive(): false')
      await expect(skeleton).toHaveClass('d1-skeleton--invisible')

      await waitFor(async () => {
        await expect(skeleton).not.toHaveClass('d1-skeleton--visible')
        await expect(skeleton).not.toHaveClass('d1-skeleton--invisible')
      })
    })

    await step('Activate with 120ms delay and wait for visible state', async () => {
      await userEvent.click(activateDelayedButton)
      await userEvent.click(readExposeButton)

      await expect(exposedStatus).toHaveTextContent('isActive(): true')
      await expect(skeleton).toHaveClass('d1-skeleton--invisible')

      await waitFor(async () => {
        await expect(skeleton).toHaveClass('d1-skeleton--visible')
      })
    })
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Пустые слоты и размонтирование во время задержки',
  render: () => ({
    components: { D1Skeleton },
    setup() {
      const mounted = ref(false)
      return { mounted }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <button class="wiki-storybook-button" @click="mounted = !mounted">Toggle Mount</button>
          <D1Skeleton data-testid="empty-inactive"/>
          <D1Skeleton data-testid="empty-active" active/>
          <D1Skeleton v-if="mounted" data-testid="delayed-mount" active :delay="120">
            <span class="d1-skeleton__text">Delayed content</span>
          </D1Skeleton>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const toggleButton = canvas.getByRole('button', { name: 'Toggle Mount' })
    await expect(canvas.getByTestId('empty-inactive')).toHaveAttribute('aria-busy', 'false')
    await expect(canvas.getByTestId('empty-active')).toHaveAttribute('aria-busy', 'true')
    await expect(canvas.getByTestId('empty-inactive').children.length).toBe(0)
    await expect(canvas.getByTestId('empty-active').children.length).toBe(0)
    await expect(canvas.queryByTestId('delayed-mount')).not.toBeInTheDocument()

    await step('Unmount while the appearance timer is pending', async () => {
      await userEvent.click(toggleButton)
      await expect(canvas.getByTestId('delayed-mount')).toHaveAttribute('aria-busy', 'true')
      await userEvent.click(toggleButton)
      await expect(canvas.queryByTestId('delayed-mount')).not.toBeInTheDocument()
    })

    await step('Remount and allow the new instance to become visible', async () => {
      await userEvent.click(toggleButton)
      await waitFor(async () => {
        await expect(canvas.getByTestId('delayed-mount')).toHaveClass('d1-skeleton--visible')
      })
      await userEvent.click(toggleButton)
      await expect(canvas.queryByTestId('delayed-mount')).not.toBeInTheDocument()
    })
  }
}`,...H.parameters?.docs?.source}}}})))()}export{W as a,L as i,F as n,D as o,I as r,O as s,k as t};