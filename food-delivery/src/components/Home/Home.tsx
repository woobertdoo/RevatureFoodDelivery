import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Home = () => {
    const { user } = useAuth();

    return (
        <main>
            <h1>Welcome to Team 8's Food Delivery Application{user ? `, ${user.firstName}` : ''}</h1>
            <Link to="/restaurants">View Restaurants</Link>
            <br />
            <Link to="/login">Login</Link>
        </main>
    );
};

export default Home;
