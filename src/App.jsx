import { useState, useEffect } from 'react';
import { db } from './firebase';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import './index.css';

function App() {
  const [cityName, setCityName] = useState('');
  const [population, setPopulation] = useState('');
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState('');

  // Fetch cities from Firestore
  const fetchCities = async () => {
    try {
      setLoading(true);
      const citiesCollection = collection(db, 'cities');
      const citySnapshot = await getDocs(citiesCollection);
      const cityList = citySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setCities(cityList);
    } catch (error) {
      console.error('Error fetching cities:', error);
    } finally {
      setLoading(false);
    }
  };

  // Load cities on component mount
  useEffect(() => {
    fetchCities();
  }, []);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!cityName.trim() || !population.trim()) {
      alert('Please fill in all fields!');
      return;
    }

    try {
      // Add city to Firestore
      await addDoc(collection(db, 'cities'), {
        name: cityName,
        population: parseInt(population),
        timestamp: new Date().toISOString()
      });

      // Show success message
      setSuccessMessage('✅ City added successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);

      // Clear form
      setCityName('');
      setPopulation('');

      // Refresh cities list
      fetchCities();
    } catch (error) {
      console.error('Error adding city:', error);
      alert('Error adding city. Please try again.');
    }
  };

  // Handle delete city
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this city?')) {
      try {
        await deleteDoc(doc(db, 'cities', id));
        fetchCities();
      } catch (error) {
        console.error('Error deleting city:', error);
        alert('Error deleting city. Please try again.');
      }
    }
  };

  // Format population with commas
  const formatPopulation = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <h1>🌍 City Population Tracker</h1>
        <p>Track and manage city populations with Firebase</p>
      </header>

      {/* Form Section */}
      <section className="form-section">
        <h2>Add New City</h2>
        {successMessage && (
          <div className="success-message">{successMessage}</div>
        )}
        <form className="city-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="cityName">City Name</label>
            <input
              type="text"
              id="cityName"
              value={cityName}
              onChange={(e) => setCityName(e.target.value)}
              placeholder="Enter city name (e.g., Mumbai)"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="population">Population</label>
            <input
              type="number"
              id="population"
              value={population}
              onChange={(e) => setPopulation(e.target.value)}
              placeholder="Enter population (e.g., 20000000)"
              required
              min="1"
            />
          </div>

          <button type="submit" className="submit-btn">
            Add City
          </button>
        </form>
      </section>

      {/* Cities List Section */}
      <section className="cities-section">
        <h2>Saved Cities ({cities.length})</h2>

        {loading ? (
          <div className="loading">Loading cities</div>
        ) : cities.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🏙️</div>
            <p>No cities added yet. Add your first city above!</p>
          </div>
        ) : (
          <div className="cities-grid">
            {cities.map((city, index) => (
              <div
                key={city.id}
                className="city-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="city-name">{city.name}</h3>
                <div className="city-population">
                  Population:
                  <span className="population-number">
                    {formatPopulation(city.population)}
                  </span>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(city.id)}
                >
                  🗑️ Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default App;
