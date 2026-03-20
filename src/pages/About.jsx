import React, { useEffect } from 'react'
import { User, Download, Map, Award, GraduationCap, Heart, Users, Lightbulb, Rocket, Flag, Target, Sparkles, TrendingUp, Users2, Calendar, Crown, Laptop, Compass, Check, CheckCircle, HeartHandshake, Mail, Linkedin, Github, Code } from 'lucide-react'


const About = () => {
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
      <section id="about-hero" className="pt-32 pb-16 md:pt-40 md:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary-600 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl"></div>
        </div>

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="fade-in">
              <div className="inline-flex items-center gap-2 bg-secondary-50 text-secondary-700 px-4 py-2 rounded-full mb-6">
                <User className="w-4 h-4" />
                <span className="text-sm font-medium">My Story</span>
              </div>

              <h1 className="font-headline font-bold text-text-primary mb-6">
                From Leader to <span className="text-gradient">Leader-Developer</span>
              </h1>
              
              <p className="text-lg text-text-muted mb-6 leading-relaxed">
                My journey shows growth from leadership roles to coding and creating digital solutions. Each experience helped me learn and improve.
              </p>

              <p className="text-lg text-text-muted mb-8 leading-relaxed">
                I believe that the best technical solutions come from understanding people, and the most effective leadership emerges from embracing continuous learning. This philosophy drives everything I do.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-surface rounded-xl p-4 shadow-subtle">
                  <div className="text-3xl font-headline font-bold text-primary-500 mb-1">3</div>
                  <div className="text-sm text-text-muted">Years in Leadership</div>
                </div>
                <div className="bg-surface rounded-xl p-4 shadow-subtle">
                  <div className="text-3xl font-headline font-bold text-secondary-600 mb-1">850+</div>
                  <div className="text-sm text-text-muted">Students Impacted</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <a href="#" className="btn btn-primary" onClick={(e) => { e.preventDefault(); alert('Resume download...'); }}>
                  <Download className="w-5 h-5" />
                  <span>Download Resume</span>
                </a>
                <a href="#timeline" className="btn btn-outline">
                  <Map className="w-5 h-5" />
                  <span>View Journey</span>
                </a>
              </div>
            </div>

            <div className="slide-up stagger-delay-1 relative">
              <div className="relative">
                <div className="relative w-full aspect-[4/5] max-w-md mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary-600 to-primary-500 rounded-2xl transform -rotate-6"></div>
                  <div className="absolute inset-0 bg-surface rounded-2xl shadow-strong overflow-hidden">
                    <img 
                      src="/images/side-angle-1.jpg" 
                      alt="Hannah C. Alfaro"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="absolute -top-4 -right-4 bg-surface rounded-xl shadow-medium p-3 animate-pulse-slow">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary-500" />
                    <span className="text-sm font-medium text-text-primary">PADC Leader</span>
                  </div>
                </div>

                <div className="absolute -bottom-4 -left-4 bg-surface rounded-xl shadow-medium p-3 animate-pulse-slow" style={{ animationDelay: '1s' }}>
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-secondary-600" />
                    <span className="text-sm font-medium text-text-primary">CS Student</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="story" className="section bg-surface">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 fade-in">
              <h2 className="font-headline font-bold text-text-primary mb-4">The Journey Begins</h2>
              <p className="text-lg text-text-muted">Every great story has a beginning, here's mine</p>
            </div>

            <div className="space-y-8">
              <StoryCard icon={Heart} title="Finding My Passion" color="primary">
                My journey in leadership started with a simple goal to make a difference. Joining PADC was not just about being in an organization, but about building connections and working toward a bigger purpose.
              </StoryCard>
              <StoryCard icon={Users} title="Leadership Through Action" color="secondary" delay="stagger-delay-1">
                As I took on different roles in PADC, I learned that leadership is not about titles, but about making an impact. Managing members, organizing events, and improving communication taught me the value of teamwork.
              </StoryCard>
              <StoryCard icon={Lightbulb} title="The Technical Awakening" color="accent" delay="stagger-delay-2">
                I was introduced to programming through a required course, and it soon became a passion. I enjoyed the logic, creativity, and problem solving in coding.
              </StoryCard>
              <StoryCard icon={Rocket} title="Bridging Two Worlds" color="success" delay="stagger-delay-3">
                I use my leadership skills with technology. Organizing experience helps me plan, solve problems, and make things work well.
              </StoryCard>
            </div>
          </div>
        </div>
      </section>

      <section id="timeline" className="section">
        <div className="container-custom">
          <div className="text-center mb-12 fade-in">
            <h2 className="font-headline font-bold text-text-primary mb-4">Professional Timeline</h2>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">Major milestones in my growth</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <TimelineItemDetail 
              icon={Flag} title="Joined Image Publication" date="August 2023" color="primary"
              description="I began as a Layout Artist in The Image Publication, which was my first step into leadership and collaboration."
              achievementIcon={Target} achievementTitle="Key Achievement" achievementText="Produced layouts and graphics that enhanced the readability and appeal of The Image Publication."
            />
            <TimelineItemDetail 
              icon={Code} title="First Programming Course" date="August 2023" color="accent" delay="stagger-delay-1"
              description="Enrolled in Web Systems & Technology 1. Built my first HTML/CSS website and discovered a passion for creating digital experiences."
              achievementIcon={Sparkles} achievementTitle="Breakthrough Moment" achievementText="Created my first interactive webpage with JavaScript."
            />
          </div>
        </div>
      </section>

      {/* Education & Achievements */}
      <section id="education" className="section bg-surface">
        <div className="container-custom">
          <div className="text-center mb-12 fade-in">
            <h2 className="font-headline font-bold text-text-primary mb-4">Education & Achievements</h2>
          </div>
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            <EducationCard 
              icon={GraduationCap} title="Bachelor of Science in Information Technology" 
              subtitle="OMSC - Mamburao Campus" date="2023-Present" color="secondary"
              details={[
                "Dean's List - 5 consecutive semesters",
                "GPA: 94.40"
              ]}
              description="Focusing on software development, web technologies, and UI/UX design."
            />
            <EducationCard 
              icon={Award} title="PADC Mayor" 
              subtitle="Programmers', Animators', Developers' CLan" date="2024 - Present" color="primary"
              details={[
                "80% increase in member engagement",
                "15+ successful events organized"
              ]}
              description="Overseeing organization, developing members, and coordinating events."
            />
          </div>
        </div>
      </section>
    </>
  )
}

