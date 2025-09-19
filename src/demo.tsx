import React from 'react';
import { ChatMessage } from './message';

const Demo: React.FC = () => {
  // 测试富文本内容，包含普通markdown和自定义组件
  const richTextContent = `
# 欢迎使用富文本聊天

这是一段普通的 **markdown** 文本，支持 *斜体* 和 [链接](https://example.com)。

## 商品展示

下面是一个商品卡片：

\`\`\`product{price="299"}
### iPhone 15 Pro
- 6.1英寸超视网膜XDR显示屏
- A17 Pro芯片
- 钛金属设计
- 支持Action按钮
\`\`\`

## 投票功能

请为您最喜欢的颜色投票：

\`\`\`vote{title="您最喜欢的iPhone颜色"}
- 深空黑色
- 自然钛金色
- 白色钛金色
- 蓝色钛金色
\`\`\`

## 更多内容

继续使用普通的markdown内容...

> 这是一个引用块
> 
> 支持多行引用

\`\`\`javascript
// 这是代码块
console.log("Hello World!");
\`\`\`

另一个商品示例：

\`\`\`product{price="199"}
### AirPods Pro 2
采用苹果 H2 芯片，提供出色的主动降噪功能
\`\`\`
`;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">富文本聊天组件演示</h1>
      
      <div className="space-y-4">
        <ChatMessage content={richTextContent} />
      </div>
      
      <div className="mt-8 p-4 bg-white rounded-lg">
        <h2 className="text-xl font-semibold mb-4">使用说明</h2>
        <div className="space-y-2 text-sm text-gray-600">
          <p><strong>商品组件语法：</strong></p>
          <code className="block bg-gray-100 p-2 rounded">
            ```product{'{price="价格"}'}
            <br />商品描述（支持markdown）
            <br />```
          </code>
          
          <p className="pt-4"><strong>投票组件语法：</strong></p>
          <code className="block bg-gray-100 p-2 rounded">
            ```vote{'{title="投票标题"}'}
            <br />- 选项1
            <br />- 选项2
            <br />- 选项3
            <br />```
          </code>
        </div>
      </div>
    </div>
  );
};

export default Demo;