import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,r as n,t as r}from"./VariantSheet-D-YiejSQ.js";import{r as i,t as a}from"./_scrollers-BtBy4bW2.js";var o,s,c,l,u;e((()=>{t(),i(),o={title:`App Components/Third-party/Dynamic Scroller Item`,component:a,argTypes:{count:{control:{type:`number`,min:10,max:5e3,step:10},description:`Number of items (story only).`},minItemSize:{control:{type:`number`,min:24,max:80}}},args:{count:500,minItemSize:54},parameters:{docs:{description:{component:'**Third-party** (vue-virtual-scroller), registered globally in `src/plugins.js`.\n`DynamicScrollerItem` wraps each row inside a `DynamicScroller` and re-measures\nit when its `size-dependencies` change (here: the name and the optional\ndepartment line). The product passes `:item`, `:active` and\n`:size-dependencies="[item.text || item.name || item.label]"`.\n\nNot restyled by the design system: the rows inside it are product components.'}}}},s={},c=n(`DynamicScrollerItem`),l=r({component:a,name:`DynamicScrollerItem`,intro:`Third-party (vue-virtual-scroller). One measured row inside a DynamicScroller.`,sections:[{title:`rows with different heights`,hint:`one line, two lines, three lines`,items:[{label:`size-dependencies: name, department`,props:{count:300,minItemSize:54},count:c.uses||null}]}]}),u=[`Playground`,`AllVariants`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`allVariants({
  component: DynamicDemo,
  name: 'DynamicScrollerItem',
  intro: 'Third-party (vue-virtual-scroller). One measured row inside a DynamicScroller.',
  sections: [
    {
      title: 'rows with different heights',
      hint: 'one line, two lines, three lines',
      items: [{ label: 'size-dependencies: name, department', props: { count: 300, minItemSize: 54 }, count: u.uses || null }],
    },
  ],
})`,...l.parameters?.docs?.source}}}}))();export{l as AllVariants,s as Playground,u as __namedExportsOrder,o as default};