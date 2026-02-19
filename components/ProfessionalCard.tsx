
import React from 'react';
import { Professional } from '../types';

interface ProfessionalCardProps {
  professional: Professional;
  onBook: (id: string) => void;
}

export const ProfessionalCard: React.FC<ProfessionalCardProps> = ({ professional, onBook }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="flex p-5 gap-4">
        <img 
          src={professional.imageUrl} 
          alt={professional.name} 
          className="w-24 h-24 rounded-lg object-cover bg-slate-100"
        />
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-bold text-slate-900">{professional.name}</h3>
              <p className="text-sm font-medium text-blue-600">{professional.profession}</p>
              <p className="text-xs text-slate-500 mt-0.5">{professional.specialization} • {professional.experience} Years Exp</p>
            </div>
            <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded text-green-700 text-xs font-bold">
              <span>★</span> {professional.rating}
            </div>
          </div>
          
          <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            <span>{professional.city}</span>
            <span className="mx-1">•</span>
            <span>₹{professional.consultationFee} Consultation Fee</span>
          </div>
        </div>
      </div>
      
      <div className="px-5 pb-5 flex gap-3">
        <button 
          onClick={() => onBook(professional.id)}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors"
        >
          Book Appointment
        </button>
        <button className="px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold rounded-lg text-sm transition-colors">
          View Profile
        </button>
      </div>
    </div>
  );
};
