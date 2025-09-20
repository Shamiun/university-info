"use client"; // This page is highly interactive.

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  BookUser,
  BrainCircuit,
  Rocket,
  User,
  Sparkles,
  Loader2,
  Search,
  X,
  Wand2,
  Lightbulb,
  GraduationCap,
} from "lucide-react";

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
import { useQuery } from "convex/react";
import { api } from "@/../convex/_generated/api";
import Navbar from "@/components/Home/Navbar";
import Footer from "@/components/Home/Footer";

// --- DUMMY DATA ---
const dummySOP = `My fascination with computer science began not in a classroom, but while tinkering with an old computer, trying to understand how software could bring hardware to life. This initial curiosity evolved into a dedicated academic pursuit during my undergraduate studies in Information Technology, where I excelled in courses like 'Data Structures' and 'Algorithms'. My final year project, a machine learning model to predict crop yields, was a pivotal experience, solidifying my desire to delve deeper into artificial intelligence.

The Master of Computer Science program at the University of Toronto stands out for its world-renowned faculty, particularly the research being conducted by Professor Geoffrey Hinton in neural networks. I am eager to learn from the pioneers in the field and contribute to the cutting-edge research at the Vector Institute. The university's strong ties to Toronto's thriving tech hub also present unparalleled opportunities for internships and real-world application of my studies.

Upon completing my master's, I aim to work as an AI Research Scientist, developing ethical and efficient machine learning solutions to tackle global challenges. I am confident that the rigorous curriculum and research opportunities at the University of Toronto will provide me with the foundational knowledge and practical skills necessary to achieve these ambitious goals.`;

const dummySuggestions = {
  tone: "Your tone is professional and confident. Consider adding a bit more personality in the introduction to make it more memorable.",
  structure:
    "The SOP follows a strong, logical structure. The conclusion could be strengthened by reiterating your specific fit for the university.",
  clarity:
    "The paragraph about your final year project is clear. To enhance it, quantify the results. For example, 'achieved 92% accuracy in predicting crop yields'.",
};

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

// --- Reusable Input Card Component ---
const InputCard = ({ icon, title, children }) => (
  <Card>
    <CardHeader className="flex flex-row items-center gap-4 space-y-0">
      {icon}
      <CardTitle>{title}</CardTitle>
    </CardHeader>
    <CardContent>{children}</CardContent>
  </Card>
);

// --- MAIN SOP WRITER PAGE COMPONENT ---
export default function SopWriterPage() {
  const [step, setStep] = useState("input"); // input, loading, result
  const [targetProgram, setTargetProgram] = useState(null);
  const [formData, setFormData] = useState({
    academicJourney: "",
    experience: "",
    whyProgram: "",
    futureGoals: "",
    personalStory: "",
  });
  const allPrograms = useQuery(api.programs.getForSearch);
  const [popoverOpen, setPopoverOpen] = useState(false);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleGenerate = async () => {
    setStep("loading");
    // Simulate AI generation
    await new Promise((resolve) => setTimeout(resolve, 4000));
    setStep("result");
  };

  const isFormComplete =
    targetProgram &&
    formData.academicJourney &&
    formData.experience &&
    formData.whyProgram &&
    formData.futureGoals;

  return (
    <div className="mt-10">
      <Navbar/>
      <div className="container mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">
              Personal <span className="text-orange-400">SOP</span> Assistant
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
              Follow our guided steps to provide your unique story, and let our
              AI craft a professional first draft for your Statement of Purpose.
            </p>
          </motion.div>
        </header>

        <main className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {step === "input" && (
              <motion.div
                key="input"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">
                      Step 1: Select Your Target Program
                    </CardTitle>
                    <CardDescription>
                      The AI will tailor your SOP specifically for this program
                      and university.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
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
                              <p className="font-semibold">
                                {targetProgram.name}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {targetProgram.university}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="absolute top-2 right-2 h-7 w-7 rounded-full"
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
                  </CardContent>
                </Card>

                <InputCard
                  icon={<GraduationCap className="h-6 w-6 text-blue-500" />}
                  title="Step 2: Your Academic Journey"
                >
                  <Textarea
                    id="academicJourney"
                    placeholder="Briefly describe your undergraduate studies and mention 1-2 key subjects or projects that sparked your interest..."
                    value={formData.academicJourney}
                    onChange={handleInputChange}
                    className="min-h-24"
                  />
                </InputCard>

                <InputCard
                  icon={<BookUser className="h-6 w-6 text-green-500" />}
                  title="Step 3: Relevant Experience"
                >
                  <Textarea
                    id="experience"
                    placeholder="Describe any internships, work experience, or major projects related to this field. What skills did you gain?"
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="min-h-24"
                  />
                </InputCard>

                <InputCard
                  icon={<BrainCircuit className="h-6 w-6 text-purple-500" />}
                  title="Step 4: Why This Program?"
                >
                  <Textarea
                    id="whyProgram"
                    placeholder="Why are you specifically interested in this program at this university? Mention any specific professors, labs, or courses."
                    value={formData.whyProgram}
                    onChange={handleInputChange}
                    className="min-h-24"
                  />
                </InputCard>

                <InputCard
                  icon={<Rocket className="h-6 w-6 text-orange-500" />}
                  title="Step 5: Your Future Goals"
                >
                  <Textarea
                    id="futureGoals"
                    placeholder="What are your career goals after completing this program? How will this specific program help you achieve them?"
                    value={formData.futureGoals}
                    onChange={handleInputChange}
                    className="min-h-24"
                  />
                </InputCard>

                <div className="text-center pt-4">
                  <Button
                    size="lg"
                    className="w-full md:w-auto cursor-pointer"
                    onClick={handleGenerate}
                    disabled={!isFormComplete}
                  >
                    <Sparkles className=" h-5 w-5" /> Generate My SOP Draft
                  </Button>
                </div>
              </motion.div>
            )}

            {step === "loading" && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-20"
              >
                <Loader2 className="h-12 w-12 mx-auto animate-spin text-primary mb-6" />
                <h2 className="text-2xl font-bold">Crafting Your Story...</h2>
                <p className="text-muted-foreground mt-2">
                  Our AI is analyzing your inputs to create a professional
                  narrative.
                </p>
              </motion.div>
            )}

            {step === "result" && (
              <motion.div
                key="result"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start"
              >
                <div className="lg:col-span-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Your Generated SOP Draft</CardTitle>
                      <CardDescription>
                        This is your personalized first draft. You can now edit
                        it directly.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Textarea
                        className="min-h-[60vh]  text-base leading-relaxed"
                        defaultValue={dummySOP}
                      />
                    </CardContent>
                  </Card>
                </div>
                <div className="lg:col-span-1 sticky top-8 space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Lightbulb className="text-yellow-500" /> AI Suggestions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground space-y-4">
                      <div>
                        <p className="font-semibold">Tone:</p>
                        <p>{dummySuggestions.tone}</p>
                      </div>
                      <div>
                        <p className="font-semibold">Structure:</p>
                        <p>{dummySuggestions.structure}</p>
                      </div>
                      <div>
                        <p className="font-semibold">Clarity:</p>
                        <p>{dummySuggestions.clarity}</p>
                      </div>
                    </CardContent>
                  </Card>
                  <Button className="w-full cursor-pointer">
                    <Wand2 className=" h-4 w-4" /> Refine with AI
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
      <Footer/>
    </div>
  );
}
