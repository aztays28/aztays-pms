import { BrowserRouter, Routes, Route, Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useState } from "react";
import Login from './auth/Login';
import Dashboard from './pages/Dashboard';
import Calendar from './pages/Calendar';
import ManageProperties from './pages/Properties';
import AddProperty from './pages/AddProperties';
import CreateBooking from './pages/CreateBooking';
import RegisterUser from './pages/RegisterUser';


function AppWrapper() {

  const location = useLocation();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(true);

  const role = localStorage.getItem("role");

  const loggedIn = !!role;


  const handleLogout = () => {

    localStorage.removeItem("role");

    navigate("/login");

  };



  const navItems = [

    {
      label: "Dashboard",
      path: "/dashboard",
      icon: "bi-grid"
    },


    {
      label: "Calendar",
      path: "/calendar",
      icon: "bi-calendar3"
    },


    {
      label: "Manage Properties",
      path: "/properties",
      icon: "bi-building"
    },


    ...(role === "Admin"
      ?

      [

        {
          label: "Create Booking",
          path: "/create-booking",
          icon: "bi-calendar-plus"
        },


        {
          label: "Register User",
          path: "/register-user",
          icon: "bi-person-plus"
        }

      ]

      :

      [])

  ];



  return (

    <div className="layout">


      {loggedIn && (


        <aside
          className={
            sidebarOpen
              ? "sidebar open"
              : "sidebar collapsed"
          }
        >



          <div className="sidebar-brand">

            <div className="brand-top">
              <button
                className="sidebar-toggle"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <i className="bi bi-list"></i>
              </button>

              <div className="brand-row">
                {sidebarOpen && <h1>AZtays</h1>}
              </div>
            </div>

          </div>





          {/* MENU */}


          {navItems.map((item) => (

            <Link
              key={item.path}
              to={item.path}
            >


              <i className={`bi ${item.icon}`}></i>



              {sidebarOpen && (

                <h3>
                  {item.label}
                </h3>

              )}



            </Link>


          ))}






          {/* LOGOUT */}


          <button
            className="sidebar-logout"
            type="button"
            onClick={handleLogout}
          >


            <i className="bi bi-box-arrow-right"></i>



            {sidebarOpen && (

              <span>
                Logout
              </span>

            )}



          </button>




        </aside>


      )}






      <main>


        <Routes>


          <Route
            path="/"
            element={
              loggedIn
                ? <Navigate to="/dashboard" replace />
                : <Login />
            }
          />


          <Route
            path="/login"
            element={
              loggedIn
                ? <Navigate to="/dashboard" replace />
                : <Login />
            }
          />



          <Route
            path="/dashboard"
            element={
              loggedIn
                ? <Dashboard />
                : <Navigate to="/login" />
            }
          />



          <Route
            path="/calendar"
            element={
              loggedIn
                ? <Calendar />
                : <Navigate to="/login" />
            }
          />



          <Route
            path="/properties"
            element={
              loggedIn
                ? <ManageProperties />
                : <Navigate to="/login" />
            }
          />



          <Route
            path="/add-property"
            element={
              loggedIn
                ? <AddProperty />
                : <Navigate to="/login" />
            }
          />



          <Route
            path="/create-booking"
            element={
              loggedIn
                ? <CreateBooking />
                : <Navigate to="/login" />
            }
          />


          <Route
            path="/register-user"
            element={
              loggedIn
                ? <RegisterUser />
                : <Navigate to="/login" />
            }
          />


        </Routes>


      </main>



    </div>

  );

}



export default function App() {


  return (

    <BrowserRouter>

      <AppWrapper />

    </BrowserRouter>

  );

}