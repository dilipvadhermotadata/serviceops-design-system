import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{l as r,u as i}from"./_base-dropdown_picker-CFeZ9-MX.js";import{n as a,t as o}from"./iframe-CHAur05s.js";import{Pt as s,Rt as c}from"./suggested-CyESN3qt.js";import{r as l,t as u}from"./AutoVariants-CTXVp0-O.js";var d,f=e((()=>{i(),o(),i(),d=a(r)})),p,m,h,g,_,v,y;e((()=>{n(),f(),c(),l(),t(),{expect:p,waitFor:m}=__STORYBOOK_MODULE_TEST__,h={title:`App Components/Layout/Scroll View`,component:d,argTypes:{showDuration:{control:`number`,description:`Declared for API parity; not used by this component.`},default:{control:!1,description:`Scrollable content.`,table:{category:`Slots`}}},args:{showDuration:500},render:e=>({components:{BaseScrollView:d},setup:()=>({args:e,rows:s}),template:`
      <div class="sb-frame" style="width:420px; height:280px; padding:0">
        <BaseScrollView v-bind="args" style="height:278px" ref="sv">
          <ul class="p-3">
            <li v-for="t in rows" :key="t.id" class="py-2 border-b border-[var(--border-color)] text-sm">
              <span class="text-neutral-light mr-2">{{ t.name }}</span>{{ t.subject }}
            </li>
          </ul>
        </BaseScrollView>
      </div>`}),parameters:{docs:{description:{component:"Legacy vertical-only perfect-scrollbar container (`_base-scroll-view.vue`,\nregistered as **`BaseScrollView`**) with the Vue 2 `vuescroll` feel:\nhorizontal scrolling suppressed, wheel events never propagate to the page.\nExposes `scrollToTop()` and `getScrollElement()`.\n\nNew code should use `FlotoScrollView` (Product/Layout/Scroll), which adds\nfading thumbs, nested-scroll hand-off and RTL support."}}}},g={play:async({canvasElement:e})=>{let t=e.querySelector(`.ps`);await m(()=>p(t.scrollHeight).toBeGreaterThan(t.clientHeight)),t.scrollTop=300,await m(()=>p(t.scrollTop).toBeGreaterThan(0))}},_={render:()=>({components:{BaseScrollView:d},setup:()=>({rows:s.slice(0,8)}),template:`
      <div class="sb-frame" style="width:420px; height:200px; padding:0">
        <BaseScrollView style="height:198px">
          <div v-for="t in rows" :key="t.id" class="p-2 whitespace-nowrap text-sm" style="width:900px">
            {{ t.name }} · {{ t.subject }} · {{ t.status }} · {{ t.priority }} · {{ t.technician }}
          </div>
        </BaseScrollView>
      </div>`})},v=u(h,`BaseScrollView`),y=[`Playground`,`NoHorizontalScroll`,`AllVariants`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector('.ps')
    await waitFor(() => expect(el.scrollHeight).toBeGreaterThan(el.clientHeight))
    el.scrollTop = 300
    await waitFor(() => expect(el.scrollTop).toBeGreaterThan(0))
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { BaseScrollView },
    setup: () => ({ rows: TICKETS.slice(0, 8) }),
    template: \`
      <div class="sb-frame" style="width:420px; height:200px; padding:0">
        <BaseScrollView style="height:198px">
          <div v-for="t in rows" :key="t.id" class="p-2 whitespace-nowrap text-sm" style="width:900px">
            {{ t.name }} · {{ t.subject }} · {{ t.status }} · {{ t.priority }} · {{ t.technician }}
          </div>
        </BaseScrollView>
      </div>\`,
  }),
}`,..._.parameters?.docs?.source},description:{story:`Wide content is clipped: horizontal scrolling is suppressed.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`autoVariants(meta, 'BaseScrollView')`,...v.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...v.parameters?.docs?.description}}}}))();export{v as AllVariants,_ as NoHorizontalScroll,g as Playground,y as __namedExportsOrder,h as default};