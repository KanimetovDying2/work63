import { Outlet, NavLink } from "react-router-dom";

const Layout = () => {
  return (
    <div className="app-container">
      <header>
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/new-post">New Post</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contacts">Contacts</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
