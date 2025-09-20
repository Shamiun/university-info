"use client"; // This page is highly interactive.

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  University,
  Globe,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Sparkles,
  Loader2,
  X,
  Search,
} from "lucide-react";
import { useQuery } from "convex/react";
import { api } from "@/../convex/_generated/api";

// --- Shadcn UI Imports ---
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import Navbar from "@/components/Home/Navbar";
import Footer from "@/components/Home/Footer";

// This is a sample AI response we'll show after analysis.
const dummyAnalysisReport = {
  overallAssessment: "Competitive",
  score: 82,
  strengths: [
    "Your IELTS score of 7.5 is excellent and well above the program's minimum requirement.",
    "Your GPA of 4.9 in the HSC Science stream is highly competitive for this top-tier program.",
  ],
  improvements: [
    "While your academics are strong, this program values practical experience. Your profile could be strengthened by highlighting any personal coding projects or hackathon participation.",
  ],
  actionPlan: {
    sop: "In your Statement of Purpose, dedicate a paragraph to your learning and project about web development. Explain the challenges you faced and what you learned. This will demonstrate practical skills.",
    lor: "Request that your mathematics professor mentions your specific achievements and high marks in their Letters of Recommendation.",
    alternatives:
      "Based on your strong profile, you are also an excellent candidate for similar programs at the University of British Columbia and McGill University.",
  },
};

