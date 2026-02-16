
import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom';
import Login from './Login.jsx';
import Register from "./Register.jsx";
import Dashboard from './Dashboard.jsx';
import Explorer from './Explorer.jsx';
import Layout from './Layout.jsx';

const Private = ({children}) => localStorage.getItem("token") ? children : <Navigate to="/login"/>

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/"
          element={
            <Private>
              <Layout>
                <Dashboard />
              </Layout>
            </Private>
          }
        />

        <Route
          path="/explorer"
          element={
            <Private>
              <Layout>
                <Explorer />
              </Layout>
            </Private>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}
