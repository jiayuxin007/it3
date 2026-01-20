# 意大利语单词练习系统

一个基于Web的意大利语词汇学习系统，支持用户注册登录、单词测试、错题本管理等功能。

## 功能特性

- ✅ **用户系统**：注册、登录、登出，每个用户数据独立
- ✅ **等级分类**：支持 A1、A2、B1、B2 四个CEFR等级
- ✅ **单词测试**：选择题形式，自动生成混淆选项
- ✅ **进度追踪**：记录已完成单词，显示学习进度
- ✅ **错题本**：自动记录错题，支持查看和管理
- ✅ **全部单词**：浏览所有单词，支持搜索、筛选、排序
- ✅ **单词详情**：查看单词详细信息，包括例句和YouTube链接
- ✅ **数据持久化**：使用localStorage保存用户数据
- ✅ **云端同步**：支持使用Supabase进行自动云端数据同步（用户无需注册任何账号）

## 技术栈

- 纯前端：HTML + CSS + JavaScript
- 数据存储：localStorage（浏览器本地存储）
- 云端同步：Supabase（自动同步，用户无需注册任何账号）
- 无需后端服务器（使用Supabase作为云端数据库）

## 快速开始

### 前置要求

- 现代浏览器（Chrome、Firefox、Edge等）
- Python 3.x 或 Node.js（用于本地服务器）

### 安装步骤

1. **克隆仓库**
   ```bash
   git clone <your-repo-url>
   cd italian-vocabulary
   ```

2. **启动本地服务器**

   **Windows用户：**
   - 双击运行 `start-server.bat`
   - 或在PowerShell中运行 `.\start-server.ps1`

   **Mac/Linux用户：**
   ```bash
   python3 -m http.server 8000
   ```

   **或使用Node.js：**
   ```bash
   npx http-server -p 8000
   ```

3. **访问应用**
   - 在浏览器中打开：http://localhost:8000
   - 首次访问会自动跳转到登录页面

## 使用说明

### 注册账号

1. 打开登录页面
2. 点击"注册"标签
3. 输入用户名（至少3个字符）
4. 输入密码（至少6个字符）
5. 确认密码
6. 点击"注册"按钮

### 开始学习

1. 登录后进入首页
2. 选择学习等级（A1/A2/B1/B2）
3. 在详情页设置练习参数：
   - **顺序**：A-Z排序或乱序
   - **数量**：选择要练习的单词数量
   - **词性**：筛选特定词性的单词
4. 点击"开始"按钮开始测试

### 查看错题本

1. 在等级详情页点击"错题本"
2. 查看所有错题
3. 可以搜索、筛选、排序
4. 点击"移除错题本"可以移除已掌握的单词

### 浏览全部单词

1. 在等级详情页点击"全部单词"
2. 浏览该等级的所有单词
3. 支持搜索、词性筛选、排序
4. 点击单词可查看详细信息

### 云端同步功能

**自动云端同步（已启用）**

系统已配置 Supabase 云端同步，用户无需任何操作：

- ✅ **自动同步**：用户注册、登录、学习进度会自动同步到云端
- ✅ **跨设备同步**：在不同设备上登录同一账号即可同步数据
- ✅ **无需配置**：用户无需注册任何账号（包括GitHub、Supabase等）
- ✅ **数据安全**：数据存储在Supabase云端数据库，有备份和恢复功能

**开发者设置：**

如果你是项目开发者，需要配置 Supabase，请参考：
- 📖 [开发者设置指南.md](开发者设置指南.md) - 详细的配置步骤（推荐）
- 📖 [SUPABASE_SETUP.md](SUPABASE_SETUP.md) - 快速设置指南

**数据备份：**

系统还提供数据导出/导入功能：
1. 在登录页面，点击"数据管理"标签
2. 可以导出数据到本地JSON文件
3. 可以从备份文件恢复数据

## 项目结构

