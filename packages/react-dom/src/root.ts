// ReactDOM.createRoot(container).render(<App />);

import {
  createContainer,
  updateContainer
} from 'react-reconciler/src/fiberReconciler';
import { Container } from './hostConfig';
import { ReactElementType } from 'shared/ReactTypes';

export const createRoot = (container: Container) => {
  // root：FiberRootNode实例是整个React应用的根管理对象，
  // 它连接了 container:真实DOM容器、current:当前Fiber树的根节点、finishedWork:准备提交到DOM的新Fiber树
  const root = createContainer(container);
  debugger;

  return {
    render: (element: ReactElementType) => {
      // 更新函数，每次渲染时创建更新任务并启动React的协调过程
      updateContainer(element, root);
    }
  };
};
