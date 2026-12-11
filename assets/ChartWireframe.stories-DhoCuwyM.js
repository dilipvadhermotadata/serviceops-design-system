import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{mr as r,n as i,pr as a,t as o}from"./iframe-Be0r8N0f.js";import{r as s,t as c}from"./AutoVariants-CdN6_Ohk.js";var l,u=e((()=>{r(),o(),r(),l=i(a)})),d,f,p,m,h,g,_,v,y,b;e((()=>{n(),u(),s(),t(),{expect:d}=__STORYBOOK_MODULE_TEST__,f={title:`App Components/Display/Chart Wireframe`,component:l,argTypes:{kind:{control:`inline-radio`,options:[`line`,`donut`,`hbar`,`stack`],description:`Chart shape — required.`}},args:{kind:`line`},render:e=>({setup:()=>({args:e}),template:`<div class="flex" style="width:320px;height:180px;border:1px solid var(--border-color);border-radius:8px">
      <FlotoChartWireframe v-bind="args" />
    </div>`}),parameters:{docs:{description:{component:"`FlotoChartWireframe` is a static, decorative chart illustration (tints of\none colour, `aria-hidden`) used as a widget preview — e.g. the dashboard\nlayout drawer's tile thumbnails. It stretches to fill its box. For a real\nchart with data use `FlotoChart` / Highcharts."}}}},p={play:async({canvasElement:e})=>{await d(e.querySelector(`.lpc svg .lpc-series`)).toBeTruthy()}},m={args:{kind:`line`}},h={args:{kind:`donut`},play:async({canvasElement:e})=>{await d(e.querySelector(`.lpc-donut`)).toBeTruthy()}},g={args:{kind:`hbar`},play:async({canvasElement:e})=>{await d(e.querySelectorAll(`rect.lpc-s2`).length).toBeGreaterThan(0)}},_={args:{kind:`stack`}},v={render:()=>({setup:()=>({tiles:[{kind:`line`,title:`Open Requests`},{kind:`donut`,title:`By Priority`},{kind:`hbar`,title:`By Status`},{kind:`stack`,title:`Status by Priority`}]}),template:`<div style="display:grid;grid-template-columns:repeat(2,260px);gap:12px">
      <div v-for="t in tiles" :key="t.kind" class="flex flex-col" style="height:170px;border:1px solid var(--border-color);border-radius:8px">
        <div class="px-3 pt-2 font-medium">{{ t.title }}</div>
        <FlotoChartWireframe :kind="t.kind" />
      </div>
    </div>`}),play:async({canvasElement:e})=>{await d(e.querySelectorAll(`.lpc`).length).toBe(4)}},y=c(f,`FlotoChartWireframe`),b=[`Playground`,`Line`,`Donut`,`HorizontalBar`,`Stacked`,`DashboardTiles`,`AllVariants`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.lpc svg .lpc-series')).toBeTruthy()
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ args: { kind: 'line' } }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { kind: 'donut' },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.lpc-donut')).toBeTruthy()
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { kind: 'hbar' },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('rect.lpc-s2').length).toBeGreaterThan(0)
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ args: { kind: 'stack' } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => ({
    setup: () => ({
      tiles: [
        { kind: 'line', title: 'Open Requests' },
        { kind: 'donut', title: 'By Priority' },
        { kind: 'hbar', title: 'By Status' },
        { kind: 'stack', title: 'Status by Priority' },
      ],
    }),
    template: \`<div style="display:grid;grid-template-columns:repeat(2,260px);gap:12px">
      <div v-for="t in tiles" :key="t.kind" class="flex flex-col" style="height:170px;border:1px solid var(--border-color);border-radius:8px">
        <div class="px-3 pt-2 font-medium">{{ t.title }}</div>
        <FlotoChartWireframe :kind="t.kind" />
      </div>
    </div>\`,
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.lpc').length).toBe(4)
  },
}`,...v.parameters?.docs?.source},description:{story:`Same tiles as the dashboard layout drawer.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoChartWireframe')`,...y.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...y.parameters?.docs?.description}}}}))();export{y as AllVariants,v as DashboardTiles,h as Donut,g as HorizontalBar,m as Line,p as Playground,_ as Stacked,b as __namedExportsOrder,f as default};