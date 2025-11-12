import React from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  return (
    <div>
      <Child />
    </div>
  );
}

function Child() {
  return <h1>Hello App</h1>;
}

const element = (
  <div>
    <h1>Hello </h1>
  </div>
);

const root = ReactDOM.createRoot(document.getElementById('root')!);

root.render(App);
