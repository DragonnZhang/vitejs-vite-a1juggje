# 富文本聊天组件

这是一个支持自定义组件的富文本聊天组件，可以在普通的Markdown文本中嵌入商品卡片和投票组件。

## 功能特性

- ✅ 完整的Markdown语法支持
- ✅ 自定义商品卡片组件
- ✅ 自定义投票组件  
- ✅ TypeScript类型安全
- ✅ 响应式设计
- ✅ 安全的富文本渲染（无dangerouslySetInnerHTML）

## 使用方法

### 基本用法

```tsx
import { ChatMessage } from './message';

function App() {
  const content = `
# 标题
这是普通的markdown文本

\`\`\`product{price="299"}
### iPhone 15 Pro
- 6.1英寸超视网膜XDR显示屏
- A17 Pro芯片
\`\`\`

\`\`\`vote{title="您最喜欢的颜色"}
- 红色
- 蓝色  
- 绿色
\`\`\`
  `;

  return <ChatMessage content={content} />;
}
```

### 商品组件语法

```markdown
\`\`\`product{price="价格"}
商品描述（支持完整的Markdown语法）
- 特性1
- 特性2
- 特性3
\`\`\`
```

### 投票组件语法

```markdown
\`\`\`vote{title="投票标题"}
- 选项1
- 选项2
- 选项3
\`\`\`
```

## 组件架构

### 核心组件

- `ChatMessage`: 主要的聊天消息组件
- `MarkdownRenderer`: 富文本渲染器
- `ProductComponent`: 商品卡片组件
- `VoteComponent`: 投票组件

### 解析流程

1. 输入的Markdown文本被按行分割
2. 识别自定义组件标记（以`\`\`\`product{...}`或`\`\`\`vote{...}`开始）
3. 提取组件属性和内容
4. 普通Markdown内容使用`react-markdown`渲染
5. 自定义组件使用对应的React组件渲染

### 类型安全

所有组件都有完整的TypeScript类型定义，确保类型安全和良好的开发体验。

## 示例

运行 `npm run dev` 启动开发服务器，查看完整的演示。

## 扩展

要添加新的自定义组件：

1. 创建新的React组件
2. 在`parseCustomComponents`函数中添加解析逻辑
3. 定义组件的属性接口

## 技术栈

- React 19
- TypeScript
- react-markdown
- Vite
- CSS Modules
