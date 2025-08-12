
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import 'bootstrap-icons/font/bootstrap-icons.css';
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.bundle"
import './index.css'
import App from './App.jsx'

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>

 <App />

  </BrowserRouter>
);