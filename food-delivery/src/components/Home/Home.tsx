import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Home = () => {
    const { user } = useAuth();

    return (
        <main>
            <h1>Welcome{user ? `, ${user.firstName}` : ''}</h1>
            <Link to="/restaurants">View Restaurants</Link>
        </main>
    );
};

export default Home;
