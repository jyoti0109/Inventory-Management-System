// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


import React, { useState } from 'react';
import Products from './components/Products';
import Customers from './components/Customers';
import Orders from './components/Orders';
import './App.css';

function App() {
  const [tab, setTab] = useState('products');

  return (
    <div className="app">
      <header>
        <h1>📦 Inventory & Order Management</h1>
        <nav>
          <button onClick={() => setTab('products')} className={tab === 'products' ? 'active' : ''}>Products</button>
          <button onClick={() => setTab('customers')} className={tab === 'customers' ? 'active' : ''}>Customers</button>
          <button onClick={() => setTab('orders')} className={tab === 'orders' ? 'active' : ''}>Orders</button>
        </nav>
      </header>
      <main>
        {tab === 'products' && <Products />}
        {tab === 'customers' && <Customers />}
        {tab === 'orders' && <Orders />}
      </main>
    </div>
  );
}

export default App;