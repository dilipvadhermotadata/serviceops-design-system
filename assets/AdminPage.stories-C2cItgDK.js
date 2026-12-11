import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{Xo as t,Zo as n,n as r,t as i}from"./iframe-Be0r8N0f.js";import{r as a,t as o}from"./AutoVariants-CdN6_Ohk.js";var s,c=e((()=>{n(),i(),n(),s=r(t)})),l,u,d,f,p;e((()=>{c(),a(),l={title:`App Components/Layout/Admin Page`,component:s,parameters:{layout:`fullscreen`,docs:{description:{component:"Page frame for Admin screens: a fixed-height view with a `#header-content`\narea and a scrolling body (or a non-scrolling flex body with `removeScroll`,\nfor pages whose content — usually `FlotoCrudContainer` — scrolls itself).\nRegistered as `AdminPage`. Not for module list/detail pages, which use their\nown page header.\n\n`backLink`, `hideBreadcrumb` and `showDivider` are accepted but currently inert\n(the admin header is commented out mid-migration)."}}},argTypes:{removeScroll:{control:`boolean`,description:`Body is a flex column without its own scroll view`},backLink:{control:`text`,description:`Inert while the admin header is disabled`},hideBreadcrumb:{control:`boolean`,description:`Inert while the admin header is disabled`},showDivider:{control:`boolean`,description:`Inert while the admin header is disabled`},"header-content":{control:!1,description:`Title / toolbar above the body`,table:{category:`Slots`}},default:{control:!1,description:`Page body`,table:{category:`Slots`}}},args:{removeScroll:!1,hideBreadcrumb:!1,showDivider:!0},render:e=>({components:{FlotoAdminPage:s},setup:()=>({args:e,rows:[[`Service Desk`,`Default group for incoming requests`,12],[`Network Team`,`Routers, switches, VPN and Wi-Fi`,6],[`Database Team`,`Oracle, PostgreSQL and SQL Server`,4],[`Field Support`,`Desk-side support in all offices`,9],[`Security Operations`,`Vulnerability and incident response`,5]]}),template:`
      <div style="height:520px" class="flex flex-col">
        <FlotoAdminPage v-bind="args">
          <template #header-content>
            <div class="flex items-center justify-between px-4 pt-4">
              <div>
                <h4 class="mb-1">Technician Groups</h4>
                <div class="text-neutral-regular text-sm">Group technicians to route and assign tickets.</div>
              </div>
              <MButton>Add Technician Group</MButton>
            </div>
          </template>
          <div class="px-4 w-full">
            <div v-for="[name, desc, count] in rows" :key="name" class="sb-frame mb-3 flex items-center justify-between">
              <div><div class="font-medium">{{ name }}</div><div class="text-sm text-neutral-regular">{{ desc }}</div></div>
              <MTag :closable="false">{{ count }} technicians</MTag>
            </div>
          </div>
        </FlotoAdminPage>
      </div>`})},u={},d={name:`Remove scroll`,args:{removeScroll:!0}},f=o(l,`AdminPage`),p=[`Playground`,`RemoveScroll`,`AllVariants`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{ name: 'Remove scroll', args: { removeScroll: true } }`,...d.parameters?.docs?.source},description:{story:`Content scrolls itself — the frame does not add a scroll view.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`autoVariants(meta, 'AdminPage')`,...f.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...f.parameters?.docs?.description}}}}))();export{f as AllVariants,u as Playground,d as RemoveScroll,p as __namedExportsOrder,l as default};