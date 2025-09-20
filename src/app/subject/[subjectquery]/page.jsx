'use client'; // This page uses hooks and state, so it must be a client component.

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  University, Globe, DollarSign, ArrowRight, GraduationCap, Search, BookCopy
} from 'lucide-react';
import Link from 'next/link';

// --- Shadcn UI Imports ---
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Navbar from '@/components/Home/Navbar';
import Footer from '@/components/Home/Footer';

// --- DUMMY DATA ---
// In a real app, you would fetch this data based on the `subjectquery` param.
const subjectPageData = {
  medicine: {
    subjectName: 'Medicine',
    description: 'Explore top-tier programs in medical sciences, from general practice to specialized fields of research and surgery.',
    heroImageUrl: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2341&q=80',
    stats: {
        programsAvailable: '600+',
        topFields: 'Surgery, Dentistry, Pharmacy',
    },
    programs: [
      { id: 1, name: 'General Medicine (MD)', degree: 'Doctorate', university: 'Johns Hopkins University', location: 'USA', cost: '$70,000/year', imageUrl: 'https://images.unsplash.com/photo-1629424113898-7569a55a15c7?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
      { id: 2, name: 'Dentistry (DDS)', degree: 'Doctorate', university: 'King\'s College London', location: 'UK', cost: '$55,000/year', imageUrl: 'https://images.unsplash.com/photo-1629425733943-e475355038a0?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
      { id: 3, name: 'Pharmacy (PharmD)', degree: 'Doctorate', university: 'Monash University', location: 'Australia', cost: '$40,000/year', imageUrl: 'https://images.unsplash.com/photo-1584515933487-779824d27929?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
      { id: 4, name: 'Nursing (BSN)', degree: 'Bachelor', university: 'University of Toronto', location: 'Canada', cost: '$30,000/year', imageUrl: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    ]
  },
  'computer-science': {
    subjectName: 'Computer Science',
    description: 'Dive into the world of algorithms, data structures, and software engineering with leading global programs.',
    heroImageUrl: 'https://images.unsplash.com/photo-1550439062-609e1531270e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stats: {
        programsAvailable: '1,250+',
        topFields: 'AI, Cybersecurity, Data Science',
    },
    programs: [
        { id: 1, name: 'Computer Science', degree: 'Bachelor', university: 'MIT', location: 'USA', cost: '$65,000/year', imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
        { id: 2, name: 'Data Science', degree: 'Master', university: 'University of Toronto', location: 'Canada', cost: '$48,000/year', imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
        { id: 3, name: 'Artificial Intelligence', degree: 'Ph.D.', university: 'ETH Zurich', location: 'Switzerland', cost: '$2,000/year', imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
        { id: 4, name: 'Cybersecurity', degree: 'Bachelor', university: 'Imperial College London', location: 'UK', cost: '$40,000/year', imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    ]
  }
};

// --- Reusable Program Card Component ---
const UniversityProgramCard = ({ program }) => {
  const { name, degree, university, location, cost, imageUrl } = program;
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group relative w-full h-[28rem] rounded-2xl overflow-hidden shadow-lg 
                 transition-all duration-300 hover:shadow-blue-500/30 hover:scale-[1.02]"
    >
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
        style={{ backgroundImage: `url(${imageUrl})` }}
        onError={(e) => { e.target.style.backgroundImage = `url('https://placehold.co/400x600/334155/FFFFFF?text=University')`; }}
      ></div>
      <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-black/90 via-black/60 to-transparent"></div>
      <div className="relative flex flex-col justify-end h-full p-6 text-white z-10">
        <div className="mb-4">
          <h3 className="text-2xl font-bold tracking-tight mb-2">{name}</h3>
          <div className="flex items-center gap-2 text-gray-300 mb-2"><University size={16} /><span>{university}</span></div>
          <div className="flex items-center gap-2 text-gray-300"><Globe size={16} /><span>{location}</span></div>
        </div>
        <div className="flex flex-wrap gap-2 mb-5 border-t border-white/20 pt-4">
            <div className="flex items-center gap-1.5 rounded-md bg-black/20 px-2 py-1 text-xs text-gray-200 backdrop-blur-sm border border-white/10"><GraduationCap size={14} /><span>{degree}</span></div>
            <div className="flex items-center gap-1.5 rounded-md bg-black/20 px-2 py-1 text-xs text-gray-200 backdrop-blur-sm border border-white/10"><DollarSign size={14} /><span>{cost}</span></div>
        </div>
        <Button asChild className="w-full transition-all duration-300 hover:gap-3 group-hover:bg-blue-500">
            <a href="#">
                View Program <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
        </Button>
      </div>
    </motion.div>
  );
};


// --- MAIN SUBJECT DETAILS PAGE COMPONENT ---
export default function SubjectDetailsPage({ params }) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const resolvedParams = React.use(params);
  const subjectQuery = resolvedParams.subjectquery || 'medicine';
  const subjectData = subjectPageData[subjectQuery] || subjectPageData.medicine; // Fallback to medicine data

  const filteredPrograms = useMemo(() => 
    subjectData.programs.filter(program => 
      program.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      program.university.toLowerCase().includes(searchTerm.toLowerCase())
    ), 
    [searchTerm, subjectData.programs]
  );

  return (
    <div className="">
    <Navbar/>
      {/* --- Hero Section (Adapted for Subjects) --- */}
      <header className="relative w-full h-[60vh] min-h-[400px] text-white ">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${subjectData.heroImageUrl})` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/10" />
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="font-semibold text-lg text-blue-300">Field of Study</p>
            <h1 className="text-4xl md:text-7xl font-black tracking-tight mt-2">
              {subjectData.subjectName}
            </h1>
            <p className="mt-4 text-lg text-gray-200 max-w-2xl">{subjectData.description}</p>
            <div className="mt-6 flex justify-center gap-4 text-sm">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
                <BookCopy size={16} /> {subjectData.stats.programsAvailable} Programs Available
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* --- Main Content --- */}
      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <h2 className="text-3xl font-bold text-foreground">Programs in {subjectData.subjectName}</h2>
          <div className="w-full md:w-auto md:max-w-xs relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              type="text"
              placeholder="Search a program"
              className="w-full h-12 pl-10 pr-4 text-base rounded-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredPrograms.map(program => (
              <UniversityProgramCard key={program.id} program={program} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredPrograms.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-xl font-semibold text-muted-foreground">No programs found.</h3>
            <p className="text-muted-foreground mt-2">Try adjusting your search term.</p>
          </div>
        )}
      </main>
      <Footer/>
    </div>
  );
}
