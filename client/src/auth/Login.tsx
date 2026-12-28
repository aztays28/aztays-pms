import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    localStorage.setItem('role', 'Admin');
    navigate('/dashboard');
  };

  return (
    <div className="login-wrapper">
      <div className="login-frame">
        <div className="login-left">
          <div className="brand">
            <div className="logo">◈</div>
            <div>
              <h2>PMS</h2>
              <span>Property Management System</span>
            </div>
          </div>

          <h1>Manage your properties smarter and easier</h1>

          <p className="description">
            All your bookings, check-ins, check-outs and property operations in one
            polished dashboard.
          </p>

          <div className="dashboard-preview">
            <div className="mini-card">
              <strong>Live overview</strong>
              <div className="stats">
                <span>
                  Properties <b>32</b>
                </span>
                <span>
                  Check-ins <b>18</b>
                </span>
                <span>
                  Bookings <b>128</b>
                </span>
              </div>
            </div>
          </div>

          <div className="features">
            <div>
              <div className="feature-icon">📅</div>
              <span>Calendar sync</span>
            </div>
            <div>
              <div className="feature-icon">🏠</div>
              <span>Property overview</span>
            </div>
            <div>
              <div className="feature-icon">📊</div>
              <span>Reports & analytics</span>
            </div>
          </div>
        </div>

        <div className="login-right">
          <div className="login-card">
            <div className="card-heading">
              <h1>Welcome back</h1>
              <p className="subtitle">Sign in to access your property management dashboard.</p>
            </div>

            <label>Email</label>
            <input placeholder="Enter your email" />

            <label>Password</label>
            <div className="password">
              <input type="password" placeholder="Enter your password" />
              <span>👁</span>
            </div>

            <button onClick={handleLogin}>Login</button>

            <p className="register">
              Don't have an account? <b>Register</b>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

          