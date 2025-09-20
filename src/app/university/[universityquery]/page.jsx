"use client"; // This page uses hooks and state, so it must be a client component.

import React from "react";
import { motion } from "framer-motion";
import {
  University,
  Globe,
  DollarSign,
  ArrowRight,
  GraduationCap,
  School,
  Users,
  Trophy,
  Building2,
  Utensils,
  Dumbbell,
  BookCopy,
  BarChart,
  TrendingUp,
} from "lucide-react";

// --- Shadcn UI Imports ---
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Home/Navbar";
import Footer from "@/components/Home/Footer";

// --- DUMMY DATA ---
// In a real app, this data would be fetched based on the university's ID/slug.
const universityDetails = {
  name: "Harvard University",
  location: "Cambridge, USA",
  heroImageUrl:
    "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  logoUrl: "https://placehold.co/100x100/ffffff/A51C30?text=H",
  stats: {
    established: "1636",
    type: "Private Research",
    students: "23,000+",
  },
  description:
    "Harvard University is devoted to excellence in teaching, learning, and research, and to developing leaders in many disciplines who make a difference globally. The University, which is based in Cambridge and Boston, Massachusetts, has an enrollment of over 20,000 degree candidates, including undergraduate, graduate, and professional students.",
  about: {
    history:
      "Founded in 1636, Harvard is the oldest institution of higher education in the United States. It was established with the mission of ensuring that leaders of the church and state were educated in the Puritan tradition.",
    mission:
      "To educate the citizens and citizen-leaders for our society. We do this through our commitment to the transformative power of a liberal arts and sciences education.",
  },
  campusLife: {
    accommodation:
      "Over 97% of undergraduates live on campus in the historic Harvard Yard or one of 12 undergraduate Houses. Each House offers a unique community with its own dining hall, common rooms, and recreational facilities.",
    clubs:
      "With over 450 student organizations, including athletic teams, artistic groups, and cultural associations, there is something for everyone.",
    facilities:
      "Access to world-class libraries, state-of-the-art laboratories, museums, and athletic facilities like the Malkin Athletic Center.",
  },
  rankings: [
    { name: "QS World University Rankings", rank: "#4", year: 2024 },
    { name: "Times Higher Education World Rankings", rank: "#2", year: 2024 },
    { name: "U.S. News & World Report", rank: "#1", year: 2024 },
  ],
  programs: [
    {
      id: 1,
      name: "Computer Science",
      degree: "Bachelor",
      university: "Harvard University",
      location: "USA",
      cost: "$55,000/year",
      imageUrl:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 4,
      name: "Psychology",
      degree: "Bachelor",
      university: "Harvard University",
      location: "USA",
      cost: "$55,000/year",
      imageUrl:
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 5,
      name: "Economics",
      degree: "Bachelor",
      university: "Harvard University",
      location: "USA",
      cost: "$55,000/year",
      imageUrl:
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ],
  relatedUniversities: [
    {
      id: 6,
      name: "MIT",
      degree: "Bachelor",
      university: "MIT",
      location: "USA",
      cost: "$65,000/year",
      imageUrl:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 7,
      name: "Stanford University",
      degree: "Bachelor",
      university: "Stanford University",
      location: "USA",
      cost: "$62,000/year",
      imageUrl:
        "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 8,
      name: "University of Oxford",
      degree: "Bachelor",
      university: "University of Oxford",
      location: "UK",
      cost: "$48,000/year",
      imageUrl:
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ],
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
        onError={(e) => {
          e.target.style.backgroundImage = `url('https://placehold.co/400x600/334155/FFFFFF?text=University')`;
        }}
      ></div>
      <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-black/90 via-black/60 to-transparent"></div>
      <div className="relative flex flex-col justify-end h-full p-6 text-white z-10">
        <div className="mb-4">
          <h3 className="text-2xl font-bold tracking-tight mb-2">{name}</h3>
          <div className="flex items-center gap-2 text-gray-300 mb-2">
            <University size={16} />
            <span>{university}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <Globe size={16} />
            <span>{location}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mb-5 border-t border-white/20 pt-4">
          <div className="flex items-center gap-1.5 rounded-md bg-black/20 px-2 py-1 text-xs text-gray-200 backdrop-blur-sm border border-white/10">
            <GraduationCap size={14} />
            <span>{degree}</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-md bg-black/20 px-2 py-1 text-xs text-gray-200 backdrop-blur-sm border border-white/10">
            <DollarSign size={14} />
            <span>{cost}</span>
          </div>
        </div>
        <Button
          asChild
          className="w-full transition-all duration-300 hover:gap-3 group-hover:bg-blue-500"
        >
          <a href="#">
            View Program{" "}
            <ArrowRight
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </Button>
      </div>
    </motion.div>
  );
};

// --- MAIN UNIVERSITY DETAILS PAGE COMPONENT ---
export default function UniversityDetailsPage() {
  const {
    name,
    location,
    heroImageUrl,
    stats,
    description,
    about,
    campusLife,
    rankings,
    programs,
    relatedUniversities,
  } = universityDetails;

  return (
    <div className="max-w-screen-2xl mx-auto">
        <Navbar/>
      {/* --- Hero Section --- */}
      <header className="relative w-full h-[60vh] min-h-[400px] text-white ">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImageUrl})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/20" />
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-end pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-6xl font-black tracking-tight my-4">
              {name}
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-lg text-gray-300">
              <div className="flex items-center gap-2">
                <Globe size={20} />
                <span>{location}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </header>
      <main className="container mx-auto px-4 py-12">
        {/* --- Description Section --- */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <p className="text-lg text-muted-foreground">{description}</p>
        </motion.section>

        {/* --- Tabs Section --- */}
        <Tabs defaultValue="about" className="w-full max-w-5xl mx-auto mb-20">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-6 h-auto">
            <TabsTrigger className="cursor-pointer" value="about">About</TabsTrigger>
            <TabsTrigger className="cursor-pointer" value="campus">Campus Life</TabsTrigger>
            <TabsTrigger className="cursor-pointer" value="rankings">Rankings</TabsTrigger>
            <TabsTrigger className="cursor-pointer" value="admissions">Admissions</TabsTrigger>
          </TabsList>

          <TabsContent value="about" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>History</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{about.history}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{about.mission}</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="campus" className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 size={20} /> Accommodation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {campusLife.accommodation}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users size={20} /> Student Clubs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{campusLife.clubs}</p>
              </CardContent>
            </Card>
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Dumbbell size={20} /> Facilities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{campusLife.facilities}</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rankings">
            <Card>
              <CardContent className="pt-6">
                {rankings.map((r) => (
                  <div
                    key={r.name}
                    className="flex justify-between items-center py-4 border-b last:border-b-0"
                  >
                    <span className="font-semibold text-foreground">
                      {r.name}
                    </span>
                    <div className="text-right">
                      <p className="text-xl font-bold text-blue-500">
                        {r.rank}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        ({r.year})
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="admissions">
            <Card>
              <CardHeader>
                <CardTitle>General Admission Info</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Admission requirements vary significantly by program. Please
                  visit the specific program page for detailed information on
                  academic prerequisites, language proficiency scores, and
                  required application documents.
                </p>
                <Button className="mt-4">Find a Program</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* --- Offered Programs Section --- */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black tracking-tight text-foreground">
              Programs They Offering
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Explore some of the top programs offered at {name}.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program) => (
              <UniversityProgramCard key={program.id} program={program} />
            ))}
          </div>
        </section>

        {/* --- Related Universities Section --- */}
        {/* <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black tracking-tight text-foreground">
              More Universities
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Discover other world-class institutions.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedUniversities.map((uni) => (
              <UniversityProgramCard key={uni.id} program={uni} />
            ))}
          </div>
        </section> */}
      </main>
      <div className="h-20"></div> {/* Spacer at the bottom */}
      <Footer/>
    </div>
  );
}
