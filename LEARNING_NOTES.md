# Frontend Learning Notes

## Knowledge Points

- **CSR vs SSR**：CSR（客户端渲染）由浏览器执行 JS 后获取数据渲染页面，SSR（服务端渲染）由服务器预填充数据后返回完整 HTML，SSR 对 SEO 友好但需要持续运行的服务器

- **AWS 前端部署方案**：纯 React CSR 项目用 S3 + CloudFront 托管静态文件，SSR 项目（Next.js）需要 ECS/EC2 运行 Node.js 服务器，选择取决于是否有 SEO 需求
