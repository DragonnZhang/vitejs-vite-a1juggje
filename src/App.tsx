import { ChatMessage } from './message';
import Mobx from './mobx';

export default function App() {
  return (
    <>
      <Mobx />
      // 使用时传入带扩展语法的Markdown
      <ChatMessage
        content={`
        这是一条包含自定义组件的消息：
        
        :::product{id="p123" price="299"}
        无线蓝牙耳机
        ![产品图片](https://picsum.photos/200/200)
        :::
        
        请参与投票：
        
        :::vote{id="v456" title="最喜欢的颜色"}
        - 红色
        - 蓝色
        - 绿色
        :::
        `}
      />
    </>
  );
}
