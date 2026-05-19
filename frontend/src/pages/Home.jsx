import { useEffect, useState } from "react";
import { getUsers } from "../services/api";

function Home() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>
        sistemas distribuidos
      </h1>

      <p style={styles.subtitle}>
        Usuarios obtenidos desde Express API
      </p>

      <div style={styles.grid}>
        {users.map((user) => (
          <div key={user.id} style={styles.card}>
            <h2>{user.name}</h2>
            <p>ID: {user.id}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    background: "#f3f4f6",
    minHeight: "100vh"
  },

  title: {
    textAlign: "center",
    color: "#111827"
  },

  subtitle: {
    textAlign: "center",
    color: "#6b7280",
    marginBottom: "40px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px"
  },

  card: {
    background: "white",
    padding: "25px",
    borderRadius: "15px",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
    transition: "0.3s"
  }
};

export default Home;