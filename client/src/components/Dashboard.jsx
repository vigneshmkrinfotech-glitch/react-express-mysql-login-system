
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem('user') || '{}'
    );

    const firstName = user.fullname
        ? user.fullname.split(' ')[0]
        : 'User';

    function handleLogout() {
        localStorage.removeItem('user');
        navigate('/login');
    }

    return (
        <div className="dash-layout">

            {/* Sidebar */}
            <aside className="dash-sidebar">
                <div className="brand">
    <div className="brand-logo">M</div>
    <span>MKR <strong>INFOTECH</strong></span>
</div>

                <p className="sidebar-label">WORKSPACE</p>

                <div className="nav-item selected">
                    <span>◈</span> Overview
                </div>

                <div className="nav-item">
                    <span>▤</span> My Profile
                </div>

                <div className="nav-item">
                    <span>◉</span> Account
                </div>

                <div className="sidebar-bottom">
                    <div className="sidebar-user">
                        <div className="user-avatar">
                            {firstName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <strong>{user.fullname || 'User'}</strong>
                            <small>Personal Account</small>
                        </div>
                    </div>

                    <button
                        className="sidebar-logout"
                        onClick={handleLogout}
                    >
                        ↪ Sign out
                    </button>
                </div>
            </aside>

            {/* Main */}
            <main className="dash-main">

                <header className="dash-header">
                    <div>
                        <p className="eyebrow">YOUR WORKSPACE</p>
                        <h2>Overview</h2>
                    </div>

                    <div className="header-right">
                        <span className="online-dot"></span>
                        <span>Signed in</span>
                        <div className="header-avatar">
                            {firstName.charAt(0).toUpperCase()}
                        </div>
                    </div>
                </header>

                {/* Hero */}
                <section className="hero-panel">
                    <div className="hero-content">
                        <span className="hero-tag">
                            ✦ PERSONAL DASHBOARD
                        </span>

                        <h1>
                            Welcome back,<br />
                            <span>{firstName}.</span>
                        </h1>

                        <p>
                            Everything you need, all in one place.
                            Manage your account and explore your workspace.
                        </p>
                    </div>

                    <div className="hero-decoration">
                        <div className="orbit orbit-one"></div>
                        <div className="orbit orbit-two"></div>
                        <div className="orbit-core">M</div>
                    </div>
                </section>

                {/* Cards */}
                <section className="overview-section">
                    <div className="section-title">
                        <div>
                            <h3>Your overview</h3>
                            <p>A quick look at your account</p>
                        </div>
                    </div>

                    <div className="overview-grid">

                        <div className="overview-card">
                            <div className="card-top">
                                <span className="card-icon purple-icon">♙</span>
                                <span className="card-caption">PROFILE</span>
                            </div>
                            <h2>{user.fullname || 'User'}</h2>
                            <p>Your registered name</p>
                        </div>

                        <div className="overview-card">
                            <div className="card-top">
                                <span className="card-icon blue-icon">◈</span>
                                <span className="card-caption">USERNAME</span>
                            </div>
                            <h2>{user.username || '-'}</h2>
                            <p>Your account identity</p>
                        </div>

                        <div className="overview-card">
                            <div className="card-top">
                                <span className="card-icon green-icon">✓</span>
                                <span className="card-caption">ACCESS</span>
                            </div>
                            <h2>Active</h2>
                            <p>You are signed in</p>
                        </div>

                    </div>
                </section>

                {/* Account details */}
                <section className="details-grid">

                    <div className="details-panel">
                        <div className="panel-heading">
                            <div>
                                <h3>Account details</h3>
                                <p>Your registered information</p>
                            </div>
                            <span className="panel-symbol">⌘</span>
                        </div>

                        <div className="detail-row">
                            <span>Full name</span>
                            <strong>{user.fullname || '-'}</strong>
                        </div>

                        <div className="detail-row">
                            <span>Username</span>
                            <strong>{user.username || '-'}</strong>
                        </div>

                        <div className="detail-row">
                            <span>Email address</span>
                            <strong>{user.email || '-'}</strong>
                        </div>
                    </div>

                    <div className="welcome-panel">
                        <div className="welcome-symbol">✦</div>
                        <h3>Your journey starts here.</h3>
                        <p>
                            Your account is ready. Explore your
                            workspace and manage your personal details.
                        </p>

                        <button onClick={handleLogout}>
                            Logout <span>↗</span>
                        </button>
                    </div>

                </section>

                <footer className="dash-footer">
                    <span>© 2026 MKR INFOTECH</span>
                    <span>Designed for a better workspace.</span>
                </footer>

            </main>
        </div>
    );
}

export default Dashboard;

