import React, { useState } from 'react';

const ProfessionalSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    industry: '',
    location: '',
    experience: ''
  });

  // Sample professional data
  const professionals = [
    {
      id: 1,
      name: 'Dipshikha Basnet',
      title: 'Experience Ambassador',
      industry: 'Marketing',
      location: 'Lokanthali, Bhaktapur',
      experience: '1 year',
      skills: ['Digital Marketing', 'Brand Strategy'],
    },
    {
      id: 2,
      name: 'Shreejan Giri',
      title: 'Video game player',
      industry: 'Technology',
      location: 'Sankhamul, Baneshwor',
      experience: '10 years',
      skills: ['JavaScript', 'React', 'Node.js'],
    },
    {
       id: 3,
      name: 'Shiddharth Kharga',
      title: 'Model',
      industry: 'Modeling',
      location: 'Ekantakuna, Lalitpur',
      experience: '20 years',
      skills: ['Dancing', 'Modeling'],
    },
    {
      id: 4,
      name: 'Samyek Kansakar',
      title: 'Arko Hero',
      industry: 'Bollywood',
      location: 'Sitapaila, Swayambhu',
      experience: '20 years',
      skills: ['Acting', 'Singing', 'Dancing'],
    },
    {
      id: 5,
      name: 'Adip Shrestha',
      title: 'Hero',
      industry: 'Kollywood',
      location: 'Suryabinayak, Bhaktapur',
      experience: '20 years',
      skills: ['Acting', 'Singing', 'Dancing']
    },
     {
      id: 6,
      name: 'Zuha Nakamura',
      title: 'Idol',
      industry: 'K-Pop',
      location: 'Osaka, Japan',
      experience: '3 years',
      skills: ['Gymnastics', 'Singing', 'Dancing']
    }
  ];

  // Filter professionals based on search term and filters
  const filteredProfessionals = professionals.filter(professional => {
    const matchesSearch = professional.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         professional.title.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesIndustry = !filters.industry || professional.industry === filters.industry;
    const matchesLocation = !filters.location || professional.location === filters.location;
    const matchesExperience = !filters.experience || professional.experience === filters.experience;

    return matchesSearch && matchesIndustry && matchesLocation && matchesExperience;
  });

  // Get unique values for filters
  const industries = [...new Set(professionals.map(p => p.industry))];
  const locations = [...new Set(professionals.map(p => p.location))];
  const experiences = [...new Set(professionals.map(p => p.experience))];

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilters({
      industry: '',
      location: '',
      experience: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-indigo-800 text-white shadow-md">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold">ProSearch</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Search Section */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Find Qualified Professionals</h2>
          <p className="text-gray-600 mb-6">Search by name, title, or filter by specific criteria</p>
          
          {/* Search Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <input
              type="text"
              placeholder="Search by name or profession..."
              className="flex-grow px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg transition duration-200">
              Search
            </button>
          </div>
          
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={filters.industry}
              onChange={(e) => handleFilterChange('industry', e.target.value)}
            >
              <option value="">All Industries</option>
              {industries.map(industry => (
                <option key={industry} value={industry}>{industry}</option>
              ))}
            </select>

            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={filters.location}
              onChange={(e) => handleFilterChange('location', e.target.value)}
            >
              <option value="">All Locations</option>
              {locations.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>

            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={filters.experience}
              onChange={(e) => handleFilterChange('experience', e.target.value)}
            >
              <option value="">All Experience Levels</option>
              {experiences.map(experience => (
                <option key={experience} value={experience}>{experience}</option>
              ))}
            </select>

            <button 
              onClick={clearFilters}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg transition duration-200"
            >
              Clear Filters
            </button>
          </div>
        </section>

        {/* Results Section */}
        <section>
          <h3 className="text-xl font-semibold text-gray-700 mb-4">
            {filteredProfessionals.length} {filteredProfessionals.length === 1 ? 'Professional' : 'Professionals'} Found
          </h3>

          {filteredProfessionals.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
              No professionals match your search criteria. Try adjusting your filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProfessionals.map(professional => (
                <div key={professional.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-200">
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h4 className="text-xl font-bold text-gray-800">{professional.name}</h4>
                      {professional.verified && (
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                          Verified
                        </span>
                      )}
                    </div>
                    
                    <p className="text-indigo-600 font-medium mb-2">{professional.title}</p>
                    <p className="text-gray-600 text-sm mb-3">{professional.location}</p>
                    <p className="text-gray-500 text-sm mb-4">{professional.experience} experience</p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {professional.skills.map(skill => (
                        <span key={skill} className="bg-gray-100 text-gray-800 text-xs px-3 py-1 rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex gap-3">
                      <button className="flex-1 bg-indigo-100 text-indigo-700 hover:bg-indigo-200 px-4 py-2 rounded-lg text-sm font-medium transition duration-200">
                        View Profile
                      </button>
                      <button className="flex-1 bg-indigo-600 text-white hover:bg-indigo-700 px-4 py-2 rounded-lg text-sm font-medium transition duration-200">
                        Contact
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} ProSearch. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default ProfessionalSearch;

// import './homepage.css';
// import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { users } from '../../shared/config/api';

// interface User {
//     _id: string;
//     username: string;
//     email: string;
// }

// function Homepage() {
//     const [userList, setUserList] = useState<User[]>([]);
//     const navigate = useNavigate();

//     useEffect(() => {
//         users()
//             .then((res) => {
//                 setUserList(res.data.users || []);
//             })
//             .catch((err) => {
//                 console.error("Error fetching users:", err);
//             });
//     }, []);

//     const logout = () => {
//         localStorage.clear();
//         navigate('/');
//     };

//     return (
//         <div className="home-wrapper">
//             <header className="header">
//                 <h1 className="logo">User Dashboard</h1>
//                 <button onClick={logout} className="logout-button">Logout</button>
//             </header>

//             <main className="main-content">
//                 <h2>All Users</h2>
//                 <div className="user-list">
//                     {userList.length > 0 ? (
//                         userList.map((user) => (
//                             <div key={user._id} className="user-card">
//                                 <p><strong>Username:</strong> {user.username}</p>
//                                 <p><strong>Email:</strong> {user.email}</p>
//                             </div>
//                         ))
//                     ) : (
//                         <p>No users found.</p>
//                     )}
//                 </div>
//             </main>
//         </div>
//     );
// }

// export default Homepage;
