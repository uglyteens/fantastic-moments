# Fantastic Moments 实现说明

## 当前方案

这是一个只读的图片时间线：图片放在 `moments/`，标题、日期、描述、标签和图片路径统一写在根目录的 `moments.yml`。构建时读取 YAML、按日期倒序排列，并将图片复制到静态目录。

页面使用 Next.js App Router，但只启用[静态导出](https://nextjs.org/docs/app/guides/static-exports)，不需要 Node.js 服务或数据库。GitHub Actions 在 `dev` 分支更新时构建 `out/`，再通过 [GitHub Pages 自定义工作流](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)发布。

数据流：

```text
moments.yml + moments/*
          ↓ npm run build
      Next.js 静态页面
          ↓ GitHub Actions
       GitHub Pages
```

## 使用

本地查看：

```bash
npm install
npm run dev
```

新增图片时，将文件放入 `moments/`，再向 `moments.yml` 增加一项：

```yaml
- title: 标题
  date: "2026-12-08"
  description: 可选描述
  tags: [可选, 标签]
  images:
    - moments/folder/photo.jpg
```

一个条目可以包含多张图片。构建会校验必填的 `title`、`date` 和 `images`。依赖通过 [npm 公共仓库](https://www.npmjs.com/)安装，YAML 由社区常用的 [`yaml`](https://eemeli.org/yaml/) 包读取。

相关入口：

- [Next.js 静态导出](https://nextjs.org/docs/app/guides/static-exports)
- [Next.js `basePath`](https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath)
- [GitHub Pages 自定义 Actions 工作流](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- 部署地址：<https://uglyteens.github.io/fantastic-moments/>

## 社区方案对比

| 方案 | 适合场景 | 相比当前方案 |
| --- | --- | --- |
| 当前 Next.js + YAML | 少量图片、定制展示、零服务运维 | 已经落地，改动最少；需要 npm 构建 |
| [Astro Content Collections](https://docs.astro.build/en/guides/content-collections/) | 内容逐渐增多，需要 schema 和类型检查 | 静态内容能力更原生，但现在迁移没有直接收益 |
| [Hugo](https://gohugo.io/about/features/) | 大量静态内容、重视构建速度和图片处理 | 单二进制且构建快，但要重写模板和现有页面 |
| [Jekyll Data Files](https://jekyllrb.com/docs/datafiles/) | 想贴近 GitHub Pages 原生生态 | 可直接读取 YAML，但 Ruby/Liquid 的页面开发体验更传统 |
| [Immich](https://docs.immich.app/overview/quick-start/) / [PhotoPrism](https://docs.photoprism.app/getting-started/) / [Lychee](https://lycheeorg.dev/docs/) / [Piwigo](https://doc.piwigo.org/) | 上传、相册、用户、搜索、EXIF、自动缩略图 | 功能完整，但需要长期运行服务、数据库和备份；对当前三组公开图片明显过重 |

因此当前继续使用 Next.js + 单个 YAML。只有当内容需要独立页面、富文本或严格 schema 时再考虑 Astro；需要上传、检索、权限和自动整理时再使用成熟相册系统。
