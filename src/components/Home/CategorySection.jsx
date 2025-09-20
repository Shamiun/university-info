import React from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  GraduationCap,
  Globe,
  Laptop,
  BookOpen,
  Stethoscope,
  Sparkles,
} from 'lucide-react'
const categories = [
  {
    title: 'Top Universities',
    description: 'Discover world-class institutions and their programs',
    image:
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80',
    icon: GraduationCap,
    size: 'large',
  },
  {
    title: 'By Country',
    description: 'Explore education opportunities worldwide',
    image:
      'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2333&q=80',
    icon: Globe,
    size: 'large',
  },
  {
    title: 'Engineering',
    description: 'Build the future with cutting-edge programs',
    image:
      'https://images.unsplash.com/photo-1581092921461-eab62e97a780?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80',
    icon: Laptop,
    size: 'medium',
  },
  {
    title: 'Business',
    description: 'Lead the way in global commerce',
    image:
      'https://images.unsplash.com/photo-1518655048521-f130df041f66?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    icon: BookOpen,
    size: 'medium',
  },
  {
    title: 'Medicine',
    description: 'Make a difference in healthcare',
    image:
      'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2341&q=80',
    icon: Stethoscope,
    size: 'large',
  },
  {
    title: 'Scholarships',
    description: 'Find financial support for your studies',
    image:
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80',
    icon: Sparkles,
    size: 'medium',
  },
]
const CategoryCard = ({
  title,
  description,
  image,
  icon: Icon,
  size = 'medium',
}) => {
  return (
    <motion.div
      className={`relative overflow-hidden rounded-2xl ${size === 'large' ? 'col-span-2' : 'col-span-1'}`}
      whileHover={{
        scale: 1.02,
      }}
      transition={{
        duration: 0.2,
      }}
    >
      <div className="absolute inset-0">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/80" />
      </div>
      <div className="relative p-8 h-full flex flex-col justify-end">
        <div className="flex items-center space-x-3 mb-3">
          <Icon className="w-6 h-6 text-blue-400" />
          <h3 className="text-2xl font-bold text-white">{title}</h3>
        </div>
        <p className="text-gray-300 mb-4">{description}</p>
        <motion.button
          whileHover={{
            x: 5,
          }}
          className="flex items-center text-blue-400 hover:text-blue-300 transition-colors"
        >
          Explore <ArrowRight className="w-4 h-4 ml-2" />
        </motion.button>
      </div>
    </motion.div>
  )
}
export const CategorySection = ({ 'data-id': dataId }) => {
  return (
    <section
      className="bg-gradient-to-b from-gray-900 to-black py-16 px-4 min-h-screen"
      data-id={dataId}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
          }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Explore Your Path
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Discover opportunities tailored to your interests. Find the perfect
            field of study, country, or scholarship.
          </p>
        </motion.div>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.5,
            delay: 0.2,
          }}
        >
          {categories.map((category, index) => (
            <CategoryCard key={index} {...category} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
