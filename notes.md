# react

## 初始化页面

以渲染下方代码为例

```jsx

const element = (
  <div>
    <h1>Hello </h1>
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(element);
```

1、`createRoot(container)`:

- `createContainer` 创建并返回一个 `FiberRootNode` 实例 `root` , 它是整个 `React` 应用的根管理对象、连接了 `container`（真实 DOM 容器）、`current`（当前 Fiber 树的根节点）、`finishedWork`（准备提交到 DOM 的新 Fiber 树）。
- 返回一个包含 `render` 方法的对象。

此时 `root` 的结构

```js
// root:FiberRootNode
HostRoot = 3; // 代表根节点
root = {
  // 宿主环境的容器元素（如DOM中的 div#root）
  container: '{div#root}',

  // 当前Fiber树的根节点（FiberNode）
  current: {
    stateNode: root, // 双向引用（FiberRootNode）
    tag: HostRoot,
    updateQueue: {
      shared: {
        pending: null
      }
    }
  },

  // 准备提交到DOM的新Fiber树
  finishedWork: null
};
```

2、`render(element)`:执行  `updateContainer(element, root)` 函数触发更新。

3、`updateContainer(element, root)`:

- `element`:要渲染的 `React` 元素（JSX 转换后的对象）
- `root`:整个 `React` 应用的根管理对象

主要任务为:

- 执行 `createUpdate(element)` 函数，创建包含新 `React` 元素 `element` 的更新对象 `update`
- 执行 `enqueueUpdate(updateQueue,update)` 函数，将更新对象加入根 `Fiber` 的更新队列
- 执行 `scheduleUpdateOnFiber(hostRootFiber)` 函数，调度根 `Fiber` 的更新，启动 `reconciler` 的工作循环

`root` 的结构变化:

```js
root = {
  // ...
  current: {
    stateNode: root,
    tag: HostRoot,
    updateQueue: {
      shared: {
        pending: {
          action: '{element}' // 将要渲染的 (element) 加入根 `Fiber` 的更新队列
        }
      }
    }
  }
  // ...
};
```

`scheduleUpdateOnFiber(hostRootFiber)` :

- 执行 `markUpdateLaneFromFiberToRoot()` 函数找到 `root` 根节点。
- 执行 `renderRoot(root)` 函数开始渲染流程。

4、`renderRoot(root)`:

- 执行 `prepareFreshStack()` 函数,通过 `createWorkInProgress()`函数初始化一个 `workInProgress` 工作节点,建立与 `root.current`(根节点 `FiberNode`) 的双向引用关系。
- 执行 `workLoop()` 函数。处理所有节点。
- 执行 `completeRoot()` 函数,提交渲染结果。

```js
workInProgress = {
  alternate: root.current, // 建立与 `root.current`(根节点 `FiberNode`) 的双向引用关系。
  stateNode: root,
  tag: HostRoot,
  updateQueue: {
    shared: {
      pending: {
        action: '{element}'
      }
    }
  }
};

root = {
  // ...
  current: {
    alternate: workInProgress, // 建立与 `workInProgress` 的双向引用关系。
    stateNode: root,
    tag: HostRoot,
    updateQueue: {
      shared: {
        pending: {
          action: '{element}' // 将更新对象 (element) 加入根 `Fiber` 的更新队列
        }
      }
    }
  }
  // ...
};
```

5、`workLoop()`: 持续调用 `performUnitOfWork(workInProgress)` 处理当前 `workInProgress` 节点，直到没有更多节点需要处理。

6、`performUnitOfWork(fiber)`

- 执行 `beginWork(fiber)` 函数：处理当前节点，创建子节点 `Fiber` 并返回第一个子节点作为下一个 `workInProgress`。
- 执行 `completeUnitOfWork(fiber)` 函数: 完成当前节点的处理，收集副作用并返回下一个需要处理的兄弟节点或父节点。

7、`beginWork(fiber)`: 根据 `fiber` 的类型执行不同的处理逻辑。