import React from 'react'
import ReactDOM from 'react-dom'
import { BrowserRouter } from "react-router-dom";
import { createRoot } from "react-dom/client";
import { Provider } from 'react-redux';
import { store } from './store/store';
// import { AppProvider } from './store';

import App from './App'

import './styles/index.css'

createRoot(document.getElementById('root')).render( 
  <React.StrictMode>
    <BrowserRouter>
      {/* <AppProvider> */}
        <Provider store={store}>
          <App />
        </Provider>
      {/* </AppProvider> */}
    </BrowserRouter>
  </React.StrictMode>
);
