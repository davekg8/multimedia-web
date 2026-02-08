import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const DepartmentDetail = () => {
  const { id } = useParams();
  const [department, setDepartment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDepartment();
  }, [id]);

  const fetchDepartment = async () => {
    try {
      const { data, error } = await supabase
        .from('departments')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) throw error;
      setDepartment(data);
    } catch (error) {
      console.error('Error fetching department:', error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8 text-center">Chargement...</div>;
  if (!department) return <div className="p-8 text-center">Département non trouvé.</div>;

  return (
    <div className="bg-white min-h-screen">
      {/* Cover */}
      <div className="h-64 md:h-96 w-full relative bg-gray-900">
        {department.cover && (
          <img 
            src={department.cover} 
            alt={department.name} 
            className="w-full h-full object-cover opacity-80" 
          />
        )}
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white shadow-black drop-shadow-lg">
            {department.name}
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Link to="/" className="text-indigo-600 hover:underline mb-6 inline-block">
          &larr; Retour
        </Link>

        {/* Lead / Description */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-xl text-gray-700 leading-relaxed">
            {department.lead}
          </p>
        </div>

        {/* Gallery */}
        {department.gallery && department.gallery.length > 0 && (
          <div className="mt-12">
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Galerie</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {department.gallery.map((imgUrl, index) => (
                <div key={index} className="rounded-lg overflow-hidden h-64 bg-gray-100">
                  <img 
                    src={imgUrl} 
                    alt={`Gallery ${index + 1}`} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" 
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DepartmentDetail;
