import { ArrowRight, University, Globe, ShieldCheck, Code, Briefcase, HeartPulse } from 'lucide-react';
import { Button } from '../ui/button';
import Link from 'next/link';

// The data has been updated with descriptions and icons for each category.
const categories = [
  {
    name: 'Top Universities',
    description: 'Explore the world\'s leading institutions.',
    icon: <University size={24} className="text-blue-300" />,
    imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    href: '/categories/top-universities',
  },
  {
    name: 'By Country',
    description: 'Find your perfect study destination.',
    icon: <Globe size={24} className="text-green-300" />,
    imageUrl: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    href: '/categories/by-country',
  },
  {
    name: 'Scholarships',
    description: 'Discover financial aid and support.',
    icon: <ShieldCheck size={24} className="text-yellow-300" />,
    imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    href: '/categories/scholarships',
  },
  {
    name: 'Engineering',
    description: 'Build the future with cutting-edge programs.',
    icon: <Code size={24} className="text-purple-300" />,
    imageUrl: 'https://images.unsplash.com/photo-1518655048521-f130df041f66?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    href: '/categories/engineering',
  },
  {
    name: 'Business',
    description: 'Lead the way in global commerce.',
    icon: <Briefcase size={24} className="text-orange-300" />,
    imageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80',
    href: '/categories/business',
  },
  {
    name: 'Medicine',
    description: 'Make a difference in healthcare.',
    icon: <HeartPulse size={24} className="text-red-300" />,
    imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    href: '/categories/medicine',
  },
];

// Reusable Card Component - Redesigned
const CategoryCard = ({ name, description, icon, imageUrl, href }) => (
  <a 
    href={href} 
    className="group relative flex flex-col justify-between w-full h-56 rounded-2xl overflow-hidden p-6 shadow-lg 
               transition-all duration-300 ease-in-out 
               hover:scale-[1.03] hover:shadow-2xl hover:shadow-blue-500/20"
  >
    {/* Background Image with overlay */}
    <div 
      className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-110"
      style={{ backgroundImage: `url(${imageUrl})` }}
    ></div>
    <div className="absolute inset-0 w-full h-full bg-black/50 group-hover:bg-black/60 transition-colors duration-300"></div>
    
    {/* Top Content: Icon */}
    <div className="relative z-10">
      {icon}
    </div>

    {/* Bottom Content: Text and Link */}
    <div className="relative z-10 text-white">
      <h3 className="text-2xl font-bold">{name}</h3>
      <p className="text-gray-300 text-sm mt-1">{description}</p>
      <div className="flex items-center gap-2 mt-4 text-blue-300 font-semibold transition-all duration-300 
                     opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0">
        <span>Explore</span>
        <ArrowRight size={16} />
      </div>
    </div>
  </a>
);


export default function CategoryGrid() {
  return (
    <section className=" py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-gray-900 dark:text-white">
            Explore Your Path
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Discover opportunities tailored to your interests. Find the perfect field of study, country, or scholarship.
          </p>
        </div>

        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.name} {...category} />
          ))}
        </div>
      </div>
      <div className="mt-12 text-center">
        <Link href="/all-subjects">
              <Button className="cursor-pointer">
               View all  <ArrowRight className="" />
              </Button>
            </Link>
      </div>
    </section>
  );
}
