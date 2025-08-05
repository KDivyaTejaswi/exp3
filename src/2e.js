import React from 'react';
function App() {
 const name = "Subbu";
 const course = " ML";
 const greeting = `Hello, my name is ${name} and I am studying ${course}.We are learning FSD-II  `;
return (
 <div className="App">
 <h1>Displaying Text Using String Literals</h1>
 <p>{greeting}</p>
 </div>
 );
}
export default App;
