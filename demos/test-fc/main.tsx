import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  const [num, setNum] = useState(0);

  const arr =
    num % 2 === 0
      ? [<li key="1">1</li>, <li key="2">2</li>, <li key="3">3</li>]
      : [<li key="3">3</li>, <li key="2">2</li>, <li key="1">1</li>];
  return <ul onClickCapture={() => setNum(num + 1)}>{arr}</ul>;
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

root.render(<App />);
