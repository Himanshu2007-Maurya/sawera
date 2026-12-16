
import { Link, Outlet } from 'react-router-dom'

function PortalLayout() {
  return (
    <div>
      <header style={{
        padding: '18px 30px',
        backgroundColor: '#174D35',
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '15px'
      }}>
        <Link
          to="/"
          style={{
            color: 'white',
            textDecoration: 'none',
            fontSize: '24px',
            fontWeight: 'bold'
          }}
        >
          🌱 SAWERA
        </Link>

        <nav style={{
          display: 'flex',
          gap: '20px',
          flexWrap: 'wrap'
        }}>
          <Link to="/farmer" style={navStyle}>Farmer</Link>
          <Link to="/contractor" style={navStyle}>Contractor</Link>
          <Link to="/buyer" style={navStyle}>Buyer</Link>
          <Link to="/fire-department" style={navStyle}>Fire Department</Link>
          <Link to="/admin" style={navStyle}>Admin</Link>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  )
}

const navStyle = {
  color: 'white',
  textDecoration: 'none',
  fontSize: '15px'
}

export default PortalLayout
