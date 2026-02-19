
import React, { useState } from 'react';
import { Professional, Profession } from '../types';
import { parseCsvData } from '../services/geminiService';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface AdminDashboardProps {
  professionals: Professional[];
  onAddProfessionals: (newOnes: Professional[]) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ professionals, onAddProfessionals }) => {
  const [isUploading, setIsUploading] = useState(false);

  const downloadTemplate = () => {
    const headers = "name,profession,specialization,experience,city,fee,bio,contact";
    const sampleData = "\nRahul Verma,Chartered Accountant (CA),Corporate Audit,12,Mumbai,2500,Experienced CA for MNCs,9900990099";
    const blob = new Blob([headers + sampleData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', 'pro_consult_finance_template.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const parsed = parseCsvData(text);
      
      const newPros: Professional[] = parsed.map((p: any, index) => ({
        id: `bulk-${Date.now()}-${index}`,
        name: p.name || 'Unknown Professional',
        profession: (p.profession as Profession) || Profession.CA,
        specialization: p.specialization || 'Consultant',
        experience: parseInt(p.experience) || 0,
        city: p.city || 'India',
        rating: 4.0,
        reviewsCount: 0,
        consultationFee: parseInt(p.fee) || 500,
        imageUrl: `https://picsum.photos/seed/${index}/400/400`,
        bio: p.bio || 'Finance professional.',
        availability: 'Contact for details',
        contact: p.contact || 'N/A'
      }));

      onAddProfessionals(newPros);
      setIsUploading(false);
      alert(`${newPros.length} Professionals added successfully!`);
      e.target.value = ''; // Reset input
    };
    reader.readAsText(file);
  };

  const professionData = Object.values(Profession).map(prof => ({
    name: prof.split('(')[0].trim(),
    count: professionals.filter(p => p.profession === prof).length
  }));

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#f43f5e'];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Finance Backend Portal</h2>
          <p className="text-slate-500">Manage financial and legal expert database</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button 
            onClick={downloadTemplate}
            className="flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2 rounded-lg font-medium transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
            Download Template
          </button>
          <label className="cursor-pointer flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
            {isUploading ? 'Processing...' : 'Bulk Upload (CSV)'}
            <input 
              type="file" 
              accept=".csv" 
              onChange={handleFileUpload} 
              className="hidden"
            />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Experts</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">{professionals.length}</p>
        </div>
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Professional Hubs</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">{new Set(professionals.map(p => p.city)).size}</p>
        </div>
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Satisfaction Rate</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">
            {(professionals.reduce((acc, p) => acc + p.rating, 0) / professionals.length || 0).toFixed(1)} <span className="text-lg text-slate-400 font-normal">/ 5.0</span>
          </p>
        </div>
      </div>

      <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
        <h3 className="text-sm font-semibold text-slate-700 mb-6">Expert Distribution by Sector</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={professionData}>
              <XAxis dataKey="name" fontSize={10} interval={0} tick={{fill: '#64748b'}} />
              <YAxis tick={{fill: '#64748b'}} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {professionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-8 p-4 bg-amber-50 rounded-lg border border-amber-100">
        <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-2">Notice for Upload</h4>
        <p className="text-xs text-amber-700">
          Please ensure all professional categories match the supported types: 
          {Object.values(Profession).join(', ')}. Incorrect categories will default to "Chartered Accountant (CA)".
        </p>
      </div>
    </div>
  );
};
