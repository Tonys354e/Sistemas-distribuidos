function Navbar() {
  return (
    <nav style={styles.nav}>
      <h1 style={styles.logo}>RESTAPI-NODE 🚀</h1>

      <ul style={styles.menu}>
        <li>Inicio</li>
        <li>Usuarios</li>
        <li>Acerca</li>
      </ul>
    </nav>
  );
}

const styles = {
  nav: {
    background: "#111827",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
    boxShadow: "0px 2px 10px rgba(0,0,0,0.2)"
  },

  logo: {
    margin: 0
  },

  menu: {
    display: "flex",
    gap: "20px",
    listStyle: "none",
    margin: 0
  }
};

export default Navbar;