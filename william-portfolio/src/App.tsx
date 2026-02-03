import React, { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowDown, Mail, Globe, Instagram, Twitter, ArrowLeft, X, MoveRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- 类型定义 (Types) ---
interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  description?: string;
  gridSpan?: string;
  bgColor?: string;
  textColor?: string;
}

// --- 模拟数据 ---
const projectsData: Project[] = [
  { 
    id: '1', 
    title: 'Lumina Gallery', 
    category: 'Web Design', 
    year: '2025', 
    image: '/img1.jpg',
    description: 'Lumina Gallery 是一个致力于当代数字艺术的在线展览空间。我们设计了一个沉浸式的浏览体验，让访客仿佛置身于通过光影构建的虚拟画廊中。',
    gridSpan: 'md:col-span-1',
    bgColor: 'bg-zinc-900',
    textColor: 'text-yellow-200'
  },
  { 
    id: '2', 
    title: 'Mono Architecture', 
    category: 'Branding', 
    year: '2024', 
    image: '/img2.jpg',
    description: '为 Mono 建筑事务所打造的极简主义品牌形象。设计核心在于通过留白和强烈的黑白对比，体现建筑本身的空间感与结构美。',
    gridSpan: 'md:col-span-1',
    bgColor: 'bg-stone-200',
    textColor: 'text-zinc-800'
  },
  { 
    id: '3', 
    title: 'Apex Finance', 
    category: 'Development', 
    year: '2024', 
    image: '/img3.jpg',
    description: 'Apex Finance 需要一个既专业又具未来感的金融仪表盘。我们使用了深色模式与霓虹强调色，确保数据可视化的清晰度与科技感。',
    gridSpan: 'md:col-span-1',
    bgColor: 'bg-yellow-200',
    textColor: 'text-black'
  },
  { 
    id: '4', 
    title: 'Nebula Studio', 
    category: 'Art Direction', 
    year: '2023', 
    image: '/img4.jpg',
    description: 'Nebula Studio 的艺术指导项目，旨在探索生成式 AI 在视觉设计中的应用边界。',
    gridSpan: 'md:col-span-2 md:row-span-1',
    bgColor: 'bg-gray-100',
    textColor: 'text-black'
  },
  { 
    id: '5', 
    title: 'Vogue Editorial', 
    category: 'Photography', 
    year: '2023', 
    image: '/img5.jpg',
    description: '以“城市孤独”为主题的时尚摄影特辑。',
    gridSpan: 'md:col-span-1 md:row-span-2',
    bgColor: 'bg-black',
    textColor: 'text-white'
  },
  { 
    id: '6', 
    title: 'Echo Sound', 
    category: 'Product', 
    year: '2022', 
    image: '/img6.jpg',
    description: '智能音箱产品的工业设计与界面交互。',
    gridSpan: 'md:col-span-1',
    bgColor: 'bg-emerald-900',
    textColor: 'text-emerald-100'
  },
  { 
    id: '7', 
    title: 'Type Foundry', 
    category: 'Typography', 
    year: '2022', 
    image: '/img7.jpg',
    description: '一套开源字体的设计与发布网站。',
    gridSpan: 'md:col-span-1',
    bgColor: 'bg-gray-200',
    textColor: 'text-black'
  },
];

