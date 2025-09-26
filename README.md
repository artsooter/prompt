# Prompt 展示与储存

这是一个简单的 prompt 展示和储存网站项目，使用 GitHub Pages 托管。

## 功能特点

- 📝 添加和管理 AI Prompts
- 🔍 搜索和筛选功能
- 📱 响应式设计，支持移动端
- 💾 本地存储，数据持久化
- 🚀 通过 GitHub Pages 部署

## 使用方法

1. 访问网站
2. 在"添加新的 Prompt"部分填写 prompt 信息
3. 使用搜索和分类功能查找需要的 prompts
4. 点击删除按钮可以移除不需要的 prompts

## 项目结构

```
prompt/
├── index.html          # 主页面
├── styles.css          # 样式文件
├── script.js           # 功能脚本
├── prompts/            # Markdown 格式的 prompt 文件
│   └── resume-generator.md
├── .github/
│   └── workflows/
│       └── pages.yml   # GitHub Pages 部署配置
└── README.md
```

## 本地开发

直接在浏览器中打开 `index.html` 即可本地预览。

## 部署

项目配置了 GitHub Actions，推送到 main 分支后会自动部署到 GitHub Pages。

## 技术栈

- HTML5
- CSS3 (响应式设计)
- JavaScript (原生)
- GitHub Pages
- GitHub Actions