// --- FIX: New Custom Autocomplete for Programs ---
const ProgramAutocomplete = ({ allPrograms, onSelect, placeholder }) => {
  const [inputValue, setInputValue] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target))
        setIsOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [wrapperRef]);

  const handleInputChange = (e) => {
    const text = e.target.value;
    setInputValue(text);
    if (text.length > 1) {
      setSuggestions(
        allPrograms.filter(
          (p) =>
            p.name.toLowerCase().includes(text.toLowerCase()) ||
            p.university.toLowerCase().includes(text.toLowerCase())
        )
      );
      setIsOpen(true);
    } else {
      setSuggestions([]);
      setIsOpen(false);
    }
  };

  const handleSuggestionClick = (program) => {
    onSelect(program);
    setInputValue("");
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={wrapperRef}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder={placeholder}
          value={inputValue}
          onChange={handleInputChange}
          onFocus={() => {
            if (inputValue.length > 1) setIsOpen(true);
          }}
          className="h-12 pl-10"
        />
      </div>
      <AnimatePresence>
        {isOpen && suggestions.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-10 w-full mt-1 bg-card border rounded-md shadow-lg max-h-60 overflow-y-auto"
          >
            {suggestions.map((prog) => (
              <li
                key={prog.id}
                className="px-3 py-2 text-sm cursor-pointer hover:bg-muted"
                onClick={() => handleSuggestionClick(prog)}
              >
                {prog.name}{" "}
                <span className="text-xs text-muted-foreground">
                  at {prog.university}
                </span>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Reusable Report Card Component ---
const ReportCard = ({ icon, title, items, colorClass }) => (
  <div className="space-y-2">
    <h3 className={`flex items-center gap-2 font-semibold ${colorClass}`}>
      {icon} {title}
    </h3>
    <ul className="list-disc pl-5 text-muted-foreground space-y-1 text-sm">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  </div>
);

// --- MAIN PAGE COMPONENT ---
export default function ProfileAnalysisPage() {
  const [targetProgram, setTargetProgram] = useState(null);
  const [profile, setProfile] = useState({
    qualification: "",
    grade: "",
    test: "IELTS",
    score: "",
    experience: "None",
    projects: "",
  });
  const [status, setStatus] = useState("idle");
  const [report, setReport] = useState(null);
  const allPrograms = useQuery(api.programs.getForSearch);
  const [popoverOpen, setPopoverOpen] = useState(false);

  const handleAnalyze = async () => {
    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 3000));
    setReport(dummyAnalysisReport);
    setStatus("complete");
  };

  return (
    <div className="mt-10">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">
              Profile <span className="text-blue-400">Strength</span> Analysis
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
              Get an instant, AI-powered analysis of your profile against your
              dream program's requirements.
            </p>
          </motion.div>
        </header>

        <main className="max-w-4xl mx-auto space-y-8">
          {/* --- Input Form Card --- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">
                  Step 1: Select a Program & Enter Your Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="font-semibold">Target Program</Label>
                  <AnimatePresence mode="wait">
                    {targetProgram ? (
                      <motion.div
                        key="selected"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-4 mt-2 p-4 rounded-lg bg-muted/50 border relative"
                      >
                        <img
                          src={targetProgram.imageUrl}
                          alt="University Logo"
                          className="w-12 h-12 rounded-md"
                        />
                        <div>
                          <p className="font-semibold">{targetProgram.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {targetProgram.university}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 h-7 w-7 rounded-full cursor-pointer"
                          onClick={() => setTargetProgram(null)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="search"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="mt-2"
                      >
                        <ProgramAutocomplete
                          allPrograms={allPrograms}
                          onSelect={setTargetProgram}
                          placeholder="Search and select a program..."
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* --- FIX: Consistent input and select heights --- */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Academic Background</Label>
                    <Select
                      onValueChange={(v) =>
                        setProfile((p) => ({ ...p, qualification: v }))
                      }
                    >
                      <SelectTrigger className="h-10">
                        <SelectValue placeholder="Select your academic background" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hsc">HSC</SelectItem>
                        <SelectItem value="a-levels">A-Levels</SelectItem>
                        <SelectItem value="bachelors">Bachelor's</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="grade">Grade / GPA</Label>
                    <Input
                      id="grade"
                      placeholder="e.g., 4.8 or AAB"
                      value={profile.grade}
                      onChange={(e) =>
                        setProfile((p) => ({ ...p, grade: e.target.value }))
                      }
                      className="h-10"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>English Test</Label>
                    <Select
                      defaultValue="IELTS"
                      onValueChange={(v) =>
                        setProfile((p) => ({ ...p, test: v }))
                      }
                    >
                      <SelectTrigger className="h-10">
                        <SelectValue placeholder="Select your english" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ielts">IELTS</SelectItem>
                        <SelectItem value="toefl">TOefl</SelectItem>
                        <SelectItem value="pte">PTE</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="score">Overall Score</Label>
                    <Input
                      id="score"
                      placeholder="e.g., 7.5"
                      value={profile.score}
                      onChange={(e) =>
                        setProfile((p) => ({ ...p, score: e.target.value }))
                      }
                      className="h-10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Work Experience</Label>
                  <Select
                    onValueChange={(v) =>
                      setProfile((p) => ({ ...p, experience: v }))
                    }
                  >
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder="Select your work ecperience" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="<1">Less than 1 year</SelectItem>
                      <SelectItem value="1-3">1-3 years</SelectItem>
                      <SelectItem value="3+">3+ years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="projects">
                    Key Projects / Extracurriculars (Optional)
                  </Label>
                  <Textarea
                    id="projects"
                    placeholder="Briefly mention 1-2 relevant activities..."
                    value={profile.projects}
                    onChange={(e) =>
                      setProfile((p) => ({ ...p, projects: e.target.value }))
                    }
                  />
                </div>

                <Button
                  size="lg"
                  className="w-full"
                  onClick={handleAnalyze}
                  disabled={status === "loading" || !targetProgram}
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />{" "}
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-5 w-5" /> Generate My Analysis
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* --- Analysis Report Card --- */}
          <AnimatePresence>
            {status === "complete" && report && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card>
                  <CardHeader className="text-center">
                    <CardTitle className="text-2xl">
                      Your Analysis Report
                    </CardTitle>
                    <div className="relative h-32 w-32 mx-auto mt-4">
                      <svg className="transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          className="text-slate-200 dark:text-gray-700"
                          stroke="currentColor"
                          strokeWidth="2"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                        <motion.path
                          className="text-blue-500"
                          stroke="currentColor"
                          strokeWidth="2"
                          fill="none"
                          strokeDasharray={`${report.score}, 100`}
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          initial={{ strokeDashoffset: 100 }}
                          animate={{ strokeDashoffset: 100 - report.score }}
                          transition={{ duration: 1, ease: "easeOut" }}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl font-bold">
                          {report.score}%
                        </span>
                        <span className="text-sm font-semibold text-muted-foreground">
                          {report.overallAssessment}
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <ReportCard
                      icon={<CheckCircle2 />}
                      title="Strengths"
                      items={report.strengths}
                      colorClass="text-green-600"
                    />
                    <ReportCard
                      icon={<AlertTriangle />}
                      title="Areas for Improvement"
                      items={report.improvements}
                      colorClass="text-amber-600"
                    />
                    <div>
                      <h3 className="flex items-center gap-2 font-semibold text-blue-600">
                        <Lightbulb /> Action Plan
                      </h3>
                      <div className="mt-2 text-sm text-muted-foreground space-y-2 border-l-2 border-blue-500/30 pl-4 ml-2">
                        <p>
                          <strong>For your SOP:</strong> {report.actionPlan.sop}
                        </p>
                        <p>
                          <strong>For your LORs:</strong>{" "}
                          {report.actionPlan.lor}
                        </p>
                        <p>
                          <strong>Alternative Programs:</strong>{" "}
                          {report.actionPlan.alternatives}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
      <Footer />
    </div>
  );
}
