import { NavLink } from 'react-router-dom';
import forkKnifeLogo from './ForkKnifeLogo.png';
import './Navigation.css';

const Navigation = () => (
    <nav className="navigation" aria-label="Primary navigation">
        <div className="navigation-links">
            <NavLink
                className={({ isActive }) =>
                    isActive ? 'navigation-link active' : 'navigation-link'
                }
                to="/"
                end
            >
                Home
            </NavLink>
            <NavLink
                className={({ isActive }) =>
                    isActive ? 'navigation-link active' : 'navigation-link'
                }
                to="/login"
            >
                Login
            </NavLink>
        </div>
        <div className="navigation-account-space" aria-hidden="true">
            <img
                className="navigation-logo"
                src={forkKnifeLogo}
                alt=""
            />
        </div>
    </nav>
);

export default Navigation;
