'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Shadcn UI Imports ---
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// --- DUMMY DATA for Autocomplete ---
const subjects = ['Computer Science', 'Business Administration', 'Mechanical Engineering', 'Data Science', 'Medicine', 'Fine Arts', 'Law'];
const countries = ['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'Japan', 'Netherlands'];

// --- Custom Autocomplete Component ---
const CustomAutocomplete = ({ options, value, onValueChange, placeholder }) => {
  const [inputValue, setInputValue] = useState(value);
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    // This handles clicks outside of the component to close the suggestion list
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [wrapperRef]);
  
  const handleInputChange = (e) => {
    const text = e.target.value;
    setInputValue(text);
    onValueChange(text); // Update parent state immediately
    if (text.length > 0) {
      const filtered = options.filter(opt => opt.toLowerCase().includes(text.toLowerCase()));
      setSuggestions(filtered);
      setIsOpen(true);
    } else {
      setSuggestions([]);
      setIsOpen(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setInputValue(suggestion);
    onValueChange(suggestion); // Update parent state with the selected value
    setSuggestions([]);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={wrapperRef}>
      <Input
        type="text"
        placeholder={placeholder}
        value={inputValue}
        onChange={handleInputChange}
        onFocus={() => {
            if (inputValue.length > 0 && suggestions.length > 0) {
                setIsOpen(true);
            }
        }}
        className="h-10"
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


// --- Main Hero Section Component ---
export default function HeroSection() {
  const [searchData, setSearchData] = useState({
    subject: '',
    country: '',
    maxTuition: '',
    testType: '',
    testScore: '',
    degreeLevel: '',
  });

  const handleValueChange = (id, value) => {
    setSearchData(prev => ({ ...prev, [id]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log("Searching with:", searchData);
    // Trigger search query to Convex
  };

  return (
    <div className=" text-gray-900 dark:text-white font-sans mt-10 md:mt-3">
      <div className="container mx-auto px-4 py-16 sm:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="flex flex-col gap-6">
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter leading-tight">
              Find Your <span className="text-green-500">Future</span>.
              <br />
              Start Your <span className="text-blue-500">Search</span>.
            </h1>
            <p className="text-gray-600 dark:text-gray-400 max-w-md text-lg">
              Search according to your requirement and discover the perfect program and university. We provide all the information in a single place.
            </p>
            
            <div className="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 p-6 rounded-xl shadow-lg dark:shadow-2xl dark:backdrop-blur-sm">
              <form onSubmit={handleFormSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="col-span-2">
                  <Label className="mb-2">Field of Study</Label>
                  <CustomAutocomplete
                    options={subjects}
                    value={searchData.subject}
                    onValueChange={(value) => handleValueChange('subject', value)}
                    placeholder="Subject you want to study"
                    
                  />
                </div>
                
                <div className="col-span-2 mt-2">
                  <Label className="mb-2">Country / Destination</Label>
                  <CustomAutocomplete
                    options={countries}
                    value={searchData.country}
                    onValueChange={(value) => handleValueChange('country', value)}
                    placeholder="Your desired country"
                  />
                </div>

                <div className="col-span-1 mt-2">
                  <Label htmlFor="maxTuition" className="mb-2">Max Tuition Fee</Label>
                  <Input id="maxTuition" name="maxTuition" type="number" value={searchData.maxTuition} onChange={(e) => handleValueChange('maxTuition', e.target.value)} placeholder="Annual USD$" />
                </div>

                <div className="col-span-1 mt-2">
                  <Label className="mb-2">Degree Level</Label>
                  <Select name="degreeLevel" onValueChange={(value) => handleValueChange('degreeLevel', value)}>
                    <SelectTrigger><SelectValue placeholder="Select level" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bachelor">Bachelor's</SelectItem>
                      <SelectItem value="master">Master's</SelectItem>
                      <SelectItem value="phd">Ph.D.</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="col-span-2 grid grid-cols-2 gap-4 mt-2">
                    <div className="col-span-1">
                        <Label className="mb-2">English Test</Label>
                        <Select name="testType" onValueChange={(value) => handleValueChange('testType', value)}>
                            <SelectTrigger><SelectValue placeholder="Select test" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="ielts">IELTS</SelectItem>
                                <SelectItem value="toefl">TOEFL iBT</SelectItem>
                                <SelectItem value="pte">PTE</SelectItem>
                                {/* <SelectItem value="duolingo">Duolingo</SelectItem> */}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="col-span-1">
                        <Label htmlFor="testScore" className="mb-2">Score</Label>
                        <Input id="testScore" name="testScore" value={searchData.testScore} onChange={(e) => handleValueChange('testScore', e.target.value)} placeholder="7.5" />
                    </div>
                </div>

                 <Button type="submit" size="lg" className="w-full text-base bg-blue-600 hover:bg-blue-700 dark:text-white col-span-1 sm:col-span-2 flex items-center gap-2 mt-3">
                    Search programs
                    <ArrowRight className="h-5 w-5" />
                 </Button>
              </form>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative w-[300px] h-[400px] sm:w-[350px] sm:h-[466px] lg:w-[400px] lg:h-[533px]">
              <div className="absolute inset-0 bg-purple-500/20 dark:bg-purple-500/80 rounded-3xl transform -rotate-3 transition-all duration-300 hover:rotate-0"></div>
              {/* <div className="absolute -top-2 -right-2 w-20 h-8 bg-purple-400/30 dark:bg-purple-400 rounded-t-lg rounded-br-lg transform -rotate-3 transition-all duration-300 hover:rotate-0"></div> */}
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG_by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Students studying abroad"
                className="absolute inset-0 w-full h-full object-cover rounded-3xl border-4 border-white dark:border-black"
                onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/400x533/FFFFFF/000000?text=Students'; }}
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
