import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{n as r,t as i}from"./_base-dot-C4UdXHVy.js";import{r as a,t as o}from"./AutoVariants-CdN6_Ohk.js";var s,c,l,u,d,f,p,m,h,g,_,v;e((()=>{n(),r(),a(),t(),{fn:s,expect:c,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`App Components/Display/Dot`,component:i,argTypes:{bg:{control:`color`,description:"Fill colour (any CSS colour or `var(--token)`)"},size:{control:{type:`number`,min:4,max:32},description:`Width/height in px`},shape:{control:`inline-radio`,options:[`dot`,`square`]},onClick:{action:`click`,table:{category:`Events`}}},args:{bg:`#cecece`,size:8,shape:`dot`,onClick:s()},render:e=>({components:{FlotoDot:i},setup:()=>({args:e}),template:`<FlotoDot v-bind="args" />`}),parameters:{docs:{description:{component:'Small colour swatch: status/priority colour next to a label, legend keys,\nonline indicators. Use `shape="square"` for category colours. For a plain\ninline separator between meta items use `FlotoDotSeparator`; for a count\nbadge use `MBadge`.'}}}},f={},p={render:()=>({components:{FlotoDot:i},template:`
      <div class="sb-row">
        <FlotoDot bg="var(--primary)" :size="12" /> dot
        <FlotoDot bg="var(--primary)" :size="12" shape="square" /> square
      </div>`})},m={render:()=>({components:{FlotoDot:i},template:`
      <div class="sb-row">
        <FlotoDot v-for="s in [6, 8, 10, 14, 20]" :key="s" :size="s" bg="var(--secondary-green)" />
      </div>`})},h={name:`Status legend`,render:()=>({components:{FlotoDot:i},setup:()=>({statuses:[[`Open`,`#1E88E5`],[`In Progress`,`#8E44AD`],[`Pending`,`#F5A623`],[`Resolved`,`#3BB273`],[`Closed`,`#8A94A6`]]}),template:`
      <div class="sb-col">
        <div v-for="[name, color] in statuses" :key="name" class="flex items-center gap-2">
          <FlotoDot :bg="color" /> <span>{{ name }}</span>
        </div>
      </div>`})},g={name:`Click emits event`,args:{size:16,bg:`var(--secondary-red)`},play:async({canvasElement:e,args:t})=>{await l.click(e.querySelector(`.dot`)),await c(t.onClick).toHaveBeenCalledTimes(1)}},_=o(d,`FlotoDot`,{only:[`size`,`shape`]}),v=[`Playground`,`Shapes`,`Sizes`,`StatusLegend`,`ClickEmitsEvent`,`AllVariants`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { FlotoDot },
    template: \`
      <div class="sb-row">
        <FlotoDot bg="var(--primary)" :size="12" /> dot
        <FlotoDot bg="var(--primary)" :size="12" shape="square" /> square
      </div>\`,
  }),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { FlotoDot },
    template: \`
      <div class="sb-row">
        <FlotoDot v-for="s in [6, 8, 10, 14, 20]" :key="s" :size="s" bg="var(--secondary-green)" />
      </div>\`,
  }),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Status legend',
  render: () => ({
    components: { FlotoDot },
    setup: () => ({
      statuses: [
        ['Open', '#1E88E5'],
        ['In Progress', '#8E44AD'],
        ['Pending', '#F5A623'],
        ['Resolved', '#3BB273'],
        ['Closed', '#8A94A6'],
      ],
    }),
    template: \`
      <div class="sb-col">
        <div v-for="[name, color] in statuses" :key="name" class="flex items-center gap-2">
          <FlotoDot :bg="color" /> <span>{{ name }}</span>
        </div>
      </div>\`,
  }),
}`,...h.parameters?.docs?.source},description:{story:`Typical use: priority / status colour beside its name.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Click emits event',
  args: { size: 16, bg: 'var(--secondary-red)' },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(canvasElement.querySelector('.dot'))
    await expect(args.onClick).toHaveBeenCalledTimes(1)
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoDot', { only: ['size', 'shape'] })`,..._.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,..._.parameters?.docs?.description}}}}))();export{_ as AllVariants,g as ClickEmitsEvent,f as Playground,p as Shapes,m as Sizes,h as StatusLegend,v as __namedExportsOrder,d as default};