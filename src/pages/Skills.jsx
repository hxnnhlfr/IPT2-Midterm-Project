import React, { useState, useEffect } from 'react'
import { Code2, Grid3X3, Code, Layers, Wrench, Users, Terminal, Braces, FileCode, Database, Coffee, Cpu, Server, Palette, LayoutGrid, GitBranch, Github, Figma, Users2, MessageCircle, ClipboardList, Lightbulb, Handshake, Clock, Folder, Mail } from 'lucide-react'

const Skills = () => {
  const [filter, setFilter] = useState('all')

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
  }, [filter]);

  const filterButtons = [
    { id: 'all', label: 'All Skills', icon: Grid3X3 },
    { id: 'programming', label: 'Programming', icon: Code },
    { id: 'frameworks', label: 'Frameworks', icon: Layers },
    { id: 'tools', label: 'Tools', icon: Wrench },
    { id: 'leadership', label: 'Leadership', icon: Users },
  ]

  const skills = [
    { id: 1, category: 'programming', title: 'HTML/CSS', level: 90, label: 'Advanced', icon: Code2, color: 'primary', projects: 8, exp: '3 years', details: 'Building web pages using proper structure' },
    { id: 2, category: 'programming', title: 'JavaScript', level: 85, label: 'Advanced', icon: Braces, color: 'warning', projects: 7, exp: '2 years', details: 'Add interactive features to websites.' },
    { id: 3, category: 'programming', title: 'Python', level: 5, label: 'Starter', icon: FileCode, color: 'secondary', projects: 1, exp: '1 month', details: 'Basic syntax' },
    { id: 4, category: 'programming', title: 'MySQL', level: 75, label: 'Intermediate', icon: Database, color: 'accent', projects: 4, exp: '2 years', details: 'Create databases and run queries.' },
    { id: 5, category: 'programming', title: 'Java', level: 70, label: 'Intermediate', icon: Coffee, color: 'error', projects: 3, exp: '1 year', details: 'Use object-oriented programming for small projects.' },
    { id: 6, category: 'programming', title: 'C++', level: 10, label: 'Starter', icon: Cpu, color: 'success', projects: 2, exp: '1 year', details: 'Basic syntax' },
    { id: 7, category: 'frameworks', title: 'Node.js', level: 45, label: 'Beginner', icon: Server, color: 'success', projects: 2, exp: '1 year', details: 'Build simple servers and APIs.' },
    { id: 8, category: 'frameworks', title: 'Tailwind CSS', level: 50, label: 'Beginner', icon: Palette, color: 'primary', projects: 6, exp: '3 months', details: 'Style websites using utility classes.' },
    { id: 9, category: 'frameworks', title: 'Bootstrap', level: 30, label: 'Beginner', icon: LayoutGrid, color: 'secondary', projects: 3, exp: '3 months', details: 'Use ready-made layouts and components.' },
    { id: 10, category: 'tools', title: 'Git', level: 75, label: 'Advanced', icon: GitBranch, color: 'success', details: 'Track changes and manage code versions.' },
    { id: 11, category: 'tools', title: 'GitHub', level: 80, label: 'Advanced', icon: Github, color: 'secondary', details: 'Share code and collaborate online.' },
    { id: 12, category: 'tools', title: 'VS Code', level: 90, label: 'Advanced', icon: Code, color: 'accent', details: 'Write and Debug code.' },
    { id: 13, category: 'tools', title: 'Figma', level: 70, label: 'Intermediate', icon: Figma, color: 'primary', details: 'UI design, prototyping' },
    { id: 14, category: 'leadership', title: 'Team Leadership', level: 95, label: 'Expert', icon: Users2, color: 'primary', exp: '2+ years', details: 'Led teams of 12+ members' },
    { id: 15, category: 'leadership', title: 'Communication', level: 80, label: 'Advanced', icon: MessageCircle, color: 'secondary', details: 'Public speaking, active listening' },
    { id: 16, category: 'leadership', title: 'Project Management', level: 85, label: 'Advanced', icon: ClipboardList, color: 'accent', exp: '20+ events', details: 'Planning, coordination' },
    { id: 17, category: 'leadership', title: 'Problem Solving', level: 88, label: 'Advanced', icon: Lightbulb, color: 'warning', details: 'Critical thinking, debugging mindset' },
    { id: 18, category: 'leadership', title: 'Collaboration', level: 92, label: 'Expert', icon: Handshake, color: 'success', details: 'Teamwork, conflict resolution' },
    { id: 19, category: 'leadership', title: 'Time Management', level: 95, label: 'Expert', icon: Clock, color: 'error', details: 'Prioritization, deadline management' },
  ]

  const filteredSkills = filter === 'all' ? skills : skills.filter(s => s.category === filter)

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
              <Code2 className="w-4 h-4" />
              <span className="text-sm font-medium">Technical Competencies</span>
            </div>

            <h1 className="font-headline font-bold text-text-primary mb-6">
              Skills <span className="text-gradient">&</span> Expertise
            </h1>

            <p className="text-lg text-text-muted mb-8 leading-relaxed max-w-2xl mx-auto">
              An overview of my technical and leadership skills. Each skill shows my hands-on experience and ongoing learning.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {filterButtons.map(btn => (
                <button 
                  key={btn.id}
                  onClick={() => setFilter(btn.id)}
                  className={`btn px-4 py-2 rounded-full text-sm flex items-center gap-2 transition-all ${filter === btn.id ? 'bg-primary-500 text-surface shadow-strong' : 'bg-surface text-text-secondary hover:bg-primary-50'}`}
                >
                  <btn.icon className="w-4 h-4" />
                  <span>{btn.label}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              <StatItem value="8+" label="Languages" color="primary" />
              <StatItem value="6+" label="Frameworks" color="secondary" />
              <StatItem value="10+" label="Tools" color="accent" />
              <StatItem value="5+" label="Soft Skills" color="success" />
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-surface pt-0">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSkills.map((skill, index) => (
              <SkillItem key={skill.id} {...skill} delay={`stagger-delay-${index % 4}`} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom text-center">
          <div className="fade-in">
            <h2 className="font-headline font-bold text-text-primary mb-4">Ready to Collaborate?</h2>
            <p className="text-lg text-text-muted mb-8">Let's discuss how my skills can contribute to your next project or team</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/projects" className="btn btn-primary">
                <Folder className="w-5 h-5" />
                <span>View My Projects</span>
              </a>
              <a href="/#contact" className="btn btn-secondary">
                <Mail className="w-5 h-5" />
                <span>Get In Touch</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

const StatItem = ({ value, label, color }) => (
  <div className="text-center">
    <div className={`text-3xl font-headline font-bold text-${color}-500 mb-1`}>{value}</div>
    <div className="text-sm text-text-muted">{label}</div>
  </div>
)

const SkillItem = ({ title, level, label, icon: Icon, color, projects, exp, details, delay }) => (
  <div className={`card-interactive scale-in ${delay}`}>
    <div className="flex items-start justify-between mb-4">
      <div className="flex items-center gap-3">
        <div className={`w-12 h-12 bg-${color}-50 rounded-lg flex items-center justify-center`}>
          <Icon className={`w-6 h-6 text-${color}-600`} />
        </div>
        <div>
          <h3 className="font-headline font-semibold text-text-primary">{title}</h3>
          <span className="text-sm text-text-muted">{label}</span>
        </div>
      </div>
      <span className={`badge badge-${color === 'primary' ? 'primary' : 'secondary'}`}>{level}%</span>
    </div>
    <div className="skill-bar mb-3">
      <div className="skill-progress" style={{ width: `${level}%` }}></div>
    </div>
    <div className="flex items-center justify-between text-sm">
      {projects && <span className="text-text-muted">Projects: {projects}</span>}
      {exp && <span className="text-success-700 font-medium">{exp} experience</span>}
    </div>
    <p className="text-sm text-text-muted mt-3">{details}</p>
  </div>
)

export default Skills
