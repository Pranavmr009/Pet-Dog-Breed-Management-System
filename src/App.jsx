import { useState, useEffect } from 'react';
import axios from 'axios';
import BreedCard from './components/BreedCard';
import Header from './components/Header';
import ErrorMessage from './components/ErrorMessage';

function App() {
  const [breeds, setBreeds] = useState([]);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchBreeds();
  }, []);

  const fetchBreeds = async () => {
    try {
      setError(null);
      console.log('Fetching dog breeds using Axios...');
      const response = await axios.get('https://dogapi.dog/api/v2/breeds');
      
      console.log('DOG BREED INFORMATION DEMONSTRATION');
      console.log('Total breeds fetched:', response.data.data.length);
      
      response.data.data.slice(0, 5).forEach((breed, index) => {
        const { attributes } = breed;
        console.log(`\n--- Breed ${index + 1}: ${attributes.name} ---`);
        console.log('Name:', attributes.name);
        console.log('Description:', attributes.description || 'No description available');
        console.log('Lifespan:', attributes.life ? `${attributes.life.min}-${attributes.life.max} years` : 'Not specified');
        console.log('Male Weight:', attributes.male_weight ? `${attributes.male_weight.min}-${attributes.male_weight.max} kg` : 'Not specified');
        console.log('Female Weight:', attributes.female_weight ? `${attributes.female_weight.min}-${attributes.female_weight.max} kg` : 'Not specified');
        console.log('Hypoallergenic:', attributes.hypoallergenic ? 'Yes' : 'No');
      });
      
      setBreeds(response.data.data);
    } catch (err) {
      console.error('Axios Error:', err);
      setError('Failed to fetch dog breeds. Please try again later.');
    }
  };

  const filteredBreeds = breeds.filter(breed =>
    breed.attributes.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRetry = () => {
    fetchBreeds();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto mb-8">
          <input
            type="text"
            placeholder="Search for dog breeds..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
          />
        </div>


        {error && <ErrorMessage message={error} onRetry={handleRetry} />}

        {!error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBreeds.length > 0 ? (
              filteredBreeds.map((breed) => (
                <BreedCard key={breed.id} breed={breed} />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <div className="text-gray-500 text-lg">
                  {searchTerm ? 'No breeds found matching your search.' : 'No breeds available.'}
                </div>
              </div>
            )}
          </div>
        )}

        {!error && filteredBreeds.length > 0 && (
          <div className="text-center mt-8 text-gray-600">
            Showing {filteredBreeds.length} of {breeds.length} breeds
          </div>
        )}
      </main>
    </div>
  );
}

export default App
