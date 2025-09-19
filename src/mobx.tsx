import { observable } from 'mobx';
import { observer } from 'mobx-react-lite';

// 1. 定义响应式对象
const store = observable({
  text: '',
});

function setText(value: string) {
  store.text = value;
}

// 2. 定义响应式组件
const App = observer(() => {
  return (
    <div>
      <input value={store.text} onChange={(e) => setText(e.target.value)} />
      <span>{store.text}</span>
    </div>
  );
});

export default App;
