'use client'; // This page uses hooks and state, so it must be a client component.

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { University, ArrowRight, Search } from 'lucide-react';
import Link from 'next/link';

// --- Convex and Shadcn UI Imports ---
import { useQuery } from "convex/react";
import { api } from "@/../convex/_generated/api";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Navbar from '@/components/Home/Navbar';
import Footer from '@/components/Home/Footer';

// --- Reusable Country Card Component ---
// This component remains the same, it just receives live data now.
const CountryCard = ({ name, universityCount, imageUrl, href }) => (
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
              <University size={14} className='text-blue-600' />
              <span>{universityCount}+ Universities</span>
            </div>
          </div>
          <div className="transform transition-transform duration-300 group-hover:-translate-y-2">
            <h3 className="text-3xl font-bold tracking-tight">{name}</h3>
            <div className="flex items-center gap-2 mt-2 text-blue-300 font-semibold transition-all duration-300 
                          opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0">
              <span>Explore</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </div>
      </div>
    </Link>
  </motion.div>
);


// --- MAIN ALL COUNTRIES PAGE COMPONENT ---
export default function AllCountriesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  
  // --- FUNCTIONALITY CHANGE: Fetch live data from Convex ---
  const allCountriesData = useQuery(api.countries.getAllWithProgramCount);

  const filteredCountries = useMemo(() => {
    // Wait until data is loaded before filtering
    if (!allCountriesData) return [];
    
    return allCountriesData.filter(country => 
      country.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, allCountriesData]);

  return (
    <div className="mt-10">
      <Navbar/>
      <div className="container mx-auto px-4 py-12">
        
        {/* --- Header & Search --- */}
        <header className="mb-12">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground text-center">
            Find Your <span className='text-green-500'>Destination</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-center">
            Browse our comprehensive list of countries to discover the perfect place for your international education journey.
          </p>
          <div className="mt-8 max-w-lg mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              type="text"
              placeholder="Search for a country..."
              className="w-full h-14 pl-12 pr-4 text-lg rounded-full shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </header>

        {/* --- Results Grid --- */}
        <main>
          {/* --- Loading State --- */}
          {allCountriesData === undefined && (
            <div className="text-center py-20">
              <p className="text-muted-foreground">Loading countries...</p>
            </div>
          )}

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredCountries?.map(country => (
                <CountryCard 
                    key={country._id} 
                    name={country.name}
                    universityCount={country.universityCount}
                    imageUrl={country.imageUrl}
                    href={`/country/${country.name.toLowerCase().replace(/ /g, '-')}`} // Dynamic link
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {allCountriesData && filteredCountries.length === 0 && (
            <div className="text-center py-20">
              <h3 className="text-xl font-semibold text-muted-foreground">No countries found.</h3>
              <p className="text-muted-foreground mt-2">Try adjusting your search term.</p>
            </div>
          )}
        </main>
      </div>
      <Footer/>
    </div>
  );
}
