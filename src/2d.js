import React, { useState } from 'react';
// ✅ Message component properly defined
function Message() {
  return <p>This is a conditionally rendered component!</p>;
}
function App() {
  const [show, setShow] = useState(false);
  const toggleMessage = () => {
    setShow(!show);
  };
  return (
    <div className="App">
      <h1>Conditional Rendering Example</h1>
      <button onClick={toggleMessage}>
        {show ? "Hide Message" : "Show Message"}
      </button>
      {/* Conditionally render Message */}
      {show && <Message />}
    </div>
  );
}
export default App;
