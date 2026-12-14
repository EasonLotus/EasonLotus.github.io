import { defineConfig } from 'vitepress'
export default defineConfig({
  title: "Eason's Blog", lang: 'zh-CN', cleanUrls: true,
  description: 'Eason 的技术笔记与项目记录',
  themeConfig: {
    search: {provider:'local', options:{translations:{button:{buttonText:'搜索',buttonAriaLabel:'搜索笔记'}}}},
    nav: [{text:'首页',link:'/'},{text:'博客',link:'/blog/'},{text:'知识库',link:'/notes/docker'},{text:'项目',link:'/projects'},{text:'关于',link:'/about'}],
    sidebar: {'/notes/': [
      {text:'Docker 基础', items:[{text:'镜像与容器',link:'/notes/docker'},{text:'数据持久化',link:'/notes/volume'}]},
      {text:'实施笔记',items:[{text:'分批收货与库存',link:'/notes/erp'},{text:'知识库与业务接口',link:'/notes/rag'}]}
    ]},
    outline:{label:'本页目录'},docFooter:{prev:'上一篇',next:'下一篇'},
    sidebarMenuLabel:'知识库目录',returnToTopLabel:'返回顶部'
  }
})
