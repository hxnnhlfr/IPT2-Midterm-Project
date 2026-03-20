import React, { useEffect } from 'react'
import { BookOpen, Share2, Mail, Linkedin, Github, Twitter, Facebook, Link as LinkIcon, CheckCircle, ChevronRight, Star, ArrowRight } from 'lucide-react'

const Reflection = () => {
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

  const reflections = [
    {
      id: 'a',
      question: "What are the concepts you’ve learned in our discussion in Full-stack development and React.js Framework?",
      answer: "I learned how to build web pages using React.js, including how to create components, manage states, and use props to pass information. I also learned how to style pages using Tailwind CSS and how to make websites responsive and interactive."
    },
    {
      id: 'b',
      question: "What are the concepts that you still want to learn further?",
      answer: "I want to learn more about advanced React features like context API. I also want to explore backend development more deeply, including connecting databases, handling APIs, and building secure, full-stack applications."
    }
  ]

  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary-600 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl"></div>
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center fade-in">
            <div className="inline-flex items-center gap-2 bg-accent-100 text-secondary-700 px-4 py-2 rounded-full mb-6">
              <BookOpen className="w-4 h-4" />
              <span className="text-sm font-medium">Thoughts & Insights</span>
            </div>
            <h1 className="font-headline font-bold text-text-primary mb-6">
              Reflections on <span className="text-gradient">Growth</span>
            </h1>
            <p className="text-lg text-text-muted mb-8 leading-relaxed max-w-2xl mx-auto">
              My personal insights on technology, challenges, learning, and future aspirations.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-24 bg-surface">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto space-y-8">
            {reflections.map((ref, i) => (
              <div key={ref.id} className={`card-interactive fade-in stagger-delay-${i % 4}`}>
                <h2 className="text-xl font-headline font-bold text-primary-600 mb-4">{ref.id}. {ref.question}</h2>
                <p className="text-text-muted leading-relaxed text-lg">{ref.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="card bg-gradient-to-br from-primary-50 to-secondary-50 border-2 border-accent-300 text-center fade-in">
              <div className="w-16 h-16 mx-auto mb-6 bg-primary-500 rounded-xl flex items-center justify-center shadow-glow">
                <Share2 className="w-8 h-8 text-surface" />
              </div>
              <h2 className="font-headline font-bold text-text-primary mb-4">Found These Reflections Helpful?</h2>
              <p className="text-lg text-text-muted mb-8">
                I'd love to hear your thoughts or connect to discuss our shared experiences.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <SocialLink icon={Mail} href="mailto:alfaroh.nn.h@gmail.com" />
                <SocialLink icon={Linkedin} href="https://linkedin.com/in/hxnnhlfr" />
                <SocialLink icon={Github} href="https://github.com/hxnnhlfr" />
              </div>
              <div className="pt-8 border-t border-accent-300">
                <p className="text-sm text-text-muted mb-4">Share this reflection:</p>
                <div className="flex justify-center gap-3">
                  <ShareButton icon={Twitter} />
                  <ShareButton icon={Facebook} />
                  <ShareButton icon={LinkIcon} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

const SocialLink = ({ icon: Icon, href }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-surface rounded-xl flex items-center justify-center shadow-subtle hover:text-primary-500 transition-all">
    <Icon className="w-6 h-6" />
  </a>
)

const ShareButton = ({ icon: Icon }) => (
  <button className="w-10 h-10 bg-surface hover:bg-accent-100 rounded-lg flex items-center justify-center transition-colors shadow-subtle">
    <Icon className="w-5 h-5 text-text-secondary" />
  </button>
)

export default Reflection
