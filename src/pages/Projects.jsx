import React, { useState, useEffect } from 'react'
import { FolderOpen, Search, X, Filter, RotateCcw, Calendar, ExternalLink, Github, Maximize2, Clock, AlertCircle, Lightbulb, Trophy, BookOpen, ChevronRight, Star, ArrowRight, Code2, Mail, Linkedin } from 'lucide-react'

const Projects = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState('recent')
  const [selectedProject, setSelectedProject] = useState(null)

  const projectsData = [
    {
        id: 1,
        title: "Clinic Inventory Management",
        category: "academic",
        date: "2025-03-15",
        duration: "1 month",
        shortDescription: "A simple web app to track and manage clinic inventory efficiently.",
        fullDescription: "A web application designed to help a clinic manage medical and dental supplies. Users can add, update, and monitor stock levels.",
        image: "/images/project-3.png",
        imageAlt: "Clinicore - Clinic Inventory Management System",
        technologies: ["Visual Basic", "MySQL", "Figma"],
        challenges: ["Keeping track of all items easily", "Making the interface simple to use", "Saving data without a backend"],
        solutions: ["Created clear categories for supplies", "Designed a clean dashboard", "Used Local Storage to save data on the browser"],
        outcomes: ["Easier inventory tracking for the clinic", "All items organized in one place"],
        lessonsLearned: ["Simple interfaces are often the most effective", "Organizing data properly makes management easier"],
        githubUrl: "https://github.com/hxnnhlfr",
        liveUrl: "#"
    },
    {
        id: 2,
        title: "Responsive Portfolio Website",
        category: "academic",
        date: "2026-01-19",
        duration: "3 days",
        shortDescription: "Modern, mobile-first portfolio website with interactive elements.",
        fullDescription: "A personal portfolio website designed to showcase my development journey and projects.",
        image: "/images/project-2.png",
        imageAlt: "Portfolio design",
        technologies: ["React.JS", "Tailwind CSS", "Lucide Icons"],
        challenges: ["Making animations smooth", "Consistency across browsers"],
        solutions: ["Used efficient scroll animations", "Applied CSS tricks"],
        outcomes: ["Site runs fast and smooth"],
        lessonsLearned: ["Design for mobile first", "Performance matters"],
        githubUrl: "https://github.com/hxnnhlfr",
        liveUrl: "#"
    },
    {
        id: 3,
        title: "Beach Resort Reservation System",
        category: "personal",
        date: "2023-10-01",
        duration: "2 months",
        shortDescription: "A web application that streamlines booking and managing reservations for a beach resort",
        fullDescription: "This system allows users to view available rooms, make reservations, and manage bookings online.",
        image: "/images/vista.jpg",
        imageAlt: "Vista Dal Mare Beach Resort",
        technologies: ["HTML5", "CSS3"],
        challenges: ["Managing real-time availability", "Authentication"],
        solutions: ["Used Firebase Realtime Database", "Implemented Firebase Auth"],
        outcomes: ["Reduced booking errors", "Admin efficiency"],
        lessonsLearned: ["Real-time databases are crucial", "UX matters"],
        githubUrl: "https://github.com/hxnnhlfr",
        liveUrl: "#"
    }
  ]

  useEffect(() => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in, .slide-up, .scale-in').forEach(el => {
        observer.observe(el);
    });

    return () => observer.disconnect();
  }, [searchQuery, categoryFilter, sortOrder])

  const filteredProjects = projectsData
    .filter(p => categoryFilter === 'all' || p.category === categoryFilter)
    .filter(p => {
        const text = `${p.title} ${p.shortDescription} ${p.technologies.join(' ')}`.toLowerCase()
        return text.includes(searchQuery.toLowerCase())
    })
    .sort((a, b) => {
        if (sortOrder === 'recent') return new Date(b.date) - new Date(a.date)
        if (sortOrder === 'oldest') return new Date(a.date) - new Date(b.date)
        return a.title.localeCompare(b.title)
    })

  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary-600 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl"></div>
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center fade-in">
            <div className="inline-flex items-center gap-2 bg-secondary-50 text-secondary-700 px-4 py-2 rounded-full mb-6">
              <FolderOpen className="w-4 h-4" />
              <span className="text-sm font-medium">Portfolio Showcase</span>
            </div>
            <h1 className="font-headline font-bold text-text-primary mb-6">My <span className="text-gradient">Projects</span></h1>
            <p className="text-lg text-text-muted mb-8 leading-relaxed max-w-2xl mx-auto">
              A collection of projects that demonstrate my technical skills and continuous learning journey.
            </p>
            <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div>
                <div className="text-3xl font-headline font-bold text-primary-500 mb-1">{projectsData.length}</div>
                <div className="text-sm text-text-muted">Total Projects</div>
              </div>
              <div>
                <div className="text-3xl font-headline font-bold text-secondary-600 mb-1">10+</div>
                <div className="text-sm text-text-muted">Technologies</div>
              </div>
              <div>
                <div className="text-3xl font-headline font-bold text-accent-600 mb-1">2024</div>
                <div className="text-sm text-text-muted">Active Year</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-12 bg-surface">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            <div className="mb-6 fade-in">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input 
                  type="text" 
                  placeholder="Search projects by name, technology, or description..."
                  className="input pl-12 pr-12 w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-text-muted hover:text-primary-500"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 fade-in">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-text-secondary" />
                <span className="text-sm font-medium text-text-secondary">Filter:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {['all', 'academic', 'personal'].map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${categoryFilter === cat ? 'bg-primary-500 text-surface' : 'bg-surface text-text-secondary hover:bg-primary-50'}`}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)} Projects
                  </button>
                ))}
              </div>

              <div className="ml-auto flex items-center gap-2">
                <span className="text-sm font-medium text-text-secondary">Sort by:</span>
                <select 
                  className="input py-2 px-3 text-sm"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                >
                  <option value="recent">Most Recent</option>
                  <option value="oldest">Oldest First</option>
                  <option value="name">Name (A-Z)</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-custom">
          {filteredProjects.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((p, i) => (
                <ProjectCard key={p.id} project={p} delay={`stagger-delay-${i % 3}`} onOpen={() => setSelectedProject(p)} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 bg-accent-100 rounded-full flex items-center justify-center">
                <Search className="w-12 h-12 text-accent-600" />
              </div>
              <h3 className="font-headline font-semibold text-2xl text-text-primary mb-3">No Projects Found</h3>
              <button 
                onClick={() => {setSearchQuery(''); setCategoryFilter('all');}}
                className="btn btn-secondary"
              >
                <RotateCcw className="w-5 h-5" /> Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </>
  )
}

const ProjectCard = ({ project, delay, onOpen }) => (
  <div className={`card-interactive scale-in ${delay}`} onClick={onOpen}>
    <div className="relative h-48 mb-4 rounded-lg overflow-hidden group">
      <img src={project.image} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-text-primary/80 to-transparent"></div>
      <div className="absolute bottom-4 left-4">
        <span className={`badge badge-${project.category === 'academic' ? 'primary' : 'secondary'}`}>
            {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
        </span>
      </div>
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="w-10 h-10 bg-surface rounded-lg flex items-center justify-center shadow-medium">
          <Maximize2 className="w-5 h-5 text-primary-500" />
        </button>
      </div>
    </div>
    <h3 className="font-headline font-semibold text-xl text-text-primary mb-2">{project.title}</h3>
    <p className="text-text-muted mb-4 line-clamp-2">{project.shortDescription}</p>
    <div className="flex flex-wrap gap-2 mb-4">
      {project.technologies.map(t => <span key={t} className="badge badge-secondary text-xs">{t}</span>)}
    </div>
    <div className="flex items-center justify-between pt-4 border-t border-accent-200">
      <span className="text-sm text-text-muted flex items-center gap-1">
        <Calendar className="w-4 h-4" /> {project.date}
      </span>
      <div className="flex gap-2">
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-secondary-50 rounded-lg flex items-center justify-center">
          <Github className="w-4 h-4 text-secondary-600" />
        </a>
      </div>
    </div>
  </div>
)

const ProjectModal = ({ project, onClose }) => (
  <div className="fixed inset-0 bg-text-primary/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
    <div className="bg-surface rounded-2xl shadow-strong max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
            <button onClick={onClose} className="absolute top-4 right-4 z-10 w-10 h-10 bg-surface/90 rounded-lg flex items-center justify-center shadow-medium">
                <X className="w-6 h-6" />
            </button>
            <div className="relative h-64 md:h-80 overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-text-primary/80 to-transparent"></div>
            </div>
            <div className="p-6 md:p-8">
                <h2 className="font-headline font-bold text-3xl text-text-primary mb-3">{project.title}</h2>
                <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted mb-6">
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {project.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {project.duration}</span>
                </div>
                <div className="mb-6">
                    <h3 className="font-headline font-semibold text-lg text-text-primary mb-3">Overview</h3>
                    <p className="text-text-muted leading-relaxed">{project.fullDescription}</p>
                </div>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <h3 className="font-headline font-semibold text-lg text-text-primary mb-3 flex items-center gap-2"><AlertCircle className="w-5 h-5 text-warning-500" /> Challenges</h3>
                        <ul className="space-y-2">
                            {project.challenges.map(c => <li key={c} className="text-text-muted text-sm flex items-start gap-2"><ChevronRight className="w-4 h-4 text-primary-500 mt-0.5" /> {c}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-headline font-semibold text-lg text-text-primary mb-3 flex items-center gap-2"><Lightbulb className="w-5 h-5 text-success-700" /> Solutions</h3>
                        <ul className="space-y-2">
                            {project.solutions.map(s => <li key={s} className="text-text-muted text-sm flex items-start gap-2"><Star className="w-4 h-4 text-success-700 mt-0.5" /> {s}</li>)}
                        </ul>
                    </div>
                </div>
                <div className="flex flex-wrap gap-4 pt-6 border-t border-accent-200">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary flex-1 sm:flex-initial">
                        <Github className="w-5 h-5" /> <span>View Code</span>
                    </a>
                </div>
            </div>
        </div>
    </div>
  </div>
)

export default Projects
