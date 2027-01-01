import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as r,vi as i,yi as p}from"./iframe-BzIxgMt0.js";import{n as g}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{i as _,n as c,r as m,t as u}from"./D1Icon-BBHNRaoI.js";import{a,d,f,l,n as h,o,s,t as v}from"./wiki-B-HQl-Q9.js";import{n as y,t as b}from"./D1Skeleton-CPlE4ah8.js";var x,S,C,w;function T(){return(T=e((()=>{v(),_(),x=[{name:`active`,type:`boolean`},{name:`animationShow`,type:`boolean`},{name:`animationType`,type:`string`,option:[`type1`,`type2`]},{name:`ariaLabel`,type:`string`},{name:`asPalette`,type:`boolean`},{name:`circle`,type:`boolean`},{name:`detail`,type:`Record<string, any>`},{name:`dir`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`dynamic`,type:`boolean`},{name:`end`,type:`boolean`},{name:`error`,type:`boolean`},{name:`hide`,type:`boolean`},{name:`high`,type:`boolean`},{name:`href`,type:`string`},{name:`icon`,type:`ImageValue<ImageProps>`},{name:`iconActive`,type:`ImageValue<ImageProps>`},{name:`index`,type:`string | number`},{name:`inverse`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`noPointerEvents`,type:`boolean`},{name:`overlay`,type:`boolean`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`rect`,type:`boolean`},{name:`role`,type:`string`},{name:`rounded`,type:`string`,option:[`auto`,`sm`,`md`,`lg`,`xl`,`full`]},{name:`size`,type:`string`,option:[`auto`,`x`,`xs`,`sm`,`md`,`lg`,`xl`,`2xl`,`3xl`,`4xl`,`5xl`,`6xl`,`7xl`,`8xl`,`9xl`]},{name:`square`,type:`boolean`},{name:`start`,type:`boolean`},{name:`success`,type:`boolean`},{name:`tabindex`,type:`string | number`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`turn`,type:`boolean`},{name:`value`,type:`EventClickValue['value']`}],S=[{name:`default`,description:`Slot for custom icon content / Слот для пользовательского контента иконки`,properties:[{name:`props`,type:`(unknown) | undefined`}]}],C=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`load`,description:`Event for the loaded source, including browser-selected responsive candidates / Событие загрузки источника, включая выбранные браузером адаптивные варианты`,properties:[{name:`image`,type:`ImageEventData`}]}],w={component:`Icon`,props:x,slots:S,events:C,defaults:m,wikiDesign:h}})))()}var E;function D(){return(D=e((()=>{f(),o(),T(),E=new d(w.component,w.props,w.defaults,w.wikiDesign,s,g)})))()}var O=t({Icon:()=>P,IconDirection:()=>L,IconDynamic:()=>I,IconPalette:()=>R,IconSkeleton:()=>z,IconState:()=>F,IconTestAccessibilityAndDynamic:()=>U,IconTestEventsAndExpose:()=>W,IconTestNavigationTags:()=>B,IconTestSourcesAndActive:()=>V,IconTestStatesAndAnimations:()=>H,__namedExportsOrder:()=>G,default:()=>N}),k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{i(),c(),D(),y(),r(),o(),p(),{expect:k,within:A,userEvent:j,waitFor:M}=__STORYBOOK_MODULE_TEST__,N={title:`Ui/Icon`,component:u,parameters:{design:`d1`,docs:{description:{component:E.getDescription()}}},argTypes:E.getWiki(),args:E.getValues()},P={render:e=>({components:{D1Icon:u},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center">
        <D1Icon v-bind="args"/>
      </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-icon`);await k(t).toBeInTheDocument(),await k(t).toHaveClass(`d1-icon--animationType--type1`),await k(t).toHaveAttribute(`aria-hidden`,`true`);let n=t?.querySelector(`.d1-icon__icon`),r=t?.querySelector(`.d1-icon__iconActive`);await k(n).toBeInTheDocument(),await k(r).toBeInTheDocument(),await k(n?.textContent?.trim()).toBe(`visibility`),await k(r?.textContent?.trim()).toBe(`visibility_off`),await k(r?.className).toContain(`--hide`)}},F={name:`Состояние иконки`,render:()=>({components:{D1Icon:u},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Default</div>
            <D1Icon icon="home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Active</div>
            <D1Icon icon="heart_minus" icon-active="favorite" :active="true"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Turn (180°)</div>
            <D1Icon icon="expand_more" turn/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Disabled</div>
            <D1Icon icon="home" disabled/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-icon`);await k(t.length).toBe(4),await k(t[0]).toHaveAttribute(`aria-hidden`,`true`);let n=t[0].querySelector(`.d1-icon__icon`);await k(n).toBeInTheDocument(),await k(n?.textContent?.trim()).toBe(`home`),await k(n?.className).not.toContain(`--hide`),await k(t[0].querySelector(`.d1-icon__iconActive`)).toBeNull();let r=t[1].querySelector(`.d1-icon__icon`),i=t[1].querySelector(`.d1-icon__iconActive`);await k(r).toBeInTheDocument(),await k(i).toBeInTheDocument(),await k(r?.textContent?.trim()).toBe(`heart_minus`),await k(r?.className).toContain(`--hide`),await k(i?.textContent?.trim()).toBe(`favorite`),await k(i?.className).not.toContain(`--hide`),await k(t[2]).toHaveClass(`d1-icon--turn`);let p=t[2].querySelector(`.d1-icon__icon`);await k(p?.className).toContain(`--turn`),await k(t[3]).toHaveClass(`d1-icon--disabled`);let g=t[3].querySelector(`.d1-icon__icon`);await k(g?.className).toContain(`--disabled`)}},I={name:`Интерактивный режим (dynamic)`,render:()=>({components:{D1Icon:u},setup(){let e=n(!1),t=n(`None`);return{isVisible:e,lastClickedValue:t,onToggle:(n,r)=>{e.value=!e.value,t.value=String(r.value??``)}}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic toggle</div>
            <D1Icon
              icon="visibility"
              icon-active="visibility_off"
              :active="isVisible"
              dynamic
              aria-label="Toggle visibility"
              value="visibility-toggle"
              @click="onToggle"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic + disabled</div>
            <D1Icon
              icon="lock"
              dynamic
              disabled
              aria-label="Locked action"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelectorAll(`.d1-icon`);await k(n.length).toBe(2);let r=n[0];await k(r).toHaveClass(`d1-icon--dynamic`),await k(r).toHaveAttribute(`role`,`button`),await k(r).toHaveAttribute(`aria-label`,`Toggle visibility`),await k(r).toHaveAttribute(`tabindex`,`0`),await k(r).not.toHaveAttribute(`aria-hidden`);let i=r.querySelector(`.d1-icon__icon`),p=r.querySelector(`.d1-icon__iconActive`);await k(i?.className).not.toContain(`--hide`),await k(p?.className).toContain(`--hide`),await t(`Click dynamic icon to toggle active state`,async()=>{await j.click(r),await k(i?.className).toContain(`--hide`),await k(p?.className).not.toContain(`--hide`)}),await t(`Click dynamic icon again to restore initial state`,async()=>{await j.click(r),await k(i?.className).not.toContain(`--hide`),await k(p?.className).toContain(`--hide`)});let g=n[1];await k(g).toHaveClass(`d1-icon--dynamic`),await k(g).toHaveClass(`d1-icon--disabled`),await k(g).toHaveAttribute(`role`,`button`),await k(g).toHaveAttribute(`aria-label`,`Locked action`),await k(g).toHaveAttribute(`aria-disabled`,`true`),await k(g).not.toHaveAttribute(`tabindex`)}},L={name:`Направление компонента`,render:()=>({components:{D1Icon:u},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">LTR</div>
            <D1Icon dir icon="arrow_forward"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center wiki-storybook-item--rtl">
            <div class="wiki-storybook-item__label">RTL</div>
            <D1Icon dir icon="arrow_forward"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-icon`);await k(t.length).toBe(2),await k(t[0]).toHaveClass(`d1-icon--dir`),await k(t[1]).toHaveClass(`d1-icon--dir`),await k(t[0].querySelector(`.d1-icon__icon`)?.textContent?.trim()).toBe(`arrow_forward`),await k(t[1].querySelector(`.d1-icon__icon`)?.textContent?.trim()).toBe(`arrow_forward`),await k(t[1].closest(`.wiki-storybook-item--rtl`)).toBeInTheDocument()}},R={name:`Палитра`,render:()=>({components:{D1Icon:u},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Basic</div>
            <D1Icon icon="home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Palette</div>
            <D1Icon icon="home" as-palette/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Overlay</div>
            <D1Icon icon="home" as-palette overlay/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-icon`);await k(t.length).toBe(3),await k(t[0]).not.toHaveClass(`d1-icon--asPalette`),await k(t[0]).not.toHaveClass(`d1-icon--overlay`),await k(t[1]).toHaveClass(`d1-icon--asPalette`),await k(t[1]).not.toHaveClass(`d1-icon--overlay`),await k(t[2]).toHaveClass(`d1-icon--asPalette`),await k(t[2]).toHaveClass(`d1-icon--overlay`)}},z={name:`Скелетон`,render:()=>({components:{D1Icon:u,D1Skeleton:b},template:`
        
        <D1Skeleton :active="true">
          <D1Icon is-skeleton icon="home"/>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-icon`);await k(t).toBeInTheDocument(),await k(t?.className).toContain(`skeleton__backgroundVariant`)}},B={name:`Тест: Корневой тег ссылки для href и целей роутера`,render:()=>({components:{D1Icon:u},template:`
        
        <div class="wiki-storybook-group">
          <D1Icon icon="home"/>
          <D1Icon icon="open_in_new" dynamic href="https://example.com" aria-label="External link"/>
          <D1Icon icon="home" dynamic to="/" aria-label="Router link"/>
          <D1Icon icon="settings" :to="{ path: '/settings' }"/>
          <D1Icon
            icon="settings"
            dynamic
            role="link"
            :to="{ path: '/settings', query: { tab: 'notifications' } }"
            href="/settings?tab=notifications"
            aria-label="Notification settings"
          />
          <D1Icon icon="open_in_new" href="https://example.com"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{await M(async()=>{let t=e.querySelectorAll(`.d1-icon`);await k(t.length).toBe(6),await k(t[0].tagName).toBe(`SPAN`),await k(t[1].tagName).toBe(`A`),await k(t[1]).toHaveAttribute(`href`,`https://example.com`),await k(t[2].tagName).toBe(`A`),await k(t[3].tagName).toBe(`A`),await k(t[4].tagName).toBe(`A`),await k(t[4]).toHaveAttribute(`role`,`link`),await k(t[4]).toHaveAttribute(`href`,`/settings?tab=notifications`),await k(t[5].tagName).toBe(`A`)})}},V={name:`Тест: Источники icon и iconActive (иконки, флаги, цвета, объекты ImageProps, файлы, слот default)`,render:()=>({components:{D1Icon:u},setup(){let e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#00897B"/><circle cx="32" cy="32" r="16" fill="#FFFFFF"/></svg>`,t=new Uint8Array([...e].map(e=>e.charCodeAt(0))),n=new File([e],`icon-badge.svg`,{type:`image/svg+xml`});return{image1:l,image2:a,svgBytes:t,svgFile:n}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">outlined -> filled (inactive)</div>
            <D1Icon icon="outlined-home" icon-active="filled-home" :active="false"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">round -> sharp (active)</div>
            <D1Icon icon="round-star" icon-active="sharp-star" active/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">active without iconActive</div>
            <D1Icon icon="material-bookmark" active/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">flag-us -> flag-vn (active)</div>
            <D1Icon icon="flag-us" icon-active="flag-vn" active/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">f-us -> f-vn (active)</div>
            <D1Icon icon="f-us" icon-active="f-vn" active/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">color swatch</div>
            <D1Icon icon="#4CAF50" icon-active="#FF9800" active/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">ImageProps objects (inactive)</div>
            <D1Icon
              :icon="{ value: image1, size: 'contain', tagImg: true, alt: 'Primary icon image' }"
              :icon-active="{ value: image2, size: 'cover', tagImg: true, alt: 'Active icon image' }"
              :active="false"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">ImageProps objects (active)</div>
            <D1Icon
              :icon="{ value: image1, size: 'contain', tagImg: true, alt: 'Primary icon image' }"
              :icon-active="{ value: image2, size: 'cover', tagImg: true, alt: 'Active icon image' }"
              active
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Uint8Array & File (active)</div>
            <D1Icon
              :icon="{ value: svgBytes, size: 'contain', tagImg: true, alt: 'Binary icon' }"
              :icon-active="{ value: svgFile, size: 'contain', tagImg: true, alt: 'File icon' }"
              active
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">default slot + icon</div>
            <D1Icon icon="notifications">
              <span class="custom-slot-badge">3</span>
            </D1Icon>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await M(async()=>{let t=e.querySelectorAll(`.d1-icon`);await k(t.length).toBe(10);let n=t[0].querySelector(`.d1-icon__icon`),r=t[0].querySelector(`.d1-icon__iconActive`);await k(n).toHaveClass(`material-symbols-outlined`),await k(n?.className).not.toContain(`--hide`),await k(r).toHaveClass(`material-icons`),await k(r?.className).toContain(`--hide`);let i=t[1].querySelector(`.d1-icon__icon`),p=t[1].querySelector(`.d1-icon__iconActive`);await k(i).toHaveClass(`material-symbols-rounded`),await k(i?.className).toContain(`--hide`),await k(p).toHaveClass(`material-symbols-sharp`),await k(p?.className).not.toContain(`--hide`);let g=t[2].querySelector(`.d1-icon__icon`);await k(g).toHaveClass(`material-icons`),await k(g?.className).not.toContain(`--hide`),await k(t[2].querySelector(`.d1-icon__iconActive`)).toBeNull();let _=t[3].querySelector(`.d1-icon__icon`),c=t[3].querySelector(`.d1-icon__iconActive`);await k(_?.className).toContain(`--type--flag`),await k(_?.className).toContain(`--hide`),await k(c?.className).toContain(`--type--flag`),await k(c?.className).not.toContain(`--hide`);let m=t[4].querySelector(`.d1-icon__icon`),u=t[4].querySelector(`.d1-icon__iconActive`);await k(m?.querySelector(`.ui-sys-flags--US`)).toBeInTheDocument(),await k(m?.className).toContain(`--hide`),await k(u?.querySelector(`.ui-sys-flags--VN`)).toBeInTheDocument(),await k(u?.className).not.toContain(`--hide`);let a=t[5].querySelector(`.d1-icon__icon`),d=t[5].querySelector(`.d1-icon__iconActive`);await k(a?.className).toContain(`--type--color`),await k(a?.className).toContain(`--hide`),await k(d?.className).toContain(`--type--color`),await k(d?.className).not.toContain(`--hide`);let f=t[6].querySelector(`.d1-icon__icon`),l=t[6].querySelector(`.d1-icon__iconActive`);await k(f?.querySelector(`img`)?.getAttribute(`alt`)).toBe(`Primary icon image`),await k(f?.className).not.toContain(`--hide`),await k(l?.querySelector(`img`)?.getAttribute(`alt`)).toBe(`Active icon image`),await k(l?.className).toContain(`--hide`);let h=t[7].querySelector(`.d1-icon__icon`),o=t[7].querySelector(`.d1-icon__iconActive`);await k(h?.className).toContain(`--hide`),await k(o?.className).not.toContain(`--hide`);let s=t[8].querySelector(`.d1-icon__icon`),v=t[8].querySelector(`.d1-icon__iconActive`);await k(s?.className).toContain(`--type--array`),await k(s?.className).toContain(`--hide`),await k(v?.className).toContain(`--type--file`),await k(v?.className).not.toContain(`--hide`);let y=t[9].querySelector(`.custom-slot-badge`);await k(y?.textContent).toBe(`3`),await k(t[9].querySelector(`.d1-icon__icon`)?.textContent?.trim()).toBe(`notifications`)})}},H={name:`Тест: Визуальные состояния, модификаторы позиционирования и анимации (turn, disabled, hide, noPointerEvents, start, end, high, animationType, animationShow)`,render:()=>({components:{D1Icon:u},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Default (type1)</div>
            <D1Icon icon="expand_more"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">turn</div>
            <D1Icon icon="expand_more" icon-active="expand_less" turn/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1Icon icon="expand_more" icon-active="expand_less" disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">hide</div>
            <D1Icon icon="expand_more" hide/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">turn + disabled</div>
            <D1Icon icon="expand_more" turn disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">turn + hide</div>
            <D1Icon icon="expand_more" turn hide/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">disabled + hide</div>
            <D1Icon icon="expand_more" disabled hide/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">turn + disabled + hide</div>
            <D1Icon icon="expand_more" turn disabled hide/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">asPalette + overlay + dir + turn</div>
            <D1Icon icon="arrow_forward" as-palette overlay dir turn/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">start + high</div>
            <D1Icon icon="chevron_left" start high/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">end + high</div>
            <D1Icon icon="chevron_right" end high/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">animationType="type2" + animationShow</div>
            <D1Icon icon="check" animation-type="type2" animation-show/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">type2 + hide + animationShow</div>
            <D1Icon icon="check" animation-type="type2" hide animation-show/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">custom --width var</div>
            <D1Icon icon="star" style="--d1-icon-width: 36px;"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">noPointerEvents</div>
            <D1Icon icon="touch_app" no-pointer-events/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic + noPointerEvents</div>
            <D1Icon icon="do_not_touch" dynamic no-pointer-events aria-label="Non-pointer dynamic"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-icon`);await k(t.length).toBe(16),await k(t[0]).toHaveClass(`d1-icon--animationType--type1`),await k(t[0]).not.toHaveClass(`d1-icon--turn`),await k(t[0]).not.toHaveClass(`d1-icon--disabled`),await k(t[0]).not.toHaveClass(`d1-icon--hide`),await k(t[1]).toHaveClass(`d1-icon--turn`),await k(t[1].querySelector(`.d1-icon__icon`)?.className).toContain(`--turn`),await k(t[1].querySelector(`.d1-icon__iconActive`)?.className).toContain(`--turn`),await k(t[2]).toHaveClass(`d1-icon--disabled`),await k(t[2].querySelector(`.d1-icon__icon`)?.className).toContain(`--disabled`),await k(t[2].querySelector(`.d1-icon__iconActive`)?.className).toContain(`--disabled`),await k(t[3]).toHaveClass(`d1-icon--hide`),await k(t[4]).toHaveClass(`d1-icon--turn`),await k(t[4]).toHaveClass(`d1-icon--disabled`),await k(t[5]).toHaveClass(`d1-icon--turn`),await k(t[5]).toHaveClass(`d1-icon--hide`),await k(t[6]).toHaveClass(`d1-icon--disabled`),await k(t[6]).toHaveClass(`d1-icon--hide`),await k(t[7]).toHaveClass(`d1-icon--turn`),await k(t[7]).toHaveClass(`d1-icon--disabled`),await k(t[7]).toHaveClass(`d1-icon--hide`),await k(t[8]).toHaveClass(`d1-icon--asPalette`),await k(t[8]).toHaveClass(`d1-icon--overlay`),await k(t[8]).toHaveClass(`d1-icon--dir`),await k(t[8]).toHaveClass(`d1-icon--turn`),await k(t[9]).toHaveClass(`d1-icon--start`),await k(t[9]).toHaveClass(`d1-icon--high`),await k(t[9]).not.toHaveClass(`d1-icon--end`),await k(t[10]).toHaveClass(`d1-icon--end`),await k(t[10]).toHaveClass(`d1-icon--high`),await k(t[10]).not.toHaveClass(`d1-icon--start`),await k(t[11]).toHaveClass(`d1-icon--animationType--type2`),await k(t[11]).toHaveClass(`d1-icon--animationShow`),await k(t[12]).toHaveClass(`d1-icon--animationType--type2`),await k(t[12]).toHaveClass(`d1-icon--hide`),await k(t[12]).toHaveClass(`d1-icon--animationShow`),await k(t[13].style.getPropertyValue(`--d1-icon-width`)).toBe(`36px`),await k(t[0]).not.toHaveClass(`d1-icon--noPointerEvents`),await k(t[14]).toHaveClass(`d1-icon--noPointerEvents`),await k(t[14]).toHaveAttribute(`aria-hidden`,`true`),await k(t[15]).toHaveClass(`d1-icon--dynamic`),await k(t[15]).toHaveClass(`d1-icon--noPointerEvents`),await k(t[15]).toHaveAttribute(`role`,`button`),await k(t[15]).toHaveAttribute(`aria-label`,`Non-pointer dynamic`)}},U={name:`Тест: Режим dynamic, ARIA-атрибуты, role, tabindex и комбинации с href`,render:()=>({components:{D1Icon:u},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">static ignores ARIA</div>
            <D1Icon icon="info" aria-label="Ignored label" role="img" :tabindex="0"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic default</div>
            <D1Icon icon="search" dynamic/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic + custom role & tabindex</div>
            <D1Icon icon="dark_mode" dynamic aria-label="Theme switch" role="switch" :tabindex="2"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic + tabindex="-1"</div>
            <D1Icon icon="close" dynamic aria-label="Programmatic focus only" :tabindex="-1"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic + string tabindex</div>
            <D1Icon icon="menu" dynamic aria-label="Menu" tabindex="0"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic + href</div>
            <D1Icon icon="open_in_new" dynamic href="https://example.com/docs" aria-label="External docs"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic + disabled</div>
            <D1Icon icon="delete" dynamic disabled aria-label="Delete item" :tabindex="3"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic + disabled + turn + overlay</div>
            <D1Icon icon="settings" dynamic disabled turn as-palette overlay aria-label="Disabled settings"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-icon`);await k(t.length).toBe(8),await k(t[0]).toHaveAttribute(`aria-hidden`,`true`),await k(t[0]).not.toHaveAttribute(`aria-label`),await k(t[0]).not.toHaveAttribute(`role`),await k(t[0]).not.toHaveAttribute(`tabindex`),await k(t[1]).toHaveClass(`d1-icon--dynamic`),await k(t[1]).toHaveAttribute(`role`,`button`),await k(t[1]).toHaveAttribute(`tabindex`,`0`),await k(t[1]).not.toHaveAttribute(`aria-hidden`),await k(t[1]).not.toHaveAttribute(`aria-disabled`),await k(t[2]).toHaveAttribute(`role`,`switch`),await k(t[2]).toHaveAttribute(`aria-label`,`Theme switch`),await k(t[2]).toHaveAttribute(`tabindex`,`2`),await k(t[3]).toHaveAttribute(`role`,`button`),await k(t[3]).toHaveAttribute(`aria-label`,`Programmatic focus only`),await k(t[3]).toHaveAttribute(`tabindex`,`-1`),await k(t[4]).toHaveAttribute(`tabindex`,`0`),await k(t[4]).toHaveAttribute(`aria-label`,`Menu`),await k(t[5].tagName).toBe(`A`),await k(t[5]).toHaveAttribute(`role`,`button`),await k(t[5]).toHaveAttribute(`href`,`https://example.com/docs`),await k(t[5]).toHaveAttribute(`aria-label`,`External docs`),await k(t[5]).toHaveAttribute(`tabindex`,`0`),await k(t[6]).toHaveClass(`d1-icon--dynamic`),await k(t[6]).toHaveClass(`d1-icon--disabled`),await k(t[6]).toHaveAttribute(`role`,`button`),await k(t[6]).toHaveAttribute(`aria-label`,`Delete item`),await k(t[6]).toHaveAttribute(`aria-disabled`,`true`),await k(t[6]).not.toHaveAttribute(`tabindex`),await k(t[7]).toHaveClass(`d1-icon--dynamic`),await k(t[7]).toHaveClass(`d1-icon--disabled`),await k(t[7]).toHaveClass(`d1-icon--turn`),await k(t[7]).toHaveClass(`d1-icon--asPalette`),await k(t[7]).toHaveClass(`d1-icon--overlay`),await k(t[7]).toHaveAttribute(`aria-disabled`,`true`)}},W={name:`Тест: События click, клавиатуры, load и публичные методы (isActive, getValue, getDetail)`,render:()=>({components:{D1Icon:u},setup(){let e=n(),t=n(!1),r=n(!1),i=n(0),p=n(0),g=n(``),_=n(``),c=n(``),m=n(!1),u=n(``),a=n(``),d=()=>{m.value=!!e.value?.isActive?.(),u.value=String(e.value?.getValue?.()??``);let t=e.value?.getDetail?.();a.value=String(t?.source??``)};return{image1:l,iconRef:e,isActiveState:t,isDisabledState:r,clickCount:i,clickLiteCount:p,lastClickValue:g,lastClickDetail:_,loadEventType:c,exposedActive:m,exposedValue:u,exposedDetailSource:a,syncExposed:d,onClick:(e,n)=>{i.value+=1,t.value=!t.value,g.value=String(n.value??``),_.value=String(n.detail?.source??``),d()},onClickLite:e=>{p.value+=1,g.value=String(e.value??``)},onLoad:e=>{c.value=String(e.type),d()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="syncExposed()">Read Expose</button>
            <button class="wiki-storybook-button" @click="isDisabledState = !isDisabledState">Toggle Disabled</button>
            <span class="event-stats">Clicks: {{ clickCount }} | Lite: {{ clickLiteCount }} | Value: {{ lastClickValue }} | Detail: {{ lastClickDetail }}</span>
            <span class="expose-stats">Active: {{ exposedActive }} | getValue: {{ exposedValue }} | getDetail: {{ exposedDetailSource }} | Load: {{ loadEventType }}</span>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <D1Icon
              ref="iconRef"
              :icon="image1"
              icon-active="favorite"
              :active="isActiveState"
              :disabled="isDisabledState"
              dynamic
              aria-label="Interactive bookmark icon"
              value="bookmark-action"
              :detail="{ source: 'toolbar' }"
              @click="onClick"
              @click-lite="onClickLite"
              @load="onLoad"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=A(e),r=e.querySelector(`.d1-icon`);await k(r).toBeInTheDocument(),await t(`Inspect initial exposed methods (isActive, getValue, getDetail)`,async()=>{let t=n.getByRole(`button`,{name:`Read Expose`});await j.click(t);let r=e.querySelector(`.expose-stats`);await k(r?.textContent).toContain(`Active: false`),await k(r?.textContent).toContain(`getValue: bookmark-action`),await k(r?.textContent).toContain(`getDetail: toolbar`)}),await t(`Trigger @click and @clickLite via mouse click and verify active state`,async()=>{r&&await j.click(r);let t=n.getByRole(`button`,{name:`Read Expose`});await j.click(t);let i=e.querySelector(`.event-stats`),p=e.querySelector(`.expose-stats`);await k(i?.textContent).toContain(`Clicks: 1`),await k(i?.textContent).toContain(`Lite: 1`),await k(i?.textContent).toContain(`Value: bookmark-action`),await k(i?.textContent).toContain(`Detail: toolbar`),await k(p?.textContent).toContain(`Active: true`)}),await t(`Trigger @click via Enter keyboard keydown in dynamic mode`,async()=>{r?.focus(),await j.keyboard(`{Enter}`);let t=n.getByRole(`button`,{name:`Read Expose`});await j.click(t);let i=e.querySelector(`.event-stats`),p=e.querySelector(`.expose-stats`);await k(i?.textContent).toContain(`Clicks: 2`),await k(p?.textContent).toContain(`Active: false`)}),await t(`Disable icon and verify clicks are blocked`,async()=>{let t=n.getByRole(`button`,{name:`Toggle Disabled`});await j.click(t),await k(r).toHaveAttribute(`aria-disabled`,`true`),r&&await j.click(r);let i=e.querySelector(`.event-stats`);await k(i?.textContent).toContain(`Clicks: 2`)})}},G=[`Icon`,`IconState`,`IconDynamic`,`IconDirection`,`IconPalette`,`IconSkeleton`,`IconTestNavigationTags`,`IconTestSourcesAndActive`,`IconTestStatesAndAnimations`,`IconTestAccessibilityAndDynamic`,`IconTestEventsAndExpose`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Icon },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center">
        <D1Icon v-bind="args"/>
      </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-icon')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveClass('d1-icon--animationType--type1')
    await expect(component).toHaveAttribute('aria-hidden', 'true')

    const mainIcon = component?.querySelector<HTMLElement>('.d1-icon__icon')
    const activeIcon = component?.querySelector<HTMLElement>('.d1-icon__iconActive')
    await expect(mainIcon).toBeInTheDocument()
    await expect(activeIcon).toBeInTheDocument()
    await expect(mainIcon?.textContent?.trim()).toBe('visibility')
    await expect(activeIcon?.textContent?.trim()).toBe('visibility_off')
    await expect(activeIcon?.className).toContain('--hide')
  }
  // :story-main [!] System label / Системная метка
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Состояние иконки',
  render: () => ({
    components: { D1Icon },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Default</div>
            <D1Icon icon="home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Active</div>
            <D1Icon icon="heart_minus" icon-active="favorite" :active="true"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Turn (180°)</div>
            <D1Icon icon="expand_more" turn/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Disabled</div>
            <D1Icon icon="home" disabled/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const icons = canvasElement.querySelectorAll<HTMLElement>('.d1-icon')
    await expect(icons.length).toBe(4)

    // 0. Default icon: decorative aria-hidden, main icon visible, no active icon
    await expect(icons[0]).toHaveAttribute('aria-hidden', 'true')
    const defaultMain = icons[0].querySelector<HTMLElement>('.d1-icon__icon')
    await expect(defaultMain).toBeInTheDocument()
    await expect(defaultMain?.textContent?.trim()).toBe('home')
    await expect(defaultMain?.className).not.toContain('--hide')
    await expect(icons[0].querySelector('.d1-icon__iconActive')).toBeNull()

    // 1. Active state: main icon hidden, active icon visible
    const activeMain = icons[1].querySelector<HTMLElement>('.d1-icon__icon')
    const activeSecondary = icons[1].querySelector<HTMLElement>('.d1-icon__iconActive')
    await expect(activeMain).toBeInTheDocument()
    await expect(activeSecondary).toBeInTheDocument()
    await expect(activeMain?.textContent?.trim()).toBe('heart_minus')
    await expect(activeMain?.className).toContain('--hide')
    await expect(activeSecondary?.textContent?.trim()).toBe('favorite')
    await expect(activeSecondary?.className).not.toContain('--hide')

    // 2. Turn (180° rotation) propagated to root and child Image
    await expect(icons[2]).toHaveClass('d1-icon--turn')
    const turnedMain = icons[2].querySelector<HTMLElement>('.d1-icon__icon')
    await expect(turnedMain?.className).toContain('--turn')

    // 3. Disabled state propagated to root and child Image
    await expect(icons[3]).toHaveClass('d1-icon--disabled')
    const disabledMain = icons[3].querySelector<HTMLElement>('.d1-icon__icon')
    await expect(disabledMain?.className).toContain('--disabled')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Интерактивный режим (dynamic)',
  render: () => ({
    components: { D1Icon },
    setup() {
      const isVisible = ref(false)
      const lastClickedValue = ref('None')

      const onToggle = (_event: MouseEvent, payload: EventClickValue) => {
        isVisible.value = !isVisible.value
        lastClickedValue.value = String(payload.value ?? '')
      }

      return {
        isVisible,
        lastClickedValue,
        onToggle
      }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic toggle</div>
            <D1Icon
              icon="visibility"
              icon-active="visibility_off"
              :active="isVisible"
              dynamic
              aria-label="Toggle visibility"
              value="visibility-toggle"
              @click="onToggle"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic + disabled</div>
            <D1Icon
              icon="lock"
              dynamic
              disabled
              aria-label="Locked action"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const icons = canvasElement.querySelectorAll<HTMLElement>('.d1-icon')
    await expect(icons.length).toBe(2)

    // 0. Interactive dynamic icon: role="button", aria-label, tabindex="0", no aria-hidden
    const interactiveIcon = icons[0]
    await expect(interactiveIcon).toHaveClass('d1-icon--dynamic')
    await expect(interactiveIcon).toHaveAttribute('role', 'button')
    await expect(interactiveIcon).toHaveAttribute('aria-label', 'Toggle visibility')
    await expect(interactiveIcon).toHaveAttribute('tabindex', '0')
    await expect(interactiveIcon).not.toHaveAttribute('aria-hidden')

    const mainIcon = interactiveIcon.querySelector<HTMLElement>('.d1-icon__icon')
    const activeIcon = interactiveIcon.querySelector<HTMLElement>('.d1-icon__iconActive')
    await expect(mainIcon?.className).not.toContain('--hide')
    await expect(activeIcon?.className).toContain('--hide')

    await step('Click dynamic icon to toggle active state', async () => {
      await userEvent.click(interactiveIcon)
      await expect(mainIcon?.className).toContain('--hide')
      await expect(activeIcon?.className).not.toContain('--hide')
    })

    await step('Click dynamic icon again to restore initial state', async () => {
      await userEvent.click(interactiveIcon)
      await expect(mainIcon?.className).not.toContain('--hide')
      await expect(activeIcon?.className).toContain('--hide')
    })

    // 1. Disabled dynamic icon: aria-disabled="true" and tabindex omitted
    const disabledIcon = icons[1]
    await expect(disabledIcon).toHaveClass('d1-icon--dynamic')
    await expect(disabledIcon).toHaveClass('d1-icon--disabled')
    await expect(disabledIcon).toHaveAttribute('role', 'button')
    await expect(disabledIcon).toHaveAttribute('aria-label', 'Locked action')
    await expect(disabledIcon).toHaveAttribute('aria-disabled', 'true')
    await expect(disabledIcon).not.toHaveAttribute('tabindex')
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Направление компонента',
  render: () => ({
    components: { D1Icon },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">LTR</div>
            <D1Icon dir icon="arrow_forward"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center wiki-storybook-item--rtl">
            <div class="wiki-storybook-item__label">RTL</div>
            <D1Icon dir icon="arrow_forward"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const icons = canvasElement.querySelectorAll<HTMLElement>('.d1-icon')
    await expect(icons.length).toBe(2)

    await expect(icons[0]).toHaveClass('d1-icon--dir')
    await expect(icons[1]).toHaveClass('d1-icon--dir')
    await expect(icons[0].querySelector('.d1-icon__icon')?.textContent?.trim()).toBe('arrow_forward')
    await expect(icons[1].querySelector('.d1-icon__icon')?.textContent?.trim()).toBe('arrow_forward')
    await expect(icons[1].closest('.wiki-storybook-item--rtl')).toBeInTheDocument()
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Палитра',
  render: () => ({
    components: { D1Icon },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Basic</div>
            <D1Icon icon="home"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Palette</div>
            <D1Icon icon="home" as-palette/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Overlay</div>
            <D1Icon icon="home" as-palette overlay/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const icons = canvasElement.querySelectorAll<HTMLElement>('.d1-icon')
    await expect(icons.length).toBe(3)

    await expect(icons[0]).not.toHaveClass('d1-icon--asPalette')
    await expect(icons[0]).not.toHaveClass('d1-icon--overlay')

    await expect(icons[1]).toHaveClass('d1-icon--asPalette')
    await expect(icons[1]).not.toHaveClass('d1-icon--overlay')

    await expect(icons[2]).toHaveClass('d1-icon--asPalette')
    await expect(icons[2]).toHaveClass('d1-icon--overlay')
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1Icon, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <D1Icon is-skeleton icon="home"/>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-icon')
    await expect(component).toBeInTheDocument()
    await expect(component?.className).toContain('skeleton__backgroundVariant')
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Корневой тег ссылки для href и целей роутера',
  render: () => ({
    components: { D1Icon },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1Icon icon="home"/>
          <D1Icon icon="open_in_new" dynamic href="https://example.com" aria-label="External link"/>
          <D1Icon icon="home" dynamic to="/" aria-label="Router link"/>
          <D1Icon icon="settings" :to="{ path: '/settings' }"/>
          <D1Icon
            icon="settings"
            dynamic
            role="link"
            :to="{ path: '/settings', query: { tab: 'notifications' } }"
            href="/settings?tab=notifications"
            aria-label="Notification settings"
          />
          <D1Icon icon="open_in_new" href="https://example.com"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      const icons = canvasElement.querySelectorAll<HTMLElement>('.d1-icon')
      await expect(icons.length).toBe(6)
      await expect(icons[0].tagName).toBe('SPAN')
      await expect(icons[1].tagName).toBe('A')
      await expect(icons[1]).toHaveAttribute('href', 'https://example.com')
      await expect(icons[2].tagName).toBe('A')
      await expect(icons[3].tagName).toBe('A')
      await expect(icons[4].tagName).toBe('A')
      await expect(icons[4]).toHaveAttribute('role', 'link')
      await expect(icons[4]).toHaveAttribute('href', '/settings?tab=notifications')
      await expect(icons[5].tagName).toBe('A')
    })
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Источники icon и iconActive (иконки, флаги, цвета, объекты ImageProps, файлы, слот default)',
  render: () => ({
    components: { D1Icon },
    setup() {
      const svgMarkup = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#00897B"/><circle cx="32" cy="32" r="16" fill="#FFFFFF"/></svg>'
      const svgBytes = new Uint8Array([...svgMarkup].map(character => character.charCodeAt(0)))
      const svgFile = new File([svgMarkup], 'icon-badge.svg', { type: 'image/svg+xml' })

      return {
        image1,
        image2,
        svgBytes,
        svgFile
      }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">outlined -> filled (inactive)</div>
            <D1Icon icon="outlined-home" icon-active="filled-home" :active="false"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">round -> sharp (active)</div>
            <D1Icon icon="round-star" icon-active="sharp-star" active/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">active without iconActive</div>
            <D1Icon icon="material-bookmark" active/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">flag-us -> flag-vn (active)</div>
            <D1Icon icon="flag-us" icon-active="flag-vn" active/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">f-us -> f-vn (active)</div>
            <D1Icon icon="f-us" icon-active="f-vn" active/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">color swatch</div>
            <D1Icon icon="#4CAF50" icon-active="#FF9800" active/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">ImageProps objects (inactive)</div>
            <D1Icon
              :icon="{ value: image1, size: 'contain', tagImg: true, alt: 'Primary icon image' }"
              :icon-active="{ value: image2, size: 'cover', tagImg: true, alt: 'Active icon image' }"
              :active="false"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">ImageProps objects (active)</div>
            <D1Icon
              :icon="{ value: image1, size: 'contain', tagImg: true, alt: 'Primary icon image' }"
              :icon-active="{ value: image2, size: 'cover', tagImg: true, alt: 'Active icon image' }"
              active
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Uint8Array & File (active)</div>
            <D1Icon
              :icon="{ value: svgBytes, size: 'contain', tagImg: true, alt: 'Binary icon' }"
              :icon-active="{ value: svgFile, size: 'contain', tagImg: true, alt: 'File icon' }"
              active
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">default slot + icon</div>
            <D1Icon icon="notifications">
              <span class="custom-slot-badge">3</span>
            </D1Icon>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      const icons = canvasElement.querySelectorAll<HTMLElement>('.d1-icon')
      await expect(icons.length).toBe(10)

      // 0. Outlined -> Filled (active=false): main visible, active hidden
      const main0 = icons[0].querySelector<HTMLElement>('.d1-icon__icon')
      const active0 = icons[0].querySelector<HTMLElement>('.d1-icon__iconActive')
      await expect(main0).toHaveClass('material-symbols-outlined')
      await expect(main0?.className).not.toContain('--hide')
      await expect(active0).toHaveClass('material-icons')
      await expect(active0?.className).toContain('--hide')

      // 1. Round -> Sharp (active=true): main hidden, active visible
      const main1 = icons[1].querySelector<HTMLElement>('.d1-icon__icon')
      const active1 = icons[1].querySelector<HTMLElement>('.d1-icon__iconActive')
      await expect(main1).toHaveClass('material-symbols-rounded')
      await expect(main1?.className).toContain('--hide')
      await expect(active1).toHaveClass('material-symbols-sharp')
      await expect(active1?.className).not.toContain('--hide')

      // 2. active=true WITHOUT iconActive: isActive() is false, so main icon remains visible!
      const main2 = icons[2].querySelector<HTMLElement>('.d1-icon__icon')
      await expect(main2).toHaveClass('material-icons')
      await expect(main2?.className).not.toContain('--hide')
      await expect(icons[2].querySelector('.d1-icon__iconActive')).toBeNull()

      // 3. Flag icons (active=true)
      const main3 = icons[3].querySelector<HTMLElement>('.d1-icon__icon')
      const active3 = icons[3].querySelector<HTMLElement>('.d1-icon__iconActive')
      await expect(main3?.className).toContain('--type--flag')
      await expect(main3?.className).toContain('--hide')
      await expect(active3?.className).toContain('--type--flag')
      await expect(active3?.className).not.toContain('--hide')

      // 4. Compressed flags f-us -> f-vn (active=true)
      const main4 = icons[4].querySelector<HTMLElement>('.d1-icon__icon')
      const active4 = icons[4].querySelector<HTMLElement>('.d1-icon__iconActive')
      await expect(main4?.querySelector('.ui-sys-flags--US')).toBeInTheDocument()
      await expect(main4?.className).toContain('--hide')
      await expect(active4?.querySelector('.ui-sys-flags--VN')).toBeInTheDocument()
      await expect(active4?.className).not.toContain('--hide')

      // 5. Color swatches (active=true)
      const main5 = icons[5].querySelector<HTMLElement>('.d1-icon__icon')
      const active5 = icons[5].querySelector<HTMLElement>('.d1-icon__iconActive')
      await expect(main5?.className).toContain('--type--color')
      await expect(main5?.className).toContain('--hide')
      await expect(active5?.className).toContain('--type--color')
      await expect(active5?.className).not.toContain('--hide')

      // 6. ImageProps objects (active=false)
      const main6 = icons[6].querySelector<HTMLElement>('.d1-icon__icon')
      const active6 = icons[6].querySelector<HTMLElement>('.d1-icon__iconActive')
      await expect(main6?.querySelector('img')?.getAttribute('alt')).toBe('Primary icon image')
      await expect(main6?.className).not.toContain('--hide')
      await expect(active6?.querySelector('img')?.getAttribute('alt')).toBe('Active icon image')
      await expect(active6?.className).toContain('--hide')

      // 7. ImageProps objects (active=true)
      const main7 = icons[7].querySelector<HTMLElement>('.d1-icon__icon')
      const active7 = icons[7].querySelector<HTMLElement>('.d1-icon__iconActive')
      await expect(main7?.className).toContain('--hide')
      await expect(active7?.className).not.toContain('--hide')

      // 8. Uint8Array and File objects (active=true)
      const main8 = icons[8].querySelector<HTMLElement>('.d1-icon__icon')
      const active8 = icons[8].querySelector<HTMLElement>('.d1-icon__iconActive')
      await expect(main8?.className).toContain('--type--array')
      await expect(main8?.className).toContain('--hide')
      await expect(active8?.className).toContain('--type--file')
      await expect(active8?.className).not.toContain('--hide')

      // 9. Default slot alongside icon
      const slotBadge = icons[9].querySelector('.custom-slot-badge')
      await expect(slotBadge?.textContent).toBe('3')
      await expect(icons[9].querySelector('.d1-icon__icon')?.textContent?.trim()).toBe('notifications')
    })
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Визуальные состояния, модификаторы позиционирования и анимации (turn, disabled, hide, noPointerEvents, start, end, high, animationType, animationShow)',
  render: () => ({
    components: { D1Icon },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Default (type1)</div>
            <D1Icon icon="expand_more"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">turn</div>
            <D1Icon icon="expand_more" icon-active="expand_less" turn/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1Icon icon="expand_more" icon-active="expand_less" disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">hide</div>
            <D1Icon icon="expand_more" hide/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">turn + disabled</div>
            <D1Icon icon="expand_more" turn disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">turn + hide</div>
            <D1Icon icon="expand_more" turn hide/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">disabled + hide</div>
            <D1Icon icon="expand_more" disabled hide/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">turn + disabled + hide</div>
            <D1Icon icon="expand_more" turn disabled hide/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">asPalette + overlay + dir + turn</div>
            <D1Icon icon="arrow_forward" as-palette overlay dir turn/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">start + high</div>
            <D1Icon icon="chevron_left" start high/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">end + high</div>
            <D1Icon icon="chevron_right" end high/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">animationType="type2" + animationShow</div>
            <D1Icon icon="check" animation-type="type2" animation-show/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">type2 + hide + animationShow</div>
            <D1Icon icon="check" animation-type="type2" hide animation-show/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">custom --width var</div>
            <D1Icon icon="star" style="--d1-icon-width: 36px;"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">noPointerEvents</div>
            <D1Icon icon="touch_app" no-pointer-events/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic + noPointerEvents</div>
            <D1Icon icon="do_not_touch" dynamic no-pointer-events aria-label="Non-pointer dynamic"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const icons = canvasElement.querySelectorAll<HTMLElement>('.d1-icon')
    await expect(icons.length).toBe(16)

    // 0. Default state: animationType--type1, no modifier flags
    await expect(icons[0]).toHaveClass('d1-icon--animationType--type1')
    await expect(icons[0]).not.toHaveClass('d1-icon--turn')
    await expect(icons[0]).not.toHaveClass('d1-icon--disabled')
    await expect(icons[0]).not.toHaveClass('d1-icon--hide')

    // 1. turn propagated to root, main icon, and active icon
    await expect(icons[1]).toHaveClass('d1-icon--turn')
    await expect(icons[1].querySelector('.d1-icon__icon')?.className).toContain('--turn')
    await expect(icons[1].querySelector('.d1-icon__iconActive')?.className).toContain('--turn')

    // 2. disabled propagated to root, main icon, and active icon
    await expect(icons[2]).toHaveClass('d1-icon--disabled')
    await expect(icons[2].querySelector('.d1-icon__icon')?.className).toContain('--disabled')
    await expect(icons[2].querySelector('.d1-icon__iconActive')?.className).toContain('--disabled')

    // 3. hide modifier
    await expect(icons[3]).toHaveClass('d1-icon--hide')

    // 4. turn + disabled
    await expect(icons[4]).toHaveClass('d1-icon--turn')
    await expect(icons[4]).toHaveClass('d1-icon--disabled')

    // 5. turn + hide
    await expect(icons[5]).toHaveClass('d1-icon--turn')
    await expect(icons[5]).toHaveClass('d1-icon--hide')

    // 6. disabled + hide
    await expect(icons[6]).toHaveClass('d1-icon--disabled')
    await expect(icons[6]).toHaveClass('d1-icon--hide')

    // 7. turn + disabled + hide
    await expect(icons[7]).toHaveClass('d1-icon--turn')
    await expect(icons[7]).toHaveClass('d1-icon--disabled')
    await expect(icons[7]).toHaveClass('d1-icon--hide')

    // 8. asPalette + overlay + dir + turn
    await expect(icons[8]).toHaveClass('d1-icon--asPalette')
    await expect(icons[8]).toHaveClass('d1-icon--overlay')
    await expect(icons[8]).toHaveClass('d1-icon--dir')
    await expect(icons[8]).toHaveClass('d1-icon--turn')

    // 9. start + high
    await expect(icons[9]).toHaveClass('d1-icon--start')
    await expect(icons[9]).toHaveClass('d1-icon--high')
    await expect(icons[9]).not.toHaveClass('d1-icon--end')

    // 10. end + high
    await expect(icons[10]).toHaveClass('d1-icon--end')
    await expect(icons[10]).toHaveClass('d1-icon--high')
    await expect(icons[10]).not.toHaveClass('d1-icon--start')

    // 11. animationType="type2" + animationShow
    await expect(icons[11]).toHaveClass('d1-icon--animationType--type2')
    await expect(icons[11]).toHaveClass('d1-icon--animationShow')

    // 12. animationType="type2" + hide + animationShow
    await expect(icons[12]).toHaveClass('d1-icon--animationType--type2')
    await expect(icons[12]).toHaveClass('d1-icon--hide')
    await expect(icons[12]).toHaveClass('d1-icon--animationShow')

    // 13. Custom CSS variable --d1-icon-width
    await expect(icons[13].style.getPropertyValue('--d1-icon-width')).toBe('36px')

    // 14. Static noPointerEvents modifier
    await expect(icons[0]).not.toHaveClass('d1-icon--noPointerEvents')
    await expect(icons[14]).toHaveClass('d1-icon--noPointerEvents')
    await expect(icons[14]).toHaveAttribute('aria-hidden', 'true')

    // 15. Dynamic + noPointerEvents modifier
    await expect(icons[15]).toHaveClass('d1-icon--dynamic')
    await expect(icons[15]).toHaveClass('d1-icon--noPointerEvents')
    await expect(icons[15]).toHaveAttribute('role', 'button')
    await expect(icons[15]).toHaveAttribute('aria-label', 'Non-pointer dynamic')
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Режим dynamic, ARIA-атрибуты, role, tabindex и комбинации с href',
  render: () => ({
    components: { D1Icon },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">static ignores ARIA</div>
            <D1Icon icon="info" aria-label="Ignored label" role="img" :tabindex="0"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic default</div>
            <D1Icon icon="search" dynamic/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic + custom role & tabindex</div>
            <D1Icon icon="dark_mode" dynamic aria-label="Theme switch" role="switch" :tabindex="2"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic + tabindex="-1"</div>
            <D1Icon icon="close" dynamic aria-label="Programmatic focus only" :tabindex="-1"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic + string tabindex</div>
            <D1Icon icon="menu" dynamic aria-label="Menu" tabindex="0"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic + href</div>
            <D1Icon icon="open_in_new" dynamic href="https://example.com/docs" aria-label="External docs"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic + disabled</div>
            <D1Icon icon="delete" dynamic disabled aria-label="Delete item" :tabindex="3"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">dynamic + disabled + turn + overlay</div>
            <D1Icon icon="settings" dynamic disabled turn as-palette overlay aria-label="Disabled settings"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const icons = canvasElement.querySelectorAll<HTMLElement>('.d1-icon')
    await expect(icons.length).toBe(8)

    // 0. Static mode: always aria-hidden="true", ignores ariaLabel, role, and tabindex
    await expect(icons[0]).toHaveAttribute('aria-hidden', 'true')
    await expect(icons[0]).not.toHaveAttribute('aria-label')
    await expect(icons[0]).not.toHaveAttribute('role')
    await expect(icons[0]).not.toHaveAttribute('tabindex')

    // 1. Dynamic default: role="button", tabindex="0", no aria-hidden
    await expect(icons[1]).toHaveClass('d1-icon--dynamic')
    await expect(icons[1]).toHaveAttribute('role', 'button')
    await expect(icons[1]).toHaveAttribute('tabindex', '0')
    await expect(icons[1]).not.toHaveAttribute('aria-hidden')
    await expect(icons[1]).not.toHaveAttribute('aria-disabled')

    // 2. Dynamic + custom role="switch", aria-label, tabindex="2"
    await expect(icons[2]).toHaveAttribute('role', 'switch')
    await expect(icons[2]).toHaveAttribute('aria-label', 'Theme switch')
    await expect(icons[2]).toHaveAttribute('tabindex', '2')

    // 3. Dynamic + negative tabindex (-1 preserved without falsy trap)
    await expect(icons[3]).toHaveAttribute('role', 'button')
    await expect(icons[3]).toHaveAttribute('aria-label', 'Programmatic focus only')
    await expect(icons[3]).toHaveAttribute('tabindex', '-1')

    // 4. Dynamic + string tabindex="0"
    await expect(icons[4]).toHaveAttribute('tabindex', '0')
    await expect(icons[4]).toHaveAttribute('aria-label', 'Menu')

    // 5. Dynamic + href
    await expect(icons[5].tagName).toBe('A')
    await expect(icons[5]).toHaveAttribute('role', 'button')
    await expect(icons[5]).toHaveAttribute('href', 'https://example.com/docs')
    await expect(icons[5]).toHaveAttribute('aria-label', 'External docs')
    await expect(icons[5]).toHaveAttribute('tabindex', '0')

    // 6. Dynamic + disabled: sets aria-disabled="true" and omits tabindex
    await expect(icons[6]).toHaveClass('d1-icon--dynamic')
    await expect(icons[6]).toHaveClass('d1-icon--disabled')
    await expect(icons[6]).toHaveAttribute('role', 'button')
    await expect(icons[6]).toHaveAttribute('aria-label', 'Delete item')
    await expect(icons[6]).toHaveAttribute('aria-disabled', 'true')
    await expect(icons[6]).not.toHaveAttribute('tabindex')

    // 7. Dynamic + disabled + turn + asPalette + overlay
    await expect(icons[7]).toHaveClass('d1-icon--dynamic')
    await expect(icons[7]).toHaveClass('d1-icon--disabled')
    await expect(icons[7]).toHaveClass('d1-icon--turn')
    await expect(icons[7]).toHaveClass('d1-icon--asPalette')
    await expect(icons[7]).toHaveClass('d1-icon--overlay')
    await expect(icons[7]).toHaveAttribute('aria-disabled', 'true')
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Тест: События click, клавиатуры, load и публичные методы (isActive, getValue, getDetail)',
  render: () => ({
    components: { D1Icon },
    setup() {
      const iconRef = ref()
      const isActiveState = ref(false)
      const isDisabledState = ref(false)
      const clickCount = ref(0)
      const clickLiteCount = ref(0)
      const lastClickValue = ref('')
      const lastClickDetail = ref('')
      const loadEventType = ref('')
      const exposedActive = ref(false)
      const exposedValue = ref('')
      const exposedDetailSource = ref('')

      const syncExposed = () => {
        exposedActive.value = Boolean(iconRef.value?.isActive?.())
        exposedValue.value = String(iconRef.value?.getValue?.() ?? '')
        const detailRecord = iconRef.value?.getDetail?.() as Record<string, unknown> | undefined
        exposedDetailSource.value = String(detailRecord?.source ?? '')
      }

      const onClick = (_event: MouseEvent, payload: EventClickValue) => {
        clickCount.value += 1
        isActiveState.value = !isActiveState.value
        lastClickValue.value = String(payload.value ?? '')
        lastClickDetail.value = String((payload.detail as Record<string, unknown> | undefined)?.source ?? '')
        syncExposed()
      }

      const onClickLite = (payload: EventClickValue) => {
        clickLiteCount.value += 1
        lastClickValue.value = String(payload.value ?? '')
      }

      const onLoad = (event: ImageEventData) => {
        loadEventType.value = String(event.type)
        syncExposed()
      }

      return {
        image1,
        iconRef,
        isActiveState,
        isDisabledState,
        clickCount,
        clickLiteCount,
        lastClickValue,
        lastClickDetail,
        loadEventType,
        exposedActive,
        exposedValue,
        exposedDetailSource,
        syncExposed,
        onClick,
        onClickLite,
        onLoad
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="syncExposed()">Read Expose</button>
            <button class="wiki-storybook-button" @click="isDisabledState = !isDisabledState">Toggle Disabled</button>
            <span class="event-stats">Clicks: {{ clickCount }} | Lite: {{ clickLiteCount }} | Value: {{ lastClickValue }} | Detail: {{ lastClickDetail }}</span>
            <span class="expose-stats">Active: {{ exposedActive }} | getValue: {{ exposedValue }} | getDetail: {{ exposedDetailSource }} | Load: {{ loadEventType }}</span>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <D1Icon
              ref="iconRef"
              :icon="image1"
              icon-active="favorite"
              :active="isActiveState"
              :disabled="isDisabledState"
              dynamic
              aria-label="Interactive bookmark icon"
              value="bookmark-action"
              :detail="{ source: 'toolbar' }"
              @click="onClick"
              @click-lite="onClickLite"
              @load="onLoad"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const component = canvasElement.querySelector<HTMLElement>('.d1-icon')
    await expect(component).toBeInTheDocument()

    await step('Inspect initial exposed methods (isActive, getValue, getDetail)', async () => {
      const readButton = canvas.getByRole('button', { name: 'Read Expose' })
      await userEvent.click(readButton)
      const exposeStats = canvasElement.querySelector('.expose-stats')
      await expect(exposeStats?.textContent).toContain('Active: false')
      await expect(exposeStats?.textContent).toContain('getValue: bookmark-action')
      await expect(exposeStats?.textContent).toContain('getDetail: toolbar')
    })

    await step('Trigger @click and @clickLite via mouse click and verify active state', async () => {
      if (component) {
        await userEvent.click(component)
      }
      const readButton = canvas.getByRole('button', { name: 'Read Expose' })
      await userEvent.click(readButton)

      const eventStats = canvasElement.querySelector('.event-stats')
      const exposeStats = canvasElement.querySelector('.expose-stats')
      await expect(eventStats?.textContent).toContain('Clicks: 1')
      await expect(eventStats?.textContent).toContain('Lite: 1')
      await expect(eventStats?.textContent).toContain('Value: bookmark-action')
      await expect(eventStats?.textContent).toContain('Detail: toolbar')
      await expect(exposeStats?.textContent).toContain('Active: true')
    })

    await step('Trigger @click via Enter keyboard keydown in dynamic mode', async () => {
      component?.focus()
      await userEvent.keyboard('{Enter}')
      const readButton = canvas.getByRole('button', { name: 'Read Expose' })
      await userEvent.click(readButton)

      const eventStats = canvasElement.querySelector('.event-stats')
      const exposeStats = canvasElement.querySelector('.expose-stats')
      await expect(eventStats?.textContent).toContain('Clicks: 2')
      await expect(exposeStats?.textContent).toContain('Active: false')
    })

    await step('Disable icon and verify clicks are blocked', async () => {
      const disableButton = canvas.getByRole('button', { name: 'Toggle Disabled' })
      await userEvent.click(disableButton)
      await expect(component).toHaveAttribute('aria-disabled', 'true')

      if (component) {
        await userEvent.click(component)
      }
      const eventStats = canvasElement.querySelector('.event-stats')
      await expect(eventStats?.textContent).toContain('Clicks: 2')
    })
  }
}`,...W.parameters?.docs?.source}}}})))()}export{R as a,K as c,I as i,E as l,P as n,z as o,L as r,F as s,O as t,D as u};