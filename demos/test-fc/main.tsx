import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  const [num, setNum] = useState(0);

  return <h1 onClick={() => setNum(num + 1)}>{num}</h1>;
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
