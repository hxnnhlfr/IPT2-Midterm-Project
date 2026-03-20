import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, ArrowRight, Mail, Code, Users, Code2, Braces, Terminal, Component, GitBranch, Trophy, Target, Rocket, BookOpen, Folder, Lightbulb, Users2, TrendingUp, Download, Linkedin, Github } from 'lucide-react'

const Home = () => {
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
  }, []);

  return (
    <>
      <section id="hero" className="pt-32 pb-16 md:pt-40 md:pb-24 lg:pt-48 lg:pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-600 rounded-full blur-3xl"></div>
        </div>

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="fade-in">
              <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 px-4 py-2 rounded-full mb-6">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">Available for Opportunities</span>
              </div>

              <h1 className="font-headline font-bold text-text-primary mb-6">
                Hi, I'm <span className="text-gradient">Hannah</span>
              </h1>
              
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-headline font-semibold text-text-secondary mb-6">
                Leader. Developer. Problem Solver.
              </h2>

              <p className="text-lg text-text-muted mb-8 leading-relaxed">
                I started joining organizations during my first year in college as part of the Image Publication team, where I discovered my passion for digital design and creative work. As I gained experience and confidence, I continued serving the organization and became a PADC Officer during my second and third year. Through these roles, I learned leadership, teamwork, responsibility, and time management, which helped shape me both as a student and as an individual.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <Link to="/projects" className="btn btn-primary">
                  <span>View My Work</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a href="#contact" className="btn btn-outline">
                  <Mail className="w-5 h-5" />
                  <span>Get In Touch</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-headline font-bold text-primary-500 mb-1">3+</div>
                  <div className="text-sm text-text-muted">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-headline font-bold text-secondary-600 mb-1">5+</div>
                  <div className="text-sm text-text-muted">Technologies</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-headline font-bold text-accent-600 mb-1">3</div>
                  <div className="text-sm text-text-muted">Years Leading</div>
                </div>
              </div>
            </div>

            <div className="slide-up stagger-delay-1 relative">
              <div className="relative">
                <div className="relative w-full aspect-square max-w-md mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-2xl transform rotate-6"></div>
                  <div className="absolute inset-0 bg-surface rounded-2xl shadow-strong overflow-hidden">
                    <img 
                      src="/images/profile.jpg" 
                      alt="Hannah C. Alfaro"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="absolute -top-4 -left-4 bg-surface rounded-xl shadow-medium p-3 animate-pulse-slow">
                  <div className="flex items-center gap-2">
                    <Code className="w-5 h-5 text-primary-500" />
                    <span className="text-sm font-medium text-text-primary">Developer</span>
                  </div>
                </div>

                <div className="absolute -bottom-4 -right-4 bg-surface rounded-xl shadow-medium p-3 animate-pulse-slow" style={{ animationDelay: '1s' }}>
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-secondary-600" />
                    <span className="text-sm font-medium text-text-primary">Leader</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills-preview" className="section bg-surface">
        <div className="container-custom">
          <div className="text-center mb-12 fade-in">
            <h2 className="font-headline font-bold text-text-primary mb-4">Technical Arsenal</h2>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">
              A growing collection of technologies and frameworks that power my projects
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <SkillCard icon={Code2} title="HTML/CSS" level={90} label="Advanced" color="primary" />
            <SkillCard icon={Braces} title="JavaScript" level={85} label="Advanced" color="warning" />
            <SkillCard icon={Terminal} title="Python" level={15} label="Starter" color="secondary" />
            <SkillCard icon={Component} title="React" level={5} label="Starter" color="accent" />
            <SkillCard icon={GitBranch} title="Git" level={85} label="Advanced" color="success" />
            <SkillCard icon={Trophy} title="Leadership" level={95} label="Expert" color="primary" />
          </div>

          <div className="text-center mt-12">
            <Link to="/skills" className="btn btn-secondary">
              <span>Explore All Skills</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section id="journey" className="section">
        <div className="container-custom">
          <div className="text-center mb-12 fade-in">
            <h2 className="font-headline font-bold text-text-primary mb-4">My Journey</h2>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">
              A story of continuous growth and transformation
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <TimelineItem 
              icon={Users} 
              title="PADC Officer" 
              date="2024-Present" 
              description="Led organizational initiatives, managed members, and developed communication strategies that impacted hundreds of students."
              tags={['Team Management', 'Event Planning', 'Communication']}
              color="primary"
            />
            <TimelineItem 
              icon={Code} 
              title="Programming Journey Begins" 
              date="2023" 
              description="Discovered passion for coding through academic projects. Started with HTML/CSS and expanded to JavaScript and Python."
              tags={['HTML/CSS', 'JavaScript', 'Python']}
              color="secondary"
              delay="stagger-delay-1"
            />
            <TimelineItem 
              icon={Rocket} 
              title="First Major Projects" 
              date="2024" 
              description="Built responsive websites, added interactive features, and learned modern development tools."
              tags={['React', 'Git', 'Responsive Design']}
              color="accent"
              delay="stagger-delay-2"
            />
            <TimelineItem 
              icon={Target} 
              title="Looking Forward" 
              date="2025+" 
              description="Aiming to use leadership and technical skills to create meaningful tech solutions."
              tags={['Full-Stack Development', 'Team Collaboration', 'Innovation']}
              color="success"
              delay="stagger-delay-3"
            />
          </div>

          <div className="text-center mt-12">
            <Link to="/about" className="btn btn-outline">
              <span>Read Full Story</span>
              <BookOpen className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section id="featured-projects" className="section bg-surface">
        <div className="container-custom">
          <div className="text-center mb-12 fade-in">
            <h2 className="font-headline font-bold text-text-primary mb-4">Featured Projects</h2>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">
              Sample projects showing my technical skills and how I solve problems
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard 
              title="Responsive Portfolio Website"
              description="Modern portfolio website with interactive elements. "
              image="/images/project-2.png"
              tags={["React.JS", "Tailwind CSS", "Lucide Icons"]}
              category="Academic"
            />
            <ProjectCard 
              title="Clinic Inventory Management"
              description="A simple web app to track and manage clinic inventory efficiently"
              image="/images/project-3.png"
              tags={["Visual Basic", "MySQL", "Figma"]}
              category="Personal"
              delay="stagger-delay-1"
            />
            <ProjectCard 
              title="Beach Resort Reservation System"
              description="A web application that streamlines booking and managing reservations for a beach resort"
              image="/images/vista.jpg"
              tags={["HTML5", "CSS3"]}
              category="Academic"
              delay="stagger-delay-2"
            />
          </div>

          <div className="text-center mt-12">
            <Link to="/projects" className="btn btn-primary">
              <span>View All Projects</span>
              <Folder className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section id="value-proposition" className="section">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="card bg-gradient-to-br from-primary-50 to-secondary-50 border-2 border-accent-300">
              <div className="text-center mb-8">
                <h2 className="font-headline font-bold text-text-primary mb-4">Why Work With Me?</h2>
                <p className="text-lg text-text-muted">
                  I bring a unique combination of skills that bridges leadership and technology
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <ValueCard icon={Lightbulb} title="Problem Solver" description="Approach challenges with creative solutions backed by analytical thinking" color="primary" />
                <ValueCard icon={Users2} title="Team Player" description="Leadership experience translates to effective collaboration and communication" color="primary" />
                <ValueCard icon={TrendingUp} title="Fast Learner" description="Continuously expanding technical skills with dedication and enthusiasm" color="primary" />
              </div>

              <div className="text-center mt-8">
                <Link to="/reflection" className="btn btn-secondary">
                  <span>Read My Reflections</span>
                  <BookOpen className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section bg-surface">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <div className="fade-in">
              <h2 className="font-headline font-bold text-text-primary mb-4">Let's Connect</h2>
              <p className="text-lg text-text-muted mb-8">
                I'm always open to discussing new opportunities, collaborations, or just connecting with fellow developers and leaders.
              </p>

              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <a href="mailto:alfaroh.nn.h@gmail.com" className="btn btn-primary">
                  <Mail className="w-5 h-5" />
                  <span>Email Me</span>
                </a>
                <a href="https://www.linkedin.com/in/hannah-alfaro-2940b6359/" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  <Linkedin className="w-5 h-5" />
                  <span>LinkedIn</span>
                </a>
                <a href="https://github.com/hxnnhlfr" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  <Github className="w-5 h-5" />
                  <span>GitHub</span>
                </a>
              </div>

              <div className="inline-flex items-center gap-2 text-text-muted">
                <Download className="w-5 h-5" />
                <a href="#" className="text-secondary-600 hover:text-primary-500 font-medium">Download Resume (PDF)</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

const SkillCard = ({ icon: Icon, title, level, label, color }) => (
  <div className="card-interactive text-center scale-in">
    <div className={`w-16 h-16 mx-auto mb-4 bg-${color}-50 rounded-xl flex items-center justify-center`}>
      <Icon className={`w-8 h-8 text-${color}-500`} />
    </div>
    <h3 className="font-headline font-semibold text-text-primary mb-2 text-base">{title}</h3>
    <div className="skill-bar mb-2">
      <div className="skill-progress" style={{ width: `${level}%` }}></div>
    </div>
    <span className="text-sm text-text-muted">{label}</span>
  </div>
)

const TimelineItem = ({ icon: Icon, title, date, description, tags, color, delay = "" }) => (
  <div className={`timeline-item fade-in ${delay}`}>
    <div className="flex items-start gap-4">
      <div className={`flex-shrink-0 w-12 h-12 bg-${color}-100 rounded-xl flex items-center justify-center`}>
        <Icon className={`w-6 h-6 text-${color}-600`} />
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2 flex-wrap">
          <h3 className="font-headline font-semibold text-text-primary text-lg">{title}</h3>
          <span className={`badge badge-${color === 'primary' ? 'primary' : 'secondary'}`}>{date}</span>
        </div>
        <p className="text-text-muted mb-3">
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {tags.map(tag => (
            <span key={tag} className="badge badge-secondary">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  </div>
)

const ProjectCard = ({ title, description, image, tags, category, delay = "" }) => (
  <div className={`card-interactive scale-in ${delay}`}>
    <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
      <img 
        src={image} 
        alt={title}
        className="w-full h-full object-cover"
        onError={(e) => { e.target.src = 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800' }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-text-primary/80 to-transparent"></div>
      <div className="absolute bottom-4 left-4">
        <span className="badge bg-surface text-text-primary">{category}</span>
      </div>
    </div>
    <h3 className="font-headline font-semibold text-xl text-text-primary mb-2">{title}</h3>
    <p className="text-text-muted mb-4 text-sm">
      {description}
    </p>
    <div className="flex flex-wrap gap-2 mb-4">
      {tags.map(tag => (
        <span key={tag} className="badge badge-primary">{tag}</span>
      ))}
    </div>
    <Link to="/projects" className="btn btn-ghost w-full">
      <span>View Details</span>
      <ArrowRight className="w-4 h-4" />
    </Link>
  </div>
)

const ValueCard = ({ icon: Icon, title, description, color }) => (
  <div className="text-center">
    <div className={`w-16 h-16 mx-auto mb-4 bg-${color}-500 rounded-xl flex items-center justify-center shadow-glow${color === 'secondary' ? '-secondary' : ''}`}>
      <Icon className="w-8 h-8 text-surface" />
    </div>
    <h3 className="font-headline font-semibold text-text-primary mb-2">{title}</h3>
    <p className="text-text-muted text-sm">
      {description}
    </p>
  </div>
)

export default Home
