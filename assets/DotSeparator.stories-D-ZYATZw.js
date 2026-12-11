import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{fo as t,n,po as r,t as i}from"./iframe-Be0r8N0f.js";import{r as a,t as o}from"./AutoVariants-CdN6_Ohk.js";var s,c=e((()=>{r(),i(),r(),s=n(t)})),l,u,d,f,p,m;e((()=>{c(),a(),l={title:`App Components/Display/Dot Separator`,component:s,argTypes:{color:{control:`color`,description:"Fill colour; defaults to `var(--neutral-light)`"}},args:{color:`var(--neutral-light)`},render:e=>({components:{FlotoDotSeparator:s},setup:()=>({args:e}),template:`<FlotoDotSeparator v-bind="args" />`}),parameters:{docs:{description:{component:'A 4px dot that separates inline meta items (requester · department · time).\nPurely decorative; use `MDivider type="vertical"` when a full rule is wanted,\nand `FlotoDot` for a coloured status swatch.'}}}},u={},d={name:`In a meta line`,render:()=>({components:{FlotoDotSeparator:s},template:`
      <div>
        <div class="font-medium mb-1">INC-1042 · VPN disconnects every 10 minutes</div>
        <div class="flex items-center gap-2 text-neutral-regular text-sm">
          <span>Priya Nair</span><FlotoDotSeparator /><span>Finance</span><FlotoDotSeparator /><span>Updated 12 min ago</span>
        </div>
      </div>`})},f={render:()=>({components:{FlotoDotSeparator:s},template:`
      <div class="sb-row">
        <FlotoDotSeparator /> <FlotoDotSeparator color="var(--primary)" />
        <FlotoDotSeparator color="var(--secondary-red)" /> <FlotoDotSeparator color="var(--secondary-green)" />
      </div>`})},p=o(l,`FlotoDotSeparator`),m=[`Playground`,`InMetaLine`,`Colors`,`AllVariants`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'In a meta line',
  render: () => ({
    components: { FlotoDotSeparator },
    template: \`
      <div>
        <div class="font-medium mb-1">INC-1042 · VPN disconnects every 10 minutes</div>
        <div class="flex items-center gap-2 text-neutral-regular text-sm">
          <span>Priya Nair</span><FlotoDotSeparator /><span>Finance</span><FlotoDotSeparator /><span>Updated 12 min ago</span>
        </div>
      </div>\`,
  }),
}`,...d.parameters?.docs?.source},description:{story:`Meta line under a ticket subject.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { FlotoDotSeparator },
    template: \`
      <div class="sb-row">
        <FlotoDotSeparator /> <FlotoDotSeparator color="var(--primary)" />
        <FlotoDotSeparator color="var(--secondary-red)" /> <FlotoDotSeparator color="var(--secondary-green)" />
      </div>\`,
  }),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoDotSeparator')`,...p.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...p.parameters?.docs?.description}}}}))();export{p as AllVariants,f as Colors,d as InMetaLine,u as Playground,m as __namedExportsOrder,l as default};