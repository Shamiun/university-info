'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { University, Globe, DollarSign, ArrowRight, GraduationCap, MapPin } from 'lucide-react';

// --- Shadcn UI Imports ---
import { Button } from "@/components/ui/button";

// --- MAIN PROGRAM CARD COMPONENT ---
// This is the final, database-ready version of your program card.
// It takes a 'program' object as a prop and displays its data.
export default function ProgramCard({ program }) {
  // Destructure all the necessary fields from the program object prop.
  // This removes all reliance on dummy data.
  const { 
    slug, 
    programName, 
    degreeLevel, 
    universityName, 
    location, 
    tuitionFee, 
    imageUrl 
  } = program;

  return (
    <motion.div
      layout
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 }
      }}
      initial="hidden"
      animate="visible"
      exit="hidden"
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group relative w-full h-[28rem] rounded-2xl overflow-hidden shadow-lg 
                 transition-all duration-300 hover:shadow-blue-500/30 hover:scale-[1.02]"
    >
      <Link href={`/details/${slug}`} className="absolute inset-0 z-10">
        {/* <span className="sr-only">View details for {programName}</span> */}
      

      {imageUrl && (
        <Image
          src={imageUrl}
          alt={`Image for ${programName} at ${universityName}`}
          fill
          className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      )}
      
      <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-black/90 via-black/60 to-transparent"></div>
      
      <div className="relative flex flex-col justify-end h-full p-6 text-white z-20">
        <div className="mb-4">
          <h3 className="text-2xl font-bold tracking-tight mb-2">{programName}</h3>
          <div className="flex items-center gap-2 text-gray-300 mb-2">
            <University size={16} />
            <span>{universityName}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <MapPin size={16} />
            <span>{location}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mb-5 border-t border-white/20 pt-4">
            <div className="flex items-center gap-1.5 rounded-md bg-black/20 px-2 py-1 text-xs text-gray-200 backdrop-blur-sm border border-white/10">
              <GraduationCap size={14} />
              <span>{degreeLevel}</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-md bg-black/20 px-2 py-1 text-xs text-gray-200 backdrop-blur-sm border border-white/10">
              <DollarSign size={14} />
              <span>${tuitionFee?.toLocaleString()}/year</span>
            </div>
        </div>
        <Button className="w-full transition-all duration-300 hover:gap-3 hover:bg-blue-600 group-hover:bg-blue-500 cursor-pointer">
                        View Program <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
        {/* <div className="flex items-center text-sm font-semibold text-blue-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            View Program 
            <ArrowRight size={16} className="ml-1 transition-transform duration-300 group-hover:translate-x-1" />
        </div> */}
      </div>
      </Link>
    </motion.div>
  );
};
