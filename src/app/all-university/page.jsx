'use client'; // This page uses hooks and state, so it must be a client component.

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { School, ArrowRight, Search, MapPin } from 'lucide-react';
import Link from 'next/link';


import Navbar from '@/components/Home/Navbar';
import Footer from '@/components/Home/Footer';


// --- Shadcn UI Imports ---
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

// --- DUMMY DATA ---
// This would be replaced by the data fetched from your new Convex query.
const allUniversitiesData = [
  { name: 'Harvard University', location: 'Cambridge, USA', programCount: 350, imageUrl: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80', href: '/university/harvard' },
  { name: 'University of Oxford', location: 'Oxford, UK', programCount: 400, imageUrl: 'https://images.unsplash.com/photo-1664575602554-2087b04935a5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', href: '/university/oxford' },
  { name: 'ETH Zurich', location: 'Zürich, Switzerland', programCount: 120, imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', href: '/university/eth-zurich' },
  { name: 'University of Toronto', location: 'Toronto, Canada', programCount: 700, imageUrl: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?q=80&w=1965&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', href: '/university/toronto' },
  { name: 'National University of Singapore', location: 'Singapore', programCount: 300, imageUrl: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?q=80&w=1965&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', href: '/university/nus' },
  { name: 'University of Sydney', location: 'Sydney, Australia', programCount: 450, imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', href: '/university/sydney' },
  { name: 'MIT', location: 'Cambridge, USA', programCount: 280, imageUrl: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', href: '/university/mit' },
  { name: 'Stanford University', location: 'Stanford, USA', programCount: 310, imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format=fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', href: '/university/stanford' },
];

// --- Reusable University Card Component ---
const UniversityCard = ({ name, location, programCount, imageUrl, href }) => (
  <motion.div
    layout
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    transition={{ duration: 0.3, ease: "easeOut" }}
    className="group relative w-full h-80 rounded-2xl overflow-hidden shadow-lg"
  >
    <Link href={href} passHref>
      <div className="absolute inset-0 w-full h-full cursor-pointer">
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-110"
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
        <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="relative flex flex-col justify-between h-full p-6 text-white z-10">
          <div className="flex justify-end">
            <div className="flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-xs text-white backdrop-blur-sm border border-white/10">
              <School size={14} />
              <span>{programCount.toLocaleString()}+ Programs</span>
            </div>
          </div>
          <div className="transform transition-transform duration-300 group-hover:-translate-y-2">
            <h3 className="text-2xl font-bold tracking-tight">{name}</h3>
            <p className="flex items-center gap-2 text-sm text-gray-300 mt-1">
                <MapPin size={14} /> {location}
            </p>
            <div className="flex items-center gap-2 mt-2 text-blue-300 font-semibold transition-all duration-300 
                          opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0">
              <span>View Details</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </div>
      </div>
    </Link>
  </motion.div>
);


// --- MAIN ALL UNIVERSITIES PAGE COMPONENT ---
export default function AllUniversitiesPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUniversities = useMemo(() => 
    allUniversitiesData.filter(uni => 
      uni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      uni.location.toLowerCase().includes(searchTerm.toLowerCase())
    ), 
    [searchTerm]
  );

  return (
    <div className="mt-10">
      <Navbar/>
      <div className="container mx-auto px-4 py-12">
        
        {/* --- Header & Search --- */}
        <header className="mb-12">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground text-center">
            Explore <span className='text-pink-500'>Universities</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-center">
            Discover world-class institutions from every corner of the globe. Your future alma mater awaits.
          </p>
          <div className="mt-8 max-w-lg mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              type="text"
              placeholder="Search for a university..."
              className="w-full h-14 pl-12 pr-4 text-lg rounded-full shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </header>

        {/* --- Results Grid --- */}
        <main>
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredUniversities.map(uni => (
                <UniversityCard key={uni.name} {...uni} />
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredUniversities.length === 0 && (
            <div className="text-center py-20">
              <h3 className="text-xl font-semibold text-muted-foreground">No universities found.</h3>
              <p className="text-muted-foreground mt-2">Try adjusting your search term.</p>
            </div>
          )}
        </main>
      </div>
      <Footer/>
    </div>
  );
}
