import ReactMarkdown from 'react-markdown';
import { parse } from 'marked'; // 用于解析内部Markdown内容
import { visit } from 'unist-util-visit'; // 用于遍历AST

// 自定义组件：商品卡片
const ProductComponent = ({ id, price, children }) => {
  // children是解析后的Markdown内容
  return (
    <div className="border rounded-lg p-4 my-2 bg-white shadow-sm">
      <div className="flex items-center">
        <div className="flex-1">{children}</div>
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
const VoteComponent = ({ id, title, options }) => {
  return (
    <div className="border rounded-lg p-4 my-2 bg-white">
      <h3 className="font-medium mb-3">{title}</h3>
      <div className="space-y-2">
        {options.map((option, index) => (
          <button
            key={index}
            className="w-full text-left p-2 border rounded hover:bg-gray-50"
          >
            {option} <span className="ml-2 text-gray-400">0票</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// 组件注册表
const componentMap = {
  product: ProductComponent,
  vote: VoteComponent,
  // 可以添加更多组件
};

// 自定义插件：解析扩展语法
const customBlockPlugin = () => (tree) => {
  // 查找所有代码块，检查是否是我们的自定义标记
  visit(tree, 'code', (node, index, parent) => {
    const { lang, value } = node;

    // 检查是否是我们的自定义标记格式（例如 "product{id='123'}"）
    if (lang && lang.includes(':::')) {
      // 提取组件类型和属性
      const [typeWithProps] = lang.split(':::');
      const [type, propsStr] = typeWithProps.split(/\{|\}/).filter(Boolean);

      // 解析属性
      const props = {};
      if (propsStr) {
        propsStr.split(/\s+/).forEach((prop) => {
          const [key, value] = prop
            .split('=')
            .map((item) => item.replace(/"/g, ''));
          if (key && value) props[key] = value;
        });
      }

      // 处理内容
      let children = null;
      let options = null;

      // 针对投票组件特殊处理
      if (type === 'vote') {
        options = value
          .split('-')
          .filter(Boolean)
          .map((item) => item.trim());
      } else {
        // 其他组件将内容解析为Markdown
        const parsedContent = parse(value);
        children = <div dangerouslySetInnerHTML={{ __html: parsedContent }} />;
      }

      // 创建新的React组件节点
      const componentNode = {
        type: 'reactComponent',
        value: {
          type,
          props: { ...props, options, children },
        },
      };

      // 替换原有节点
      parent.children.splice(index, 1, componentNode);
    }
  });
};

// 渲染器：将自定义节点转换为React组件
const renderers = {
  reactComponent: ({ value }) => {
    const Component = componentMap[value.type];
    if (!Component) return <div>未知组件: {value.type}</div>;
    return <Component {...value.props} />;
  },
};

// 主组件
const MarkdownRenderer = ({ content }) => {
  return (
    <ReactMarkdown remarkPlugins={[customBlockPlugin]} components={renderers}>
      {content}
    </ReactMarkdown>
  );
};

// 在聊天消息中使用
export const ChatMessage = ({ content }) => {
  return (
    <div className="message-bubble p-3 rounded-lg bg-white">
      <MarkdownRenderer content={content} />
    </div>
  );
};
