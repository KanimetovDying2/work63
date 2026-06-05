import { Outlet, NavLink } from "react-router-dom";

const Layout = () => {
  return (
    <div className="app-container">
      <header>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
          <div className="container">
            <NavLink className="navbar-brand font-weight-bold" to="/">
              MyBlog
            </NavLink>
            <div className="navbar-nav ms-auto">
              <NavLink className="nav-link mx-2" to="/">
                Home
              </NavLink>
              <NavLink className="nav-link mx-2" to="/new-post">
                New Post
              </NavLink>
              <NavLink className="nav-link mx-2" to="/about">
                About
              </NavLink>
              <NavLink className="nav-link mx-2" to="/contacts">
                Contacts
              </NavLink>
            </div>
          </div>
        </nav>
      </header>
      <main className="container mt-4 mb-5">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
