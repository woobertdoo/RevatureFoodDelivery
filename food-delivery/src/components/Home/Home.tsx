import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Home.css';

const steps = [
    { word: 'Browse', title: 'Pick your dishes', text: 'Look through the menu and find what you feel like eating.' },
    { word: 'Order', title: 'Fill your cart', text: 'Log in, add your favourites and check out.' },
    { word: 'Enjoy', title: 'Sit down to eat', text: 'Your food comes to your door, ready for the table.' },
];

const Home = () => {
    const { user, logout } = useAuth();

    return (
        <main className="home">
            <div className="home-content">
                <h1>Welcome to Team 8&rsquo;s Food Delivery{user ? `, ${user.firstName}` : ''}</h1>
                <p className="home-intro">Fresh dishes, delivered from our kitchen to your table.</p>

                <div className="home-actions">
                    <Link className="home-button" to="/restaurants">View restaurants</Link>
                    {user ? (
                        <button type="button" className="home-button secondary" onClick={logout}>
                            Log out
                        </button>
                    ) : (
                        <Link className="home-button secondary" to="/login">Log in</Link>
                    )}
                </div>

                <ol className="home-grid">
                    {steps.map((step) => (
                        <li key={step.word}>
                            <div className="home-tile" aria-hidden="true">{step.word}</div>
                            <h2>{step.title}</h2>
                            <p>{step.text}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </main>
    );
};

export default Home;
