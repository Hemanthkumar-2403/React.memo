import { useState } from 'react' 
import Child from './Child';

function Parent() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <>
      <h2>Parent Count: {count}</h2>
      <button onClick={handleClick}>Parent Button</button>
      <Child />
    </>
  );
}

export default Parent;
