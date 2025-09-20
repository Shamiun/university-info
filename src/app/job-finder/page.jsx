'use client'; // This page is interactive, with filters and state.

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, MapPin, Briefcase, DollarSign, ExternalLink, Info, Clock, Landmark
} from 'lucide-react';

// --- Shadcn UI Imports ---
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from '@/components/Home/Navbar';
import Footer from '@/components/Home/Footer';

// --- DUMMY DATA ---
const jobData = {
  Canada: {
    Toronto: {
      visaHours: 20,
      minWage: "17.20 CAD",
      avgPay: "17-22 CAD",
      tip: "Many on-campus jobs are posted on the university's own career portal first.",
      jobs: [
        { id: 1, title: "Barista", company: "Starbucks", type: "Hospitality", pay: "17.50 CAD / hour", href: "#" },
        { id: 2, title: "Retail Sales Associate", company: "H&M", type: "Retail", pay: "17.20 CAD / hour", href: "#" },
        { id: 3, title: "Library Shelver", company: "University of Toronto", type: "On-Campus", pay: "18.00 CAD / hour", href: "#" },
        { id: 4, title: "Food Service Worker", company: "Tim Hortons", type: "Hospitality", pay: "17.20 CAD / hour", href: "#" },
      ]
    },
    Vancouver: {
      visaHours: 20,
      minWage: "17.40 CAD",
      avgPay: "18-23 CAD",
      tip: "The film industry often hires students as extras or production assistants.",
      jobs: [
        { id: 5, title: "Sales Associate", company: "Zara", type: "Retail", pay: "17.80 CAD / hour", href: "#" },
        { id: 6, title: "Cafe Staff", company: "Blenz Coffee", type: "Hospitality", pay: "17.50 CAD / hour", href: "#" },
      ]
    }
  },
  UK: {
    London: {
      visaHours: 20,
      minWage: "11.44 GBP",
      avgPay: "12-15 GBP",
      tip: "Use apps like 'Stint' or 'Indeed Flex' for flexible, single-shift work.",
      jobs: [
        { id: 7, title: "Museum Assistant", company: "British Museum", type: "On-Campus", pay: "13.50 GBP / hour", href: "#" },
        { id: 8, title: "Retail Team Member", company: "Tesco", type: "Retail", pay: "12.00 GBP / hour", href: "#" },
      ]
    }
  }
};

const countries = Object.keys(jobData);

// --- FIX: Custom Autocomplete Component ---
const CustomAutocomplete = ({ options, value, onValueChange, placeholder, disabled = false }) => {
  const [inputValue, setInputValue] = useState(value);
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    setInputValue(value); // Sync with parent state
  }, [value]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [wrapperRef]);

  const handleInputChange = (e) => {
    const text = e.target.value;
    setInputValue(text);
    onValueChange(text);
    if (text.length > 0) {
      setSuggestions(options.filter(opt => opt.toLowerCase().includes(text.toLowerCase())));
      setIsOpen(true);
    } else {
      setSuggestions([]);
      setIsOpen(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setInputValue(suggestion);
    onValueChange(suggestion);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={wrapperRef}>
      <Input
        type="text"
        placeholder={placeholder}
        value={inputValue}
        onChange={handleInputChange}
        onFocus={() => { if (inputValue.length > 0) setIsOpen(true); }}
        disabled={disabled}
        className="h-12"
      />
      <AnimatePresence>
        {isOpen && suggestions.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-10 w-full mt-1 bg-card border rounded-md shadow-lg max-h-60 overflow-y-auto"
          >
            {suggestions.map((suggestion, index) => (
              <li
                key={index}
                className="px-3 py-2 text-sm cursor-pointer hover:bg-muted"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                {suggestion}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};


// --- Reusable Job Card Component ---
const JobCard = ({ title, company, type, pay, href }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
    >
        <Card>
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle>{title}</CardTitle>
                        <CardDescription>{company}</CardDescription>
                    </div>
                    <Badge variant="secondary">{type}</Badge>
                </div>
            </CardHeader>
            <CardContent className="flex justify-between items-center">
                <p className="font-semibold text-primary">{pay}</p>
                <Button variant="outline" size="sm" asChild>
                    <a href={href} target="_blank" rel="noopener noreferrer">
                        Apply Now <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                </Button>
            </CardContent>
        </Card>
    </motion.div>
);


// --- MAIN JOB FINDER PAGE COMPONENT ---
export default function JobFinderPage() {
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  const cities = useMemo(() => 
    selectedCountry && jobData[selectedCountry] ? Object.keys(jobData[selectedCountry]) : [],
    [selectedCountry]
  );
  
  const currentCityData = useMemo(() =>
    selectedCountry && selectedCity && jobData[selectedCountry] && jobData[selectedCountry][selectedCity] 
    ? jobData[selectedCountry][selectedCity] 
    : null,
    [selectedCountry, selectedCity]
  );

  const handleCountryChange = (value) => {
    setSelectedCountry(value);
    setSelectedCity(''); // Reset city when country changes
  };

  return (
    <div className="mt-10">
        <Navbar/>
      <div className="container mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">
              Find <span className='text-green-400'>Student-Friendly</span> Jobs Abroad
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
              Select a country and city to discover curated part-time jobs and essential work information for students.
            </p>
          </motion.div>
        </header>

        {/* --- FIX: Filters with Custom Autocomplete --- */}
        <div className="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            <CustomAutocomplete
                options={countries}
                value={selectedCountry}
                onValueChange={handleCountryChange}
                placeholder="Type to search a Country..."
            />
            <CustomAutocomplete
                options={cities}
                value={selectedCity}
                onValueChange={setSelectedCity}
                placeholder="Type to search a City..."
                disabled={!selectedCountry || !countries.includes(selectedCountry)}
            />
        </div>

        {/* --- Main Content --- */}
        <AnimatePresence>
        {currentCityData && (
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start"
            >
                {/* --- Left Side: Job Listings --- */}
                <div className="lg:col-span-2 space-y-4">
                    <AnimatePresence>
                        {currentCityData.jobs.map(job => <JobCard key={job.id} {...job} />)}
                    </AnimatePresence>
                </div>

                {/* --- Right Side: Local Intel Card --- */}
                <div className="lg:col-span-1">
                    <div className="sticky top-8">
                        <Card>
                            <CardHeader>
                                <CardTitle>Working in {selectedCity} as a Student</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <Clock className="h-5 w-5 text-blue-500 mt-1 flex-shrink-0" />
                                    <div>
                                        <p className="font-semibold">Visa Work Rules</p>
                                        <p className="text-sm text-muted-foreground">Up to {currentCityData.visaHours} hours/week during term-time.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Landmark className="h-5 w-5 text-blue-500 mt-1 flex-shrink-0" />
                                    <div>
                                        <p className="font-semibold">Minimum Wage</p>
                                        <p className="text-sm text-muted-foreground">{currentCityData.minWage} per hour.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <DollarSign className="h-5 w-5 text-blue-500 mt-1 flex-shrink-0" />
                                    <div>
                                        <p className="font-semibold">Average Student Pay</p>
                                        <p className="text-sm text-muted-foreground">{currentCityData.avgPay} per hour.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                                    <Info className="h-5 w-5 text-blue-500 mt-1 flex-shrink-0" />
                                    <div>
                                        <p className="font-semibold">Quick Tip</p>
                                        <p className="text-sm text-muted-foreground">{currentCityData.tip}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </motion.div>
        )}
        </AnimatePresence>
      </div>
      <Footer/>
    </div>
  );
}
