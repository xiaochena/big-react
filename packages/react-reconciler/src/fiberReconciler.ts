import { Container } from 'hostConfig';
import { FiberNode, FiberRootNode } from './fiber';
import { HostRoot } from './workTags';
import {
  createUpdate,
  createUpdateQueue,
  enqueueUpdate,
  UpdateQueue
} from './updateQueue';
import { ReactElementType } from 'shared/ReactTypes';
import { scheduleUpdateOnFiber } from './workLoop';

/**
 * 创建Fiber根容器，初始化React应用的根节点结构
 * 1. 创建HostRoot类型的根Fiber节点（hostRootFiber）
 * 2. 创建FiberRootNode，连接容器DOM和Fiber树
 * 3. 为根Fiber初始化更新队列，用于后续的状态更新
 *
 * @param container - 宿主环境的容器元素（如DOM中的div#root）
 * @returns FiberRootNode - Fiber根节点，包含当前Fiber树和容器的引用
 */
export function createContainer(container: Container) {
  const hostRootFiber = new FiberNode(HostRoot, {}, null);
  const root = new FiberRootNode(container, hostRootFiber);
  hostRootFiber.updateQueue = createUpdateQueue();
  return root;
}

/**
 * 向根容器发起更新请求，触发React的渲染流程
 * 1. 创建包含新React元素的更新对象（update）
 * 2. 将更新加入根Fiber的更新队列
 * 3. 调度根Fiber的更新，启动reconciler的工作循环
 *
 * 这是React渲染的入口点，每次调用render方法都会执行此函数
 *
 * @param element - 要渲染的React元素（JSX转换后的对象）
 * @param root - 整个 React 应用的根管理对象
 * @returns 返回传入的React元素
 */
export function updateContainer(
  element: ReactElementType | null,
  root: FiberRootNode
) {
  const hostRootFiber = root.current;

  const update = createUpdate<ReactElementType | null>(element);
  enqueueUpdate(
    hostRootFiber.updateQueue as UpdateQueue<ReactElementType | null>,
    update
  );

  scheduleUpdateOnFiber(hostRootFiber);
  return element;
}
