import React from 'react'
import { BrowserRouter } from "react-router-dom";
import { createRoot } from "react-dom/client";
import { Provider } from 'react-redux';
import { store } from './store/store';

import App from './App'

import './styles/index.css'

createRoot(document.getElementById('root')).render( 
  <React.StrictMode>
    <BrowserRouter>
        <Provider store={store}>
          <App />
        </Provider>
    </BrowserRouter>
  </React.StrictMode>
);