```
italian-vocabulary/
├── index.html              # 首页（等级选择）
├── login.html              # 登录/注册页面
├── a1.html, a2.html       # A1/A2等级详情页
├── b1.html, b2.html       # B1/B2等级详情页
├── test.html               # 单词测试页面
├── all-words.html          # 全部单词列表页
├── wrong-words.html        # 错题本页面
├── word-detail.html        # 单词详情页
├── js/
│   ├── user-manager.js              # 用户管理模块
│   ├── storage-manager.js           # 数据存储管理
│   ├── supabase-storage-manager.js  # Supabase云端存储管理器（自动同步）
│   ├── cloud-storage-manager.js     # GitHub Gist云端存储管理器（可选）
│   ├── data-file-manager.js         # 数据文件导入/导出管理器
│   ├── vocabulary-data.js           # 词汇数据管理
│   ├── test-controller.js           # 测试页面控制器
│   ├── all-words-controller.js      # 全部单词页面控制器
│   ├── wrong-words-controller.js    # 错题本页面控制器
│   ├── word-detail-controller.js    # 单词详情页控制器
│   ├── translation-helper.js        # 翻译辅助模块
│   └── llm-api.js                   # LLM API接口（生成混淆选项）
├── source_italiano/
│   └── italian.json        # 词汇数据文件（JSON格式）
├── start-server.bat        # Windows启动脚本
├── start-server.ps1        # PowerShell启动脚本
└── README.md               # 项目说明文档
```

## 数据格式

词汇数据存储在 `source_italiano/italian.json` 文件中，格式如下：

```json
{
  "word": "意大利语单词",
  "cefr_level": "A1",
  "english_translation": "英文翻译",
  "example_sentence_native": "意大利语例句",
  "example_sentence_english": "英文例句",
  "pos": "词性",
  "word_frequency": 频次
}
```

## 部署到GitHub Pages

1. **推送代码到GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **启用GitHub Pages**
   - 进入仓库设置（Settings）
   - 找到 "Pages" 选项
   - 选择 "Source" 为 "main" 分支
   - 选择 "/ (root)" 目录
   - 点击 "Save"

3. **访问你的网站**
   - GitHub会提供一个URL：`https://<username>.github.io/<repo-name>`
   - 等待几分钟后即可访问

## 注意事项

⚠️ **重要提示**：

1. **必须使用本地服务器运行**：由于浏览器的CORS安全限制，不能直接用 `file://` 协议打开HTML文件，必须通过HTTP服务器访问。

2. **数据存储**：
   - 所有用户数据（进度、错题本）存储在浏览器的localStorage中
   - **自动云端同步**：数据会自动同步到Supabase云端数据库
   - 即使清理浏览器缓存，也可以从云端恢复数据
   - 支持跨设备同步，在不同设备上登录同一账号即可同步

3. **云端同步配置**：
   - 使用Supabase作为云端数据库（免费）
   - **开发者**：需要配置Supabase项目（参考 `开发者设置指南.md`）
   - **用户**：无需任何配置，自动工作
   - 数据存储在Supabase云端，安全可靠

4. **API配置**：如果需要使用LLM API生成混淆选项，需要在 `js/llm-api.js` 中配置API密钥（当前使用fallback方法，从同等级单词中随机选择）。

5. **翻译服务**：中文翻译使用Google Translate API，需要网络连接。

## 浏览器兼容性

- Chrome/Edge（推荐）
- Firefox
- Safari
- 不支持IE浏览器

## 开发说明

### 添加新功能

1. 在对应的控制器文件中添加逻辑
2. 更新HTML页面结构
3. 更新CSS样式

### 修改词汇数据

直接编辑 `source_italiano/italian.json` 文件，格式需保持一致。

## 许可证

MIT License

## 贡献

欢迎提交Issue和Pull Request！

## 联系方式

如有问题或建议，请提交Issue。
