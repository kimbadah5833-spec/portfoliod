import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Project } from '../types';

// Mock Data for Portfolio Items
const projects: Project[] = [
  {
    id: 1,
    type: 'statement',
    title: 'design ideas',
    description: 'before visuals.',
    align: 'left',
  },
  {
    id: 2,
    type: 'visual',
    title: 'AI Marine Farm',
    images: [
      'https://picsum.photos/600/400?random=1',
      'https://picsum.photos/600/400?random=2',
      'https://picsum.photos/600/400?random=3',
      'https://picsum.photos/600/400?random=4'
    ],
    align: 'left',
  },
  {
    id: 3,
    type: 'statement',
    title: 'I use AI',
    description: 'to build concepts into high-quality visuals.',
    align: 'right',
  },
  {
    id: 4,
    type: 'visual',
    title: 'Product Promotion Video',
    images: [
        'https://picsum.photos/400/600?random=5',
        'https://picsum.photos/400/600?random=6',
        'https://picsum.photos/400/600?random=7'
    ],
    align: 'left',
    bgSide: 'left'
  }
];

export const Portfolio: React.FC = () => {
  const [bgSide, setBgSide] = useState<'left' | 'right'>('right');

  return (
    <div className="relative">
      {/* Sticky Background Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden z-0">
        {/* The Character that stays fixed but moves left/right */}
        <motion.div 
          initial={{ opacity: 0, left: '40%' }}
          whileInView={{ opacity: 1 }}
          animate={{ 
            left: bgSide === 'right' ? '40%' : '-10%' 
          }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} // Custom easing for smooth "natural" feel
          viewport={{ once: true, amount: 0.1 }}
          className="absolute top-1/2 -translate-y-1/2 w-[120vh] h-[120vh] opacity-80 pointer-events-none"
        >
           {/* High-res placeholder for the main portfolio character */}
          <img 
            src="https://picsum.photos/1000/1000?grayscale" 
            alt="Background Character" 
            className="w-full h-full object-contain grayscale contrast-125 brightness-75" 
          />
        </motion.div>
      </div>

      {/* Scrolling Content Sections */}
      <div className="relative z-10 -mt-[100vh]">
        {projects.map((project, index) => (
          <PortfolioSection 
            key={project.id} 
            project={project} 
            index={index} 
            onVisible={() => {
              const side = project.bgSide || (project.align === 'right' ? 'left' : 'right');
              setBgSide(side);
            }}
          />
        ))}
      </div>
    </div>
  );
};

interface PortfolioSectionProps {
  project: Project;
  index: number;
  onVisible: () => void;
}

const PortfolioSection: React.FC<PortfolioSectionProps> = ({ project, onVisible }) => {
  const isRight = project.align === 'right';

  return (
    <motion.div 
      className={`min-h-screen w-full flex items-center px-6 md:px-20 ${isRight ? 'justify-end' : 'justify-start'}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      onViewportEnter={onVisible}
      transition={{ duration: 0.8 }}
      viewport={{ amount: 0.5, margin: "-100px" }}
    >
      <div className={`max-w-2xl w-full ${isRight ? 'text-right' : 'text-left'}`}>
        
        {/* Render Text Based Section */}
        {project.type === 'statement' && (
          <div className="space-y-2">
             <div className="w-1 h-12 bg-white mb-6 inline-block" />
             <h2 className="text-5xl md:text-7xl font-bold leading-tight">
              {project.title}
             </h2>
             <p className="text-4xl md:text-6xl font-thin text-gray-300">
               {project.description}
             </p>
          </div>
        )}

        {/* Render Visual Grid Section */}
        {project.type === 'visual' && (
          <div className="space-y-8">
            <h3 className="text-3xl md:text-4xl font-normal border-l-4 border-white pl-4">
              {project.title}
            </h3>
            
            <div className={`grid gap-4 ${project.images && project.images.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
              {project.images?.map((src, i) => (
                <div key={i} className="overflow-hidden rounded-sm aspect-[4/3] relative group">
                  <img 
                    src={src} 
                    alt={`Project visual ${i}`} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-90 group-hover:opacity-100" 
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </motion.div>
  );
};