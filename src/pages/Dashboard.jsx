function Dashboard() {
  return (
    <div className="page">
      <h1>Dashboard</h1>
      <p>Welcome to your dashboard.</p>

      <div className="grid">
        <div className="card">
          <h2>Users</h2>
          <p>1,250</p>
        </div>

        <div className="card">
          <h2>Orders</h2>
          <p>540</p>
        </div>

        <div className="card">
          <h2>Revenue</h2>
          <p>$12,500</p>
        </div>

        <div className="card">
          <h2>Projects</h2>
          <p>18 Active</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard