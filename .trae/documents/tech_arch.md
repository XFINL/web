## 1. Architecture Design
```mermaid
graph LR
    A[用户浏览器] --> B[静态HTML页面]
    B --> C[CSS样式]
    B --> D[JavaScript交互]
```

## 2. Technology Description
- **前端**: 纯HTML + CSS3 + JavaScript
- **样式**: TailwindCSS 3
- **图标**: Lucide Icons
- **动画**: CSS Animations + JavaScript

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| /index.html | 首页 |
| /services.html | 服务页面 |
| /about.html | 关于页面 |

## 4. File Structure
```
├── index.html          # 首页
├── services.html       # 服务页面
├── about.html          # 关于页面
├── assets/
│   ├── css/
│   │   └── styles.css  # 主样式文件
│   ├── js/
│   │   └── main.js     # 交互逻辑
│   └── images/         # 图片资源
└── favicon.ico
```

## 5. Language Support
- 繁体中文 (zh-Hant)
- 英语 (en)
- 日语 (ja)

## 6. Core Components
1. **Navbar**: 导航栏组件，含语言切换按钮
2. **LanguageModal**: 语言选择弹窗
3. **HeroSection**: 首屏区域
4. **ServiceCard**: 服务卡片
5. **ContactForm**: 联系表单
6. **Modal**: 通用弹窗组件

## 7. Animation Implementation
- CSS @keyframes 动画
- transition 属性实现平滑过渡
- JavaScript 控制动画触发