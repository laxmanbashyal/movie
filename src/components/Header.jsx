import { Link } from "react-router-dom";

function Header() {
  return (
    <header style={styles.header}>
      <div style={styles.headerContainer}>
        <h1 style={styles.logo}>🎬 MovieDB</h1>
        <p style={styles.tagline}>Discover Amazing Films</p>
      </div>
    </header>
  );
}

const styles = {
  header: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    padding: "30px 0",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    marginBottom: "40px",
  },
  headerContainer: {
    maxWidth: "1200px",
    margin: "0 auto",
    paddingLeft: "20px",
    paddingRight: "20px",
  },
  logo: {
    margin: "0 0 5px 0",
    fontSize: "32px",
    fontWeight: "700",
  },
  tagline: {
    margin: "0",
    fontSize: "14px",
    opacity: "0.9",
    fontWeight: "300",
  },
};

export default Header;
