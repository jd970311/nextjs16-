'use client';
import { useState } from 'react';
export default function Page() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Customers Page</p>
      <button onClick={() => setCount(count + 1)}>Click me</button>
      <p>Count: {count}</p>
    </div>
  );
}
