
import React, { useState, useMemo, useEffect } from 'react';
import { Profession, Professional, SearchFilters } from './types';
import { INITIAL_DATA, CITIES } from './constants';
import { ProfessionalCard } from './components/ProfessionalCard';
import { AdminDashboard } from './components/AdminDashboard';
import { getAiRecommendations } from './services/geminiService';

const App: React.FC = () => {
  const [professionals, setProfessionals] = useState<Professional[]>(INITIAL_DATA);
  const [view, setView] = useState<'home' | 'admin'>('home');
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    city: '',
    profession: 'All'
  });
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const filteredProfessionals = useMemo(() => {
    return professionals.filter(p => {
      const matchesQuery = !filters.query || 
        p.name.toLowerCase().includes(filters.query.toLowerCase()) ||
        p.specialization.toLowerCase().includes(filters.query.toLowerCase());
      const matchesCity = !filters.city || p.city === filters.city;
      const matchesProfession = filters.profession === 'All' || p.profession === filters.profession;
      
      return matchesQuery && matchesCity && matchesProfession;
    });
  }, [professionals, filters]);

  const handleAiConsult = async () => {
    if (!filters.query && filters.profession === 'All') return;
    setIsAiLoading(true);
    const query = filters.query || `Looking for ${filters.profession}`;
    const response = await getAiRecommendations(query, filteredProfessionals);
    setAiResponse(response || "Sorry, I couldn't find specific recommendations.");
    setIsAiLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-100">
              <span className="text-white font-black text-xl">F</span>
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">FinPro Consult</h1>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => setView('home')}
              className={`text-sm font-semibold ${view === 'home' ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}
            >
              Find Experts
            </button>
            <button className="text-sm font-semibold text-slate-600 hover:text-indigo-600">Tax Filing</button>
            <button className="text-sm font-semibold text-slate-600 hover:text-indigo-600">Legal Documents</button>
            <button className="text-sm font-semibold text-slate-600 hover:text-indigo-600">Wealth Management</button>
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setView(view === 'home' ? 'admin' : 'home')}
              className="text-sm font-medium text-slate-500 hover:text-slate-900 border px-3 py-1.5 rounded-md border-slate-200"
            >
              {view === 'home' ? 'Admin Portal' : 'User View'}
            </button>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
              Pro Login
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {view === 'home' ? (
          <>
            {/* Hero & Search Section */}
            <div className="bg-white border-b border-slate-100 pb-12 pt-8">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                  <h2 className="text-4xl font-extrabold text-slate-900 text-center mb-4 leading-tight">
                    Trusted Finance & Legal Professionals for Every Need.
                  </h2>
                  <p className="text-slate-500 text-center mb-10 text-lg">Connect with top-rated CAs, Advocates, and CFAs across India.</p>
                  
                  <div className="flex flex-col md:flex-row gap-2 bg-white p-2 rounded-2xl shadow-2xl border border-slate-100">
                    <div className="flex-1 flex items-center px-4 py-2 border-b md:border-b-0 md:border-r border-slate-100">
                      <svg className="w-5 h-5 text-slate-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                      <select 
                        className="w-full bg-transparent text-slate-700 font-medium focus:outline-none appearance-none"
                        value={filters.city}
                        onChange={(e) => setFilters(prev => ({ ...prev, city: e.target.value }))}
                      >
                        <option value="">All Cities (India)</option>
                        {CITIES.map(city => <option key={city} value={city}>{city}</option>)}
                      </select>
                    </div>
                    <div className="flex-[2] flex items-center px-4 py-2 border-b md:border-b-0 md:border-r border-slate-100">
                      <svg className="w-5 h-5 text-slate-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                      <input 
                        type="text" 
                        placeholder="Search Audit, GST Filing, Corporate Law, Tax Audit..."
                        className="w-full bg-transparent text-slate-700 font-medium focus:outline-none"
                        value={filters.query}
                        onChange={(e) => setFilters(prev => ({ ...prev, query: e.target.value }))}
                      />
                    </div>
                    <div className="flex-1 flex items-center px-4 py-2">
                      <select 
                        className="w-full bg-transparent text-slate-700 font-medium focus:outline-none appearance-none"
                        value={filters.profession}
                        onChange={(e) => setFilters(prev => ({ ...prev, profession: e.target.value as any }))}
                      >
                        <option value="All">All Categories</option>
                        {Object.values(Profession).map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    <span className="text-sm text-slate-500 mr-2">Quick help with:</span>
                    {['Income Tax Filing', 'GST Compliance', 'Startup Audit', 'Wealth Management', 'Corporate Law'].map(term => (
                      <button 
                        key={term}
                        onClick={() => setFilters(prev => ({ ...prev, query: term }))}
                        className="text-xs bg-slate-50 hover:bg-slate-100 text-indigo-700 px-3 py-1.5 rounded-full font-semibold border border-indigo-50 transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Results Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Left Sidebar Filters */}
                <div className="hidden lg:block space-y-8">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Engagement Type</h4>
                    <div className="space-y-3">
                      {['Virtual Consult', 'In-Person', 'Monthly Retainer'].map(item => (
                        <label key={item} className="flex items-center gap-3 cursor-pointer group">
                          <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                          <span className="text-sm text-slate-600 group-hover:text-slate-900 font-medium">{item}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Smart Match</h4>
                    <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl p-6 text-white shadow-xl shadow-indigo-100">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mb-4">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                      </div>
                      <p className="text-xs font-medium opacity-90 mb-2">Unsure who fits your specific case?</p>
                      <h5 className="font-bold text-lg mb-4">Let AI Suggest Experts</h5>
                      <button 
                        onClick={handleAiConsult}
                        disabled={isAiLoading}
                        className="w-full bg-white text-indigo-700 font-bold py-3 rounded-xl text-sm hover:bg-indigo-50 transition-all transform active:scale-95 disabled:opacity-50"
                      >
                        {isAiLoading ? (
                          <span className="flex items-center justify-center gap-2">
                            <svg className="animate-spin h-4 w-4 text-indigo-600" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                            Analyzing...
                          </span>
                        ) : 'Get AI Recommendation'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Main Results Area */}
                <div className="lg:col-span-3">
                  {aiResponse && (
                    <div className="mb-8 p-6 bg-indigo-50 border border-indigo-100 rounded-2xl relative shadow-sm">
                      <button 
                        onClick={() => setAiResponse(null)}
                        className="absolute top-4 right-4 text-indigo-400 hover:text-indigo-600 p-1"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
                      </button>
                      <div className="flex gap-4">
                        <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.989-2.386l-.548-.547z"/></svg>
                        </div>
                        <div>
                          <p className="text-sm font-bold text-indigo-900 mb-1">Expert Recommendations</p>
                          <p className="text-slate-700 text-sm leading-relaxed">{aiResponse}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                    <h3 className="text-xl font-bold text-slate-900">
                      {filteredProfessionals.length} Experts found in {filters.city || 'India'}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-slate-400">Sort by:</span>
                      <select className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                        <option>Recommended</option>
                        <option>Experience: High to Low</option>
                        <option>Fee: Low to High</option>
                        <option>Top Rated</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredProfessionals.length > 0 ? (
                      filteredProfessionals.map(pro => (
                        <ProfessionalCard 
                          key={pro.id} 
                          professional={pro} 
                          onBook={(id) => alert(`Booking consultation with ${pro.name}. Our executive will contact you for the schedule.`)} 
                        />
                      ))
                    ) : (
                      <div className="col-span-full py-24 text-center bg-white rounded-3xl border border-dashed border-slate-300">
                        <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                          <svg className="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 mb-2">We couldn't find a direct match</h4>
                        <p className="text-slate-500 max-w-sm mx-auto">Try broadening your search or switching to "All Categories" to see more options.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <AdminDashboard 
              professionals={professionals} 
              onAddProfessionals={(newOnes) => setProfessionals(prev => [...prev, ...newOnes])}
            />
          </div>
        )}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-16 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center">
                  <span className="text-white font-black">F</span>
                </div>
                <h5 className="text-white font-bold text-lg">FinPro Consult</h5>
              </div>
              <p className="text-sm leading-relaxed mb-6">India's leading platform for connecting businesses and individuals with certified financial and legal experts.</p>
              <div className="flex gap-4">
                 {/* Social icons placeholder */}
                 <div className="w-8 h-8 bg-slate-800 rounded-full hover:bg-indigo-600 transition-colors cursor-pointer"></div>
                 <div className="w-8 h-8 bg-slate-800 rounded-full hover:bg-indigo-600 transition-colors cursor-pointer"></div>
                 <div className="w-8 h-8 bg-slate-800 rounded-full hover:bg-indigo-600 transition-colors cursor-pointer"></div>
              </div>
            </div>
            <div>
              <h5 className="text-white font-bold mb-6">For Clients</h5>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Book Expert</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Tax Filing Tools</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Legal Templates</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Client Support</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-bold mb-6">For Experts</h5>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Join as Pro</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Management CRM</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Billing Software</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Expert Community</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-bold mb-6">Company</h5>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center text-xs">
            <p>© 2025 FinPro Consult Technologies. Empowering Financial & Legal Decisions. Made in India.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
