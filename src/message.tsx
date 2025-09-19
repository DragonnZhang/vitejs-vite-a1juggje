import React, { type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';

// 类型定义
interface ProductProps {
  price: string;
  description?: string;
}

interface VoteProps {
  title: string;
  options: string[];
}

// 自定义组件：商品卡片
const ProductComponent: React.FC<ProductProps> = ({ price, description = '商品描述' }) => {
  return (
    <div className="border rounded-lg p-4 my-2 bg-white shadow-sm">
      <div className="flex items-center">
        <div className="flex-1">
          <ReactMarkdown>{description}</ReactMarkdown>
        </div>
        <div className="ml-4 text-right">
          <p className="text-red-500 font-bold">¥{price}</p>
          <button className="mt-2 bg-blue-500 text-white px-3 py-1 rounded text-sm">
            购买
          </button>
        </div>
      </div>
    </div>
  );
};

// 自定义组件：投票卡片
const VoteComponent: React.FC<VoteProps> = ({ title, options }) => {
  return (
    <div className="border rounded-lg p-4 my-2 bg-white">
      <h3 className="font-medium mb-3">{title}</h3>
      <div className="space-y-2">
        {options.map((option: string, index: number) => (
          <button
            key={index}
            className="vote-option"
            style={{
              width: '100%',
              textAlign: 'left',
              padding: '0.5rem',
              border: '1px solid #e5e7eb',
              borderRadius: '0.25rem',
              backgroundColor: 'transparent',
              transition: 'background-color 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f3f4f6';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            {option} <span style={{ marginLeft: '0.5rem', color: '#9ca3af' }}>0票</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// 解析自定义标记的函数
const parseCustomComponents = (content: string): ReactNode[] => {
  const parts: ReactNode[] = [];
  const lines = content.split('\n');
  let currentMarkdown = '';
  let lineIndex = 0;

  while (lineIndex < lines.length) {
    const line = lines[lineIndex];
    
    // 检查是否是自定义组件标记
    const productMatch = line.match(/^```product\{price=['"]([^'"]+)['"].*\}$/);
    const voteMatch = line.match(/^```vote\{title=['"]([^'"]+)['"].*\}$/);
    
    if (productMatch) {
      // 先渲染之前累积的markdown内容
      if (currentMarkdown.trim()) {
        parts.push(
          <ReactMarkdown key={parts.length}>
            {currentMarkdown}
          </ReactMarkdown>
        );
        currentMarkdown = '';
      }
      
      // 查找结束标记并收集内容
      lineIndex++;
      let productContent = '';
      while (lineIndex < lines.length && lines[lineIndex] !== '```') {
        productContent += lines[lineIndex] + '\n';
        lineIndex++;
      }
      
      // 添加商品组件
      parts.push(
        <ProductComponent 
          key={parts.length}
          price={productMatch[1]} 
          description={productContent.trim() || undefined}
        />
      );
      
    } else if (voteMatch) {
      // 先渲染之前累积的markdown内容
      if (currentMarkdown.trim()) {
        parts.push(
          <ReactMarkdown key={parts.length}>
            {currentMarkdown}
          </ReactMarkdown>
        );
        currentMarkdown = '';
      }
      
      // 查找结束标记并收集选项
      lineIndex++;
      const options: string[] = [];
      while (lineIndex < lines.length && lines[lineIndex] !== '```') {
        const option = lines[lineIndex].replace(/^-\s*/, '').trim();
        if (option) options.push(option);
        lineIndex++;
      }
      
      // 添加投票组件
      parts.push(
        <VoteComponent 
          key={parts.length}
          title={voteMatch[1]} 
          options={options}
        />
      );
      
    } else {
      // 普通markdown内容
      currentMarkdown += line + '\n';
    }
    
    lineIndex++;
  }
  
  // 处理最后剩余的markdown内容
  if (currentMarkdown.trim()) {
    parts.push(
      <ReactMarkdown key={parts.length}>
        {currentMarkdown}
      </ReactMarkdown>
    );
  }
  
  return parts;
};

// 主组件接口
interface MarkdownRendererProps {
  content: string;
}

interface ChatMessageProps {
  content: string;
}

// 主组件
const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const components = parseCustomComponents(content);
  
  return (
    <div>
      {components.map((component, index) => (
        <React.Fragment key={index}>
          {component}
        </React.Fragment>
      ))}
    </div>
  );
};

// 在聊天消息中使用
export const ChatMessage: React.FC<ChatMessageProps> = ({ content }) => {
  return (
    <div className="message-bubble p-3 rounded-lg bg-white">
      <MarkdownRenderer content={content} />
    </div>
  );
};
