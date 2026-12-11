import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{n as r,oa as i,sa as a,t as o}from"./iframe-Be0r8N0f.js";import{Pt as s,Rt as c}from"./suggested-BHE8RDF5.js";import{r as l,t as u}from"./AutoVariants-CdN6_Ohk.js";var d,f=e((()=>{a(),o(),a(),d=r(i)})),p,m,h,g,_,v,y,b,x,S,C;e((()=>{n(),f(),c(),l(),t(),{expect:p,within:m,waitFor:h}=__STORYBOOK_MODULE_TEST__,g={title:`App Components/Layout/Scroll`,component:d,argTypes:{showDuration:{control:{type:`number`,step:100},description:"Thumb fade duration (ms). `0` keeps the thumbs always visible."},disabled:{control:`boolean`,description:`No scrolling at all (content clipped).`},suppressX:{control:`boolean`,description:`Disable horizontal scrolling.`},suppressY:{control:`boolean`,description:`Disable vertical scrolling.`},thin:{control:`boolean`,description:`4 px thumb (tiles, tight spaces).`},default:{control:!1,description:`Scrollable content.`,table:{category:`Slots`}}},args:{showDuration:0,disabled:!1,suppressX:!1,suppressY:!1,thin:!1},render:e=>({components:{FlotoScrollView:d},setup:()=>({args:e,rows:s}),template:`
      <div class="sb-frame" style="width:420px; height:280px; padding:0; display:flex; flex-direction:column">
        <FlotoScrollView v-bind="args" class="flex-1 min-h-0" data-testid="scroller">
          <ul class="p-3">
            <li v-for="t in rows" :key="t.id" class="py-2 border-b border-[var(--border-color)] text-sm">
              <span class="text-neutral-light mr-2">{{ t.name }}</span>{{ t.subject }}
            </li>
          </ul>
        </FlotoScrollView>
      </div>`}),parameters:{docs:{description:{component:"The product's scroll container (`_base-scroll.vue`, registered as\n**`FlotoScrollView`**): perfect-scrollbar with overlay thumbs that fade in on\nscroll, nested-scroll wheel hand-off, RTL-correct horizontal scrolling and\nauto re-measure when content resizes. Give it a bounded height (flex child or\nexplicit height). Exposes `scrollToTop()`, `update()`, `getScrollElement()`.\n\nUse it for every scrollable panel/page region instead of `overflow: auto`."}}}},_={play:async({canvasElement:e})=>{let t=e.querySelector(`.ps`);await h(()=>p(t.classList.contains(`ps--active-y`)).toBe(!0)),t.scrollTop=400,await h(()=>p(t.scrollTop).toBeGreaterThan(0))}},v={args:{showDuration:500}},y={args:{thin:!0}},b={args:{disabled:!0}},x={render:e=>({components:{FlotoScrollView:d},setup:()=>({args:e,rows:s.slice(0,6)}),template:`
      <div class="sb-frame" style="width:420px; height:220px; padding:0; display:flex; flex-direction:column">
        <FlotoScrollView v-bind="args" class="flex-1 min-h-0">
          <table class="text-sm" style="width:900px">
            <tr v-for="t in rows" :key="t.id" class="border-b border-[var(--border-color)]">
              <td class="p-2 whitespace-nowrap">{{ t.name }}</td><td class="p-2 whitespace-nowrap">{{ t.subject }}</td>
              <td class="p-2 whitespace-nowrap">{{ t.status }}</td><td class="p-2 whitespace-nowrap">{{ t.priority }}</td>
              <td class="p-2 whitespace-nowrap">{{ t.technician }}</td>
            </tr>
          </table>
        </FlotoScrollView>
      </div>`})},S=u(g,`FlotoScrollView`),C=[`Playground`,`FadingThumbs`,`Thin`,`Disabled`,`Horizontal`,`AllVariants`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector('.ps')
    await waitFor(() => expect(el.classList.contains('ps--active-y')).toBe(true))
    el.scrollTop = 400
    await waitFor(() => expect(el.scrollTop).toBeGreaterThan(0))
  },
}`,..._.parameters?.docs?.source},description:{story:"Thumbs always visible (`showDuration: 0`).",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ args: { showDuration: 500 } }`,...v.parameters?.docs?.source},description:{story:`Default: thumbs hidden until scrolling (fade 500 ms).`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ args: { thin: true } }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ args: { disabled: true } }`,...b.parameters?.docs?.source},description:{story:"`disabled`: content is clipped, no rails.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FlotoScrollView },
    setup: () => ({ args, rows: TICKETS.slice(0, 6) }),
    template: \`
      <div class="sb-frame" style="width:420px; height:220px; padding:0; display:flex; flex-direction:column">
        <FlotoScrollView v-bind="args" class="flex-1 min-h-0">
          <table class="text-sm" style="width:900px">
            <tr v-for="t in rows" :key="t.id" class="border-b border-[var(--border-color)]">
              <td class="p-2 whitespace-nowrap">{{ t.name }}</td><td class="p-2 whitespace-nowrap">{{ t.subject }}</td>
              <td class="p-2 whitespace-nowrap">{{ t.status }}</td><td class="p-2 whitespace-nowrap">{{ t.priority }}</td>
              <td class="p-2 whitespace-nowrap">{{ t.technician }}</td>
            </tr>
          </table>
        </FlotoScrollView>
      </div>\`,
  }),
}`,...x.parameters?.docs?.source},description:{story:`Wide content scrolls horizontally (try RTL in the toolbar).`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoScrollView')`,...S.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...S.parameters?.docs?.description}}}}))();export{S as AllVariants,b as Disabled,v as FadingThumbs,x as Horizontal,_ as Playground,y as Thin,C as __namedExportsOrder,g as default};