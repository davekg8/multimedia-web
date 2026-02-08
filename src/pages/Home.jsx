import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const Home = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const { data, error } = await supabase
        .from('departments')
        .select('*');
      
      if (error) throw error;
      setDepartments(data || []);
    } catch (error) {
      console.error('Error fetching departments:', error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8 text-center">Chargement...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold mb-4 text-indigo-900">Multimédia Showcase</h1>
        <p className="text-lg text-gray-600">Découvrez nos départements et modules</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {departments.map((dept) => (
          <Link 
            to={`/department/${dept.id}`} 
            key={dept.id} 
            className="group block bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100"
          >
            <div className="aspect-video bg-gray-200 relative overflow-hidden">
              {dept.cover ? (
                <img 
                  src={dept.cover} 
                  alt={dept.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  No Cover
                </div>
              )}
            </div>
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-2 group-hover:text-indigo-600 transition-colors">
                {dept.name}
              </h2>
              <p className="text-gray-500 line-clamp-2">
                {dept.lead || 'Aucune description disponible.'}
              </p>
            </div>
          </Link>
        ))}
      </div>
      
      {departments.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          Aucun département trouvé.
        </div>
      )}
    </div>
  );
};

export default Home;
