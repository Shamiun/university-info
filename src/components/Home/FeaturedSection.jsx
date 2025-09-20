"use client"; // This component uses Framer Motion and Convex hooks.

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  University,
  Globe,
  DollarSign,
  GraduationCap,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

// --- Convex and Shadcn UI Imports ---
import { useQuery } from "convex/react";
import { api } from "@/../convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton"; // Import the Skeleton component

// --- Reusable Program Card Component ---
const UniversityProgramCard = ({ program }) => {
  const {
    _id,
    programName,
    degreeLevel,
    universityName,
    location,
    tuitionFee,
    imageUrl,
    slug,
  } = program;

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      className="group relative w-full h-[28rem] rounded-2xl overflow-hidden shadow-lg 
      transition-all duration-300 hover:shadow-blue-500/30 hover:scale-[1.02]"
    >
      {/* <Link href={`/details/${slug}`} className="absolute inset-0 z-10">
        <span className="sr-only">View details for {programName}</span>
      </Link> */}
      <Link href={`/details/${slug}`}>
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={`Campus for ${universityName}`}
            fill
            className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
          />
        )}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-black/90 via-black/60 to-transparent"></div>
        <div className="relative flex flex-col justify-end h-full p-6 text-white z-10">
          <div className="mb-4">
            <h3 className="text-2xl font-bold tracking-tight mb-2">
              {programName}
            </h3>
            <div className="flex items-center gap-2 text-gray-300 mb-2">
              <University className="text-blue-500" size={16} />
              <span>{universityName}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <MapPin className="text-blue-500" size={16} />
              <span>{location}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-5 border-t border-white/20 pt-4">
            <div className="flex items-center gap-1.5 rounded-md bg-black/20 px-2 py-1 text-xs text-gray-200 backdrop-blur-sm border border-white/10">
              <GraduationCap className='text-blue-500' size={14} />
              <span>{degreeLevel}</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-md bg-black/20 px-2 py-1 text-xs text-gray-200 backdrop-blur-sm border border-white/10">
              <DollarSign className='text-blue-500' size={14} />
              <span>${tuitionFee.toLocaleString()}/year</span>
            </div>
          </div>
          <Button className="w-full transition-all duration-300 hover:gap-3 hover:bg-blue-600 group-hover:bg-blue-500 cursor-pointer">
            View Program{" "}
            <ArrowRight
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Button>
        </div>
      </Link>
    </motion.div>
  );
};

// --- Skeleton Loader Component for Cards ---
const CardSkeleton = () => (
  <div className="w-full h-[28rem] rounded-2xl overflow-hidden">
    <Skeleton className="w-full h-full" />
  </div>
);

// --- MAIN FEATURED SECTION COMPONENT ---
export default function FeaturedSection() {
  const latestPrograms = useQuery(api.programs.getLatest);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <section className=" py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2
            className="text-4xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text 
                       bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400
                       "
            style={{
              "--glow-color-1": "rgba(59, 130, 246, 0.8)",
              "--glow-color-2": "rgba(34, 211, 238, 0.8)",
            }}
          >
            Latest Programs
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover newly added, high-demand programs from top universities
            around the world.
          </p>
        </motion.div>

        {/* --- FIX: Conditional Rendering Logic --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestPrograms === undefined ? (
            // Show skeleton loaders while data is fetching
            <>
              <CardSkeleton />
              <CardSkeleton />
              <CardSkeleton />
              <CardSkeleton />
              <CardSkeleton />
              <CardSkeleton />
            </>
          ) : latestPrograms.length === 0 ? (
            // Show a message if no programs are found
            <div className="col-span-full text-center text-muted-foreground py-12">
              No recent programs found.
            </div>
          ) : (
            // Render the actual cards once data is loaded
            // <AnimatePresence>
            <motion.div
              className="contents" // Use 'contents' to avoid adding an extra div to the grid
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {latestPrograms.map((program) => (
                <UniversityProgramCard key={program._id} program={program} />
              ))}
            </motion.div>
            // </AnimatePresence>
          )}
        </div>

        <div className="text-center mt-16">
          <Button size="lg" className="" asChild>
            <Link href="/programs">
              View All Programs <ArrowRight className=" h-4 w-4 " />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
