import React from 'react';
import ReactDOM from 'react-dom/client'; // Asegúrate de importar desde 'react-dom/client'
import './index.css';  // Estilos globales
import 'bootstrap/dist/css/bootstrap.min.css';  // Estilos de Bootstrap
import App from './App';
import reportWebVitals from './reportWebVitals';

// Crear el contenedor de la raíz usando createRoot
const root = ReactDOM.createRoot(document.getElementById('root'));

// Usar root.render para renderizar la aplicación
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Si quieres medir el rendimiento en tu app, puedes pasar una función
reportWebVitals();