// --- 组件: HeaderBrand (修复版：始终显示黑色文字) ---
const HeaderBrand = ({ onNavigate, currentPage }: { onNavigate: (page: 'home' | 'all-projects' | 'about') => void, currentPage: string }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // 当滚动超过 50px 时切换背景状态
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 py-6 flex justify-center transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-md shadow-sm supports-[backdrop-filter]:bg-white/60' // 滚动时：毛玻璃
          : 'bg-transparent pointer-events-none' // 顶部时：透明背景，允许点击穿透
      }`}
    >
      <div 
        // 关键修改：移除 text-white 和 mix-blend-difference，改为 text-black
        // 这样在顶部白色渐变背景上，黑色文字会非常清晰
        className={`w-full max-w-screen-2xl px-6 flex justify-between items-center transition-colors duration-300 pointer-events-auto text-black`}
      >
        <div className="font-bold text-xl tracking-tight uppercase cursor-pointer" onClick={() => onNavigate('home')}>
          Seb Design Studio
        </div>
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <button 
              onClick={() => onNavigate('home')} 
              className={`transition-opacity ${currentPage === 'home' ? 'opacity-100 underline underline-offset-4' : 'opacity-70 hover:opacity-100'}`}
          >
              Home
          </button>
          <button 
              onClick={() => onNavigate('all-projects')} 
              className={`transition-opacity ${currentPage === 'all-projects' ? 'opacity-100 underline underline-offset-4' : 'opacity-70 hover:opacity-100'}`}
          >
              Work
          </button>
          <button 
              onClick={() => onNavigate('about')} 
              className={`transition-opacity ${currentPage === 'about' ? 'opacity-100 underline underline-offset-4' : 'opacity-70 hover:opacity-100'}`}
          >
              About
          </button>
          <button onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })} className="opacity-70 hover:opacity-100 transition-opacity">Contact</button>
        </nav>
        <button className="md:hidden">
          <div className={`space-y-1.5`}>
            {/* 汉堡菜单始终为黑色 */}
            <span className="block w-6 h-0.5 bg-black"></span>
            <span className="block w-6 h-0.5 bg-black"></span>
          </div>
        </button>
      </div>
    </header>
  );
};

// --- 组件: Hero (Home) ---
const Hero = () => {
  return (
    <section className="relative w-full h-screen flex flex-col justify-center bg-white text-black overflow-hidden">
      
      {/* 背景图区域 */}
      <div className="absolute top-0 right-0 w-full md:w-[65%] h-full z-0 pointer-events-none">
        <img 
            src="/hero.jpg" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-90 grayscale-[20%]"
        />
        
        {/* 1. 水平渐变遮罩 (保持左侧文字清晰) */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/50 to-transparent" />
        
        {/* 2. 顶部垂直渐变 (确保顶部导航栏区域是白色的，衬托黑色文字) */}
        <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white via-white/50 to-transparent" />

      </div>

      {/* 内容区域 */}
      <div className="w-full max-w-screen-2xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9]">
            UI & UX <br />
            PRODUCT <span className="text-gray-400"></span> <br />
            DESIGNER
          </h1>
          <div className="mt-12 flex flex-col md:flex-row gap-8 md:items-end">
            <p className="max-w-md text-lg md:text-xl text-gray-700 leading-relaxed font-medium">
              专注于打造具有视觉冲击力的数字体验。结合极简美学与流畅的交互动效，为品牌赋予生命力。
            </p>
            <div className="md:ml-auto pb-2">
              <ArrowDown className="w-8 h-8 animate-bounce text-black" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// --- 组件: ProjectRow (Home) ---
const ProjectRow = ({ project, index, onClick }: { project: Project; index: number; onClick: () => void }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      // hover:z-50 确保整个行在悬停时浮在其他行之上 (解决行与行之间的遮挡)
      className="group relative border-t border-gray-200 hover:bg-gray-50 transition-colors duration-300 cursor-pointer z-10 hover:z-50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <div className="flex flex-col md:flex-row items-baseline md:items-center justify-between py-12 px-6 max-w-screen-2xl mx-auto">
        {/* 关键修改：
          将这个左侧容器的 z-index 提升到 30，比右侧容器的 z-10 高。
          这样左侧容器内弹出的 absolute 卡片，就会自然地覆盖在右侧容器的日期之上。
        */}
        <div className="flex items-center gap-6 relative z-30">
          <span className="text-sm text-gray-400 font-mono">0{index + 1}</span>
          
          <div className="relative flex items-center">
            <h3 className="text-3xl md:text-5xl font-bold tracking-tight group-hover:translate-x-4 transition-transform duration-300">
              {project.title}
            </h3>

            {/* 还原你的代码位置：卡片现在在这里，跟随标题 */}
            <AnimatePresence>
              {isHovered && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8, rotate: -20, x: -30 }} 
                  animate={{ opacity: 1, scale: 1, rotate: -12.5, x: 0 }} 
                  exit={{ opacity: 0, scale: 0.8, rotate: -20 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  // 这里的 z-50 配合父容器的 z-30，确保它在这一行内也是最高的
                  className="hidden md:block absolute left-full ml-[120px] w-80 h-56 pointer-events-none z-50 shadow-2xl rounded-sm overflow-hidden bg-gray-900 origin-bottom-left"
                  style={{ top: '50%', marginTop: '-7rem' }}
                >
                  <div className="w-full h-full flex flex-col items-center justify-center text-white relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black opacity-90 z-0"></div>
                      <div className="z-10 text-center px-6 transform rotate-0">
                          <span className="block text-2xl font-bold mb-2 leading-tight">{project.title}</span>
                          <span className="text-xs uppercase tracking-widest text-gray-400 border-t border-gray-600 pt-2 inline-block">{project.category}</span>
                      </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        
        {/* 右侧容器：保持 z-10，比左侧低，所以会被左侧延伸过来的卡片覆盖 */}
        <div className="flex items-center gap-8 mt-4 md:mt-0 relative z-10">
          <span className="text-sm md:text-base text-gray-500 uppercase tracking-widest">{project.category}</span>
          <span className="text-sm font-mono text-gray-400">{project.year}</span>
          <ArrowUpRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity -ml-6 group-hover:ml-0 duration-300" />
        </div>
      </div>
    </motion.div>
  );
};

// --- 组件: ProjectList (Home) ---
const ProjectList = ({ onNavigate, onProjectClick }: { onNavigate: () => void, onProjectClick: (id: string) => void }) => {
  return (
    <section id="projects" className="bg-white pb-20">
      <div className="max-w-screen-2xl mx-auto px-6 mb-12">
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">Selected Works</h2>
      </div>
      <div className="w-full">
        {projectsData.slice(0, 4).map((project, index) => (
          <ProjectRow key={project.id} project={project} index={index} onClick={() => onProjectClick(project.id)} />
        ))}
      </div>
      <div className="border-t border-gray-200"></div>
      <div className="flex justify-center mt-12">
        <button 
          onClick={onNavigate}
          className="px-8 py-3 border border-black rounded-full hover:bg-black hover:text-white transition-all uppercase text-sm font-bold tracking-wider"
        >
          View All Projects
        </button>
      </div>
    </section>
  );
};

// --- 组件: About Page ---
const About = () => {
  const services = [
    { title: "Art Direction", desc: "Guiding the visual language of brands with a focus on aesthetics." },
    { title: "Web Design", desc: "Creating intuitive and beautiful digital interfaces." },
    { title: "Development", desc: "Bringing designs to life with clean, performant code." },
    { title: "Branding", desc: "Building memorable identities that stand the test of time." }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="min-h-screen bg-white pt-32 pb-20 px-6 max-w-screen-2xl mx-auto"
    >
      <div className="mb-20">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8">
          I'm William.
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
           <div className="md:col-span-7">
              <p className="text-xl md:text-2xl leading-relaxed text-gray-800 font-medium">
                A multidisciplinary designer and developer based in Shanghai. I help companies and startups build digital products that are not only functional but also visually compelling.
              </p>
              <p className="mt-6 text-lg text-gray-500 leading-relaxed">
                With over 5 years of experience in the creative industry, I've had the privilege of working with a diverse range of clients, from fashion brands to tech startups. My approach is rooted in minimalism and user-centric design principles.
              </p>
           </div>
           <div className="md:col-span-5 flex flex-col justify-end">
               <div className="w-full aspect-[3/4] bg-stone-200 rounded-sm relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gray-300 flex items-center justify-center">
                    <span className="text-gray-500 font-medium">Profile Image Placeholder</span>
                  </div>
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
               </div>
               <div className="flex justify-between mt-4 text-xs uppercase tracking-widest text-gray-400">
                  <span>Shanghai, CN</span>
                  <span>Est. 2026</span>
               </div>
           </div>
        </div>
      </div>

      <div className="border-t border-gray-200 my-20"></div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
         <div className="md:col-span-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400">Services</h2>
         </div>
         <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {services.map((s, i) => (
               <div key={i}>
                  <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
                  <p className="text-gray-500">{s.desc}</p>
               </div>
            ))}
         </div>
      </div>

       <div className="border-t border-gray-200 my-20"></div>

       <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
         <div className="md:col-span-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400">Experience</h2>
         </div>
         <div className="md:col-span-8 space-y-8">
            <div className="flex justify-between items-baseline border-b border-gray-100 pb-8">
               <div>
                  <h3 className="text-2xl font-bold">Senior Designer</h3>
                  <p className="text-gray-500 mt-1">Creative Agency, Shanghai</p>
               </div>
               <span className="font-mono text-gray-400">2023 - Present</span>
            </div>
            <div className="flex justify-between items-baseline border-b border-gray-100 pb-8">
               <div>
                  <h3 className="text-2xl font-bold">Freelance Developer</h3>
                  <p className="text-gray-500 mt-1">Self-employed</p>
               </div>
               <span className="font-mono text-gray-400">2021 - 2023</span>
            </div>
            <div className="flex justify-between items-baseline border-b border-gray-100 pb-8">
               <div>
                  <h3 className="text-2xl font-bold">Junior Designer</h3>
                  <p className="text-gray-500 mt-1">Tech Start-up</p>
               </div>
               <span className="font-mono text-gray-400">2019 - 2021</span>
            </div>
         </div>
      </div>
      
    </motion.div>
  );
};

// --- 组件: AllProjects Page ---
const AllProjects = ({ onProjectClick }: { onProjectClick: (id: string) => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="min-h-screen bg-white pt-24 pb-20 px-4 md:px-8 max-w-screen-2xl mx-auto"
    >
      <div className="flex flex-col md:flex-row justify-between items-start mb-20">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">Williams<span className="text-black">_</span></h1>
        <div className="mt-8 md:mt-0 max-w-xl text-right">
            <h2 className="text-xl md:text-2xl font-medium leading-relaxed text-gray-800">
                Enthusiast of designing websites from sketch to implementation into live versions.
                <br />
                <span className="text-gray-400">Ready to meet client expectations as a freelancer or full-time project manager.</span>
            </h2>
            <div className="mt-4 flex justify-end">
                <div className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center">
                    <ArrowDown className="w-4 h-4" />
                </div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px] md:auto-rows-[400px]">
        {projectsData.map((project, index) => (
            <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onProjectClick(project.id)}
                className={`group relative p-8 flex flex-col justify-between cursor-pointer overflow-hidden rounded-sm transition-transform hover:scale-[0.99] duration-500 ${project.gridSpan || 'md:col-span-1'} ${project.bgColor || 'bg-gray-100'} ${project.textColor || 'text-black'}`}
            >
                <div className="z-10 relative">
                    <div className="text-xs uppercase tracking-widest opacity-60 mb-2">{project.category}</div>
                    <h3 className="text-2xl md:text-3xl font-bold leading-tight">{project.title}</h3>
                </div>

                {project.id === '3' && (
                   <div className="absolute right-0 bottom-0 w-32 h-32 bg-yellow-400 blur-2xl opacity-50 rounded-full" />
                )}
                
                {['1', '5'].includes(project.id) && (
                   <div className="absolute inset-0 z-0 opacity-60 group-hover:opacity-80 transition-opacity bg-gray-800" />
                )}
                
                <div className="z-10 relative flex justify-between items-end">
                    <span className="text-sm font-mono opacity-60">{project.year}</span>
                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                        <ArrowUpRight className="w-5 h-5" />
                    </div>
                </div>
            </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

// --- 组件: ProjectDetail Page ---
const ProjectDetail = ({ projectId, onBack }: { projectId: string; onBack: () => void }) => {
  const project = projectsData.find(p => p.id === projectId) || projectsData[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="min-h-screen bg-white"
    >
      <div className="pt-24 px-6 md:px-12 max-w-screen-2xl mx-auto">
        <button 
            onClick={onBack}
            className="group flex items-center gap-2 text-sm uppercase tracking-widest text-gray-500 hover:text-black transition-colors mb-12"
        >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Projects
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
            <div className="md:col-span-8">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 leading-none">
                    {project.title}
                </h1>
            </div>
            <div className="md:col-span-4 flex flex-col justify-end">
                <p className="text-xl leading-relaxed text-gray-700">
                    {project.description}
                </p>
            </div>
        </div>

        <div className="border-t border-gray-200 py-8 grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
            <div>
                <span className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Year</span>
                <span className="text-lg font-medium">{project.year}</span>
            </div>
            <div>
                <span className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Client</span>
                <span className="text-lg font-medium">{project.title.split(' ')[0]} Corp</span>
            </div>
            <div>
                <span className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Service</span>
                <span className="text-lg font-medium">{project.category}</span>
            </div>
             <div>
                <span className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Website</span>
                <a href="#" className="text-lg font-medium underline decoration-gray-300 hover:decoration-black transition-all">Visit Live</a>
            </div>
        </div>
      </div>

      <div className="w-full bg-gray-100 py-20">
           <div className="max-w-screen-2xl mx-auto px-6 space-y-20">
               <div className="w-full aspect-video bg-gray-300 rounded-sm flex items-center justify-center">
                    <span className="text-gray-500 text-lg">Main Project Visual</span>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="aspect-[4/5] bg-gray-800 rounded-sm flex items-center justify-center text-white">
                        <span className="opacity-50">Mobile View</span>
                    </div>
                    <div className="aspect-[4/5] bg-gray-200 rounded-sm flex items-center justify-center">
                        <span className="text-gray-500">Detail Shot</span>
                    </div>
               </div>
               <div className="w-full aspect-[21/9] bg-stone-200 rounded-sm flex items-center justify-center">
                    <span className="text-gray-500">Wide Concept Layout</span>
               </div>
           </div>
      </div>

      <div className="px-6 py-24 bg-white text-center">
          <h3 className="text-gray-400 text-sm uppercase tracking-widest mb-4">Next Project</h3>
          <h2 className="text-4xl md:text-6xl font-bold cursor-pointer hover:opacity-50 transition-opacity">
            Mono Architecture
          </h2>
      </div>

    </motion.div>
  );
};

// --- 组件: Cooperation (Footer) ---
const Cooperation = () => {
  return (
    <section id="contact" className="bg-black text-white px-6 py-24 md:py-32 rounded-t-[3rem] -mt-10 relative z-10">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between">
        <div className="mb-12 md:mb-0">
          <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            Let's work <br />
            <span className="text-gray-500">together.</span>
          </h2>
          <a 
            href="mailto:hello@william.design" 
            className="inline-flex items-center gap-3 text-2xl hover:text-gray-300 transition-colors border-b border-white/30 pb-1"
          >
            <Mail className="w-6 h-6" />
            hello@Seb.design
          </a>
        </div>

        <div className="flex flex-col justify-end gap-8">
            <div className="space-y-4">
                <h3 className="text-gray-500 uppercase text-sm tracking-widest">Socials</h3>
                <div className="flex gap-4">
                    <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><Twitter className="w-5 h-5"/></a>
                    <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><Instagram className="w-5 h-5"/></a>
                    <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><Globe className="w-5 h-5"/></a>
                </div>
            </div>
            
            <div className="md:text-right">
                <p className="text-gray-500 text-sm">Based in Shanghai, China</p>
                <p className="text-gray-500 text-sm mt-1">© 2026 SEB Design. All rights reserved.</p>
            </div>
        </div>
      </div>
    </section>
  );
};

// --- 主页面: App ---
export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'all-projects' | 'project-detail' | 'about'>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const handleNavigate = (page: 'home' | 'all-projects' | 'about') => {
    window.scrollTo(0, 0);
    setCurrentPage(page);
  };

  const handleProjectClick = (id: string) => {
    setSelectedProjectId(id);
    setCurrentPage('project-detail');
  };

  return (
    <main className="font-sans antialiased selection:bg-black selection:text-white bg-white min-h-screen">
      <HeaderBrand onNavigate={handleNavigate} currentPage={currentPage} />
      
      <AnimatePresence mode="wait">
        {currentPage === 'home' && (
          <motion.div key="home" exit={{ opacity: 0 }}>
            <Hero />
            <ProjectList onNavigate={() => handleNavigate('all-projects')} onProjectClick={handleProjectClick} />
            <Cooperation />
          </motion.div>
        )}

        {currentPage === 'all-projects' && (
          <motion.div key="all-projects" exit={{ opacity: 0 }}>
             <AllProjects onProjectClick={handleProjectClick} />
             <Cooperation />
          </motion.div>
        )}

        {currentPage === 'project-detail' && selectedProjectId && (
          <motion.div key="project-detail" exit={{ opacity: 0 }}>
             <ProjectDetail projectId={selectedProjectId} onBack={() => handleNavigate('all-projects')} />
             <Cooperation />
          </motion.div>
        )}

        {currentPage === 'about' && (
          <motion.div key="about" exit={{ opacity: 0 }}>
             <About />
             <Cooperation />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}