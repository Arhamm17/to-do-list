import React from "react";

export default function Header(props) {
  const headerStyle = {
    backgroundColor: "#0a0a0a",
    color: "#00ffff",
    padding: "10px 0",
    textAlign: "center",
    boxShadow: "0 0 15px #00ffff55",
    borderBottom: "1px solid #111",
    fontFamily: "'Poppins', sans-serif",
  };

  const navStyle = {
    backgroundColor: "#0a0a0a",
    boxShadow: "0 0 15px #8000ff44",
    borderTop: "1px solid #111",
  };

  const linkStyle = {
    color: "#00ffff",
    textShadow: "0 0 8px #00ffff66",
    fontWeight: "500",
    margin: "0 8px",
    transition: "all 0.3s ease",
  };

  const activeLink = {
    ...linkStyle,
    color: "#ffffff",
    textShadow: "0 0 10px #00ffffaa",
  };

  const searchBtnStyle = {
    color: "#00ffff",
    border: "1px solid #00ffff",
    boxShadow: "0 0 5px #00ffff55",
    backgroundColor: "#0a0a0a",
    transition: "all 0.3s ease",
  };

  return (
    <header style={headerStyle}>
      <h1 style={{ textShadow: "0 0 10px #00ffff99" }}>📝 To-Do List</h1>

      <nav className="navbar navbar-expand-lg" style={navStyle}>
        <div className="container-fluid">
          <a
            className="navbar-brand"
            href="#"
            style={{ color: "#00ffff", textShadow: "0 0 8px #00ffff55" }}
          >
            {props.title}
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
            style={{
              border: "1px solid #00ffff55",
              boxShadow: "0 0 6px #00ffff44",
            }}
          >
            <span
              className="navbar-toggler-icon"
              style={{ filter: "invert(70%) drop-shadow(0 0 5px #00ffff)" }}
            ></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a
                  className="nav-link active"
                  aria-current="page"
                  href="/"
                  style={activeLink}
                >
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/about" style={linkStyle}>
                  About
                </a>
              </li>
            </ul>

            {props.searchbar ? (
              <form className="d-flex" role="search">
                <input
                  className="form-control me-2"
                  type="search"
                  placeholder="Search tasks..."
                  aria-label="Search"
                  style={{
                    backgroundColor: "#111",
                    color: "#fff",
                    border: "1px solid #00ffff44",
                    boxShadow: "0 0 5px #00ffff33",
                  }}
                />
                <button
                  className="btn"
                  type="submit"
                  style={searchBtnStyle}
                  onMouseOver={(e) =>
                    (e.target.style.backgroundColor = "#00ffff")
                  }
                  onMouseOut={(e) =>
                    (e.target.style.backgroundColor = "#0a0a0a")
                  }
                >
                  Search
                </button>
              </form>
            ) : (
              ""
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