const StoryCard = ({ icon: Icon, title, children, color, delay = "" }) => (
  <div className={`card fade-in ${delay}`}>
    <div className="flex items-start gap-4">
      <div className={`flex-shrink-0 w-12 h-12 bg-${color}-100 rounded-xl flex items-center justify-center`}>
        <Icon className={`w-6 h-6 text-${color}-600`} />
      </div>
      <div>
        <h3 className="font-headline font-semibold text-xl text-text-primary mb-2">{title}</h3>
        <p className="text-text-muted leading-relaxed">{children}</p>
      </div>
    </div>
  </div>
)

const TimelineItemDetail = ({ icon: Icon, title, date, description, achievementIcon: AccIcon, achievementTitle, achievementText, color, delay = "" }) => (
  <div className={`timeline-item fade-in ${delay}`}>
    <div className="flex items-start gap-4">
      <div className={`flex-shrink-0 w-16 h-16 bg-${color}-100 rounded-xl flex items-center justify-center shadow-subtle`}>
        <Icon className={`w-8 h-8 text-${color}-600`} />
      </div>
      <div className="flex-1">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-3">
          <h3 className="font-headline font-semibold text-xl text-text-primary">{title}</h3>
          <span className={`badge badge-${color === 'primary' ? 'primary' : 'secondary'}`}>{date}</span>
        </div>
        <p className="text-text-muted mb-4 leading-relaxed">{description}</p>
        <div className="bg-accent-50 rounded-lg p-4 border-l-4 border-accent-300">
          <h4 className="font-headline font-semibold text-text-primary mb-2 flex items-center gap-2">
            <AccIcon className="w-4 h-4 text-accent-600" />
            {achievementTitle}
          </h4>
          <p className="text-text-muted text-sm">{achievementText}</p>
        </div>
      </div>
    </div>
  </div>
)

const EducationCard = ({ icon: Icon, title, subtitle, date, description, details, color }) => (
  <div className="card-interactive scale-in">
    <div className="flex items-start gap-4 mb-4">
      <div className={`flex-shrink-0 w-12 h-12 bg-${color}-100 rounded-xl flex items-center justify-center`}>
        <Icon className={`w-6 h-6 text-${color}-600`} />
      </div>
      <div className="flex-1">
        <h3 className="font-headline font-semibold text-xl text-text-primary mb-2">{title}</h3>
        <p className="text-text-muted mb-2">{subtitle}</p>
        <span className={`badge badge-${color === 'primary' ? 'primary' : 'secondary'}`}>{date}</span>
      </div>
    </div>
    <p className="text-text-muted mb-4">{description}</p>
    <div className="space-y-2">
      {details.map(detail => (
        <div key={detail} className="flex items-center gap-2 text-sm text-text-muted">
          <CheckCircle className="w-4 h-4 text-success-700" />
          <span>{detail}</span>
        </div>
      ))}
    </div>
  </div>
)

export default About
