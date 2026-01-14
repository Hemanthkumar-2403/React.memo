
import React from "react";

const Child = React.memo(function Child() {
  console.log("Child rendered");
  return <h3>Child Component</h3>;
});

export default Child;
