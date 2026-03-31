import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Clock, Calendar, CheckCircle, ChevronDown, 
  ChevronUp, Users, BookOpen, MapPin, Target, Zap 
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';
import { courses } from '../data/courses';

const CourseCard = ({ course }) => {
  const [showMore, setShowMore] = useState(false);
  const whatYouLearnVisible = showMore ? course.whatYouLearn : course.whatYouLearn.slice(0, 3);
  const ref = useScrollReveal();

  return (
    <div ref={ref} id={`course-${course.id}`} className="reveal bg-white rounded-[24px] overflow-hidden border border-border/60 shadow-lg shadow-gray-200/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group relative">
      {/* Top Banner mapping to course color */}
      <div className="h-2 w-full absolute top-0 left-0 z-10" style={{ backgroundColor: course.colorKey }}></div>
      
      {/* Header Info */}
      <div className="p-8 pb-6 border-b border-border/50 bg-gradient-to-b from-gray-50/80 to-white relative pt-10">
        <div className="flex justify-between items-start mb-6">
          <div className={`level-badge ${course.badgeClass} !w-16 !h-16 !text-2xl shadow-md border-2 border-white`} style={{ boxShadow: `0 10px 25px -5px ${course.colorKey}60` }}>
            {course.level}
          </div>
          <div className="text-right">
             <div className="text-2xl font-bold text-primary">{course.price}</div>
             <div className="text-xs text-text-muted mt-1.5 flex items-center justify-end gap-1 font-medium bg-gray-100 px-2 py-1 rounded-md">
                <Users size={12} className="text-primary/60" /> {course.studentsEnrolled} Enrolled
             </div>
          </div>
        </div>
        
        <h3 className="font-heading text-2xl font-bold text-primary mb-2 line-clamp-2 pr-4">{course.title}</h3>
        <p className="text-text-muted text-sm leading-relaxed">{course.subtitle}</p>
        
        <div className="flex flex-wrap items-center gap-3 mt-6">
          <div className="flex items-center gap-1.5 text-xs font-semibold bg-white px-3 py-1.5 rounded-full border border-border shadow-sm text-primary">
            <Clock size={14} className="text-secondary" /> {course.duration}
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold bg-white px-3 py-1.5 rounded-full border border-border shadow-sm text-primary">
            <Calendar size={14} className="text-secondary" /> {course.schedule}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-8 pt-6 flex-grow flex flex-col bg-white">
        
        {/* Next Batches Banner */}
        <div className="mb-8 bg-gray-50 rounded-xl p-4 border border-border/50 relative overflow-hidden">
           <div className="absolute top-0 left-0 w-1 h-full" style={{ backgroundColor: course.colorKey }}></div>
           <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-3 flex items-center gap-2">
             <Target size={14} className="text-secondary"/> Upcoming Batches
           </h4>
           <div className="space-y-2">
             {course.batchDates && course.batchDates.map((date, i) => (
                <div key={i} className="text-[13px] text-text-muted flex justify-between items-center bg-white px-3 py-1.5 rounded border border-border/40">
                   <span>{date.split(': ')[0]}</span>
                   <span className="font-bold text-primary">{date.split(': ')[1]}</span>
                </div>
             ))}
           </div>
        </div>

        {/* What You'll Learn */}
        <div className="mb-7">
          <h4 className="font-heading text-lg font-bold text-primary mb-4 flex items-center gap-2">
            <BookOpen size={18} className="text-secondary" /> Key Learnings
          </h4>
          <ul className="space-y-3">
            {whatYouLearnVisible.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-text-muted leading-relaxed">
                <CheckCircle size={16} className="mt-0.5 flex-shrink-0" style={{ color: course.colorKey }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {course.whatYouLearn && course.whatYouLearn.length > 3 && (
             <button 
               onClick={() => setShowMore(!showMore)}
               className="mt-4 text-secondary text-sm font-bold flex items-center gap-1 hover:text-primary transition-colors bg-secondary/10 px-3 py-1.5 rounded-md"
             >
               {showMore ? <>See Less <ChevronUp size={14}/></> : <>+ {course.whatYouLearn.length - 3} More Topics <ChevronDown size={14}/></>}
             </button>
          )}
        </div>

        <div className="mt-auto pt-6 border-t border-border/50">
           {/* Testimonial snippet */}
           {course.testimonials && course.testimonials[0] && (
             <div className="mb-6 italic text-sm text-text-muted border-l-2 pl-4 py-1" style={{ borderColor: course.colorKey }}>
               "{course.testimonials[0].text}"
               <div className="text-xs font-bold text-primary mt-2 flex items-center gap-1">
                 <div className="w-4 h-px bg-border"></div>
                 {course.testimonials[0].author}
               </div>
             </div>
           )}

           <div className="flex flex-col xl:flex-row gap-3">
             <Link to={`/courses/${course.id}`} className="btn-gold !py-3.5 flex-1 justify-center text-sm shadow-lg shadow-secondary/20 border border-transparent whitespace-nowrap">
               Enquire Now 
               <ArrowRight size={16} />
             </Link>
             <a
                href="https://wa.me/919998973263?text=Hi%2C%20I%20want%20to%20enquire%20about%20the%20German%20course."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline !text-primary !border-border !py-3.5 flex-1 justify-center text-sm hover:!border-[#25D366] hover:!bg-[#25D366] hover:!text-white bg-white shadow-sm transition-all whitespace-nowrap"
             >
                WhatsApp Us
             </a>
           </div>
        </div>

      </div>
    </div>
  );
};

export default function Courses() {
  useEffect(() => {
    document.title = 'German Courses A1–B2 Ahmedabad | Learn German With Dhara Shah';
    window.scrollTo(0, 0);
  }, []);

  const heroRef = useScrollReveal();
  const cefrRef = useScrollReveal();
  const tableRef = useScrollReveal();

  return (
    <div className="bg-bg-light min-h-screen">
      {/* Hero Header */}
      <section className="relative bg-primary grain-overlay overflow-hidden pt-32 pb-24 lg:pt-40 lg:pb-32">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-secondary/10 blur-[100px]"></div>
          <div className="absolute -bottom-[20%] -left-[10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[100px]"></div>
        </div>

        <div ref={heroRef} className="reveal container-custom relative z-10">
          <div className="max-w-3xl">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs font-medium text-white/50 mb-8 tracking-wider">
               <Link to="/" className="hover:text-white transition-colors">HOME</Link>
               <span>/</span>
               <span className="text-secondary">COURSES</span>
            </div>
            
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                <span className="german-accent text-xs tracking-widest uppercase text-white/90">Unsere Kurse</span>
            </div>
            
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-[1.1]">
              Master German <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-yellow-200">From A1 to B2</span>
            </h1>
            
            <p className="text-white/70 text-lg lg:text-xl max-w-2xl leading-relaxed mb-10">
              Structured, Goethe-aligned language courses designed to help you achieve fluency for studying, working, or living in Germany.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#course-grid" className="btn-gold shadow-xl shadow-secondary/20">
                 Explore Courses
              </a>
              <a href="#timeline" className="btn-outline">
                 How It Works
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CEFR Level Roadmap */}
      <section className="bg-white py-20 lg:py-28 border-b border-border">
        <div className="container-custom">
          <div ref={cefrRef} className="text-center mb-16 lg:mb-20 reveal">
            <span className="text-secondary font-bold tracking-wider text-sm uppercase mb-3 block">The Journey</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">Your Pathway to Fluency</h2>
            <p className="text-text-muted max-w-2xl mx-auto text-lg">Learn German systematically following the Common European Framework of Reference for Languages (CEFR).</p>
          </div>
          
          <div className="relative max-w-5xl mx-auto">
             {/* Desktop connecting line */}
             <div className="hidden md:block absolute top-[60px] left-10 right-10 h-1 bg-gray-100 -z-10 rounded-full"></div>
             
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 relative z-10">
                {courses.map((c, i) => (
                   <div key={`cefr-${c.id}`} className="reveal bg-white border border-border text-center p-6 rounded-2xl relative shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group cursor-pointer" style={{ transitionDelay: `${i * 100}ms` }}>
                      {/* Animated Border Top */}
                      <div className="absolute top-0 left-0 w-full h-1 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl" style={{ backgroundColor: c.colorKey }}></div>
                      
                      <div className="w-16 h-16 rounded-2xl mx-auto mb-5 flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300" style={{ backgroundColor: c.colorKey }}>
                         {c.level}
                      </div>

                      <h4 className="font-bold text-primary mb-1 text-lg">{c.title.split('—')[1].trim()}</h4>
                      <p className="text-xs text-text-muted font-mono bg-gray-50 inline-block px-2 py-1 rounded mt-2 border border-gray-100">{c.duration}</p>
                      
                      {/* Tooltip on Hover */}
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 -translate-y-full w-56 bg-primary text-white text-xs p-4 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 pointer-events-none">
                         <div className="font-bold mb-1 text-secondary">{c.level} Level Outcomes:</div>
                         {c.shortDesc}
                         {/* Triangle */}
                         <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-primary"></div>
                      </div>
                   </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* Main Course Cards Grid */}
      <section id="course-grid" className="py-24 lg:py-32 relative">
        <div className="container-custom">
          <div className="text-center mb-16 lg:mb-20">
             <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">Choose Your Level</h2>
             <p className="text-text-muted max-w-2xl mx-auto text-lg">Comprehensive curriculum designed to ensure you pass your Goethe certification exams with flying colors.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto stagger-children">
            {courses.map((course) => (
               <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table Section */}
      <section className="bg-primary py-24 lg:py-32 text-white relative overflow-hidden grain-overlay">
         <div className="absolute bottom-0 right-0 w-1/2 h-full bg-secondary/5 skew-x-12 transform origin-bottom-right pointer-events-none"></div>

         <div className="container-custom relative z-10">
            <div ref={tableRef} className="text-center mb-16 px-4 reveal">
               <span className="text-secondary font-bold tracking-wider text-sm uppercase mb-3 block">Level Matrix</span>
               <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6 text-white">Compare Course Levels</h2>
               <p className="text-white/70 max-w-2xl mx-auto text-lg">Detailed breakdown to help you find the perfect starting point.</p>
            </div>

            <div className="overflow-x-auto pb-6 px-1 reveal">
               <table className="w-full min-w-[900px] border-collapse bg-white/5 rounded-2xl overflow-hidden backdrop-blur-md shadow-2xl border border-white/10">
                  <thead>
                     <tr className="bg-white/10 text-left">
                        <th className="p-6 font-heading text-xl font-medium w-1/5 text-white/90 border-b border-white/10">Key Features</th>
                        {courses.map(c => (
                           <th key={`th-${c.id}`} className="p-6 w-1/5 border-l border-b border-white/10 text-center relative overflow-hidden">
                              <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: c.colorKey }}></div>
                              <span className="inline-block px-3 py-1 rounded bg-white text-primary font-bold text-sm mb-3 shadow-sm">{c.level}</span>
                              <div className="text-lg font-bold text-white">{c.title.split('—')[1].trim()}</div>
                           </th>
                        ))}
                     </tr>
                  </thead>
                  <tbody className="text-sm">
                     <tr className="border-b border-white/5 hover:bg-white/10 transition-colors">
                        <td className="p-6 font-semibold text-white/80 flex items-center gap-2"><Target size={16} className="text-secondary"/> Goal</td>
                        {courses.map(c => <td key={`g-${c.id}`} className="p-6 border-l border-white/5 text-center text-white/70 leading-relaxed">{c.outcomes && c.outcomes[0] ? c.outcomes[0] : ''}</td>)}
                     </tr>
                     <tr className="border-b border-white/5 hover:bg-white/10 transition-colors">
                        <td className="p-6 font-semibold text-white/80 flex items-center gap-2"><Clock size={16} className="text-secondary"/> Duration</td>
                        {courses.map(c => <td key={`d-${c.id}`} className="p-6 border-l border-white/5 text-center font-bold text-white/90">{c.duration}</td>)}
                     </tr>
                     <tr className="border-b border-white/5 hover:bg-white/10 transition-colors bg-black/20">
                        <td className="p-6 font-semibold text-white/80 flex items-center gap-2">💰 Investment</td>
                        {courses.map(c => <td key={`p-${c.id}`} className="p-6 border-l border-white/5 text-center font-bold text-secondary text-lg">{c.price}</td>)}
                     </tr>
                     <tr className="border-b border-white/5 hover:bg-white/10 transition-colors">
                        <td className="p-6 font-semibold text-white/80 flex items-center gap-2"><MapPin size={16} className="text-secondary"/> Prerequisites</td>
                        {courses.map(c => <td key={`pr-${c.id}`} className="p-6 border-l border-white/5 text-center text-white/70 text-xs">{c.prerequisites}</td>)}
                     </tr>
                     <tr className="hover:bg-white/10 transition-colors">
                        <td className="p-6 font-semibold text-white/80 flex items-center gap-2"><Zap size={16} className="text-secondary"/> Exam Prep</td>
                        {courses.map(c => <td key={`e-${c.id}`} className="p-6 border-l border-white/5 text-center text-white font-medium bg-secondary/10">Goethe {c.level}</td>)}
                     </tr>
                  </tbody>
               </table>
            </div>
            
            <div className="text-center mt-12">
               <p className="text-white/60 text-sm mb-6">Still not sure which level is right for you?</p>
               <a href="https://wa.me/919998973263?text=Hi%2C%20I%20need%20help%20choosing%20the%20right%20German%20level." target="_blank" rel="noopener noreferrer" className="btn-gold">
                  Get a Free Assessment
               </a>
            </div>
         </div>
      </section>

      {/* Journey Timeline */}
      <section id="timeline" className="bg-white py-24 lg:py-32">
         <div className="container-custom">
             <div className="text-center mb-20 reveal">
               <span className="text-secondary font-bold tracking-wider text-sm uppercase mb-3 block">The Process</span>
               <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-6">What Happens After Enrollment?</h2>
               <p className="text-text-muted max-w-2xl mx-auto text-lg">A seamless onboarding experience to get you speaking German confidently from day one.</p>
             </div>

             <div className="max-w-4xl mx-auto">
                <div className="relative border-l-2 border-primary/10 ml-6 md:ml-1/2 md:-translate-x-px space-y-16 py-4">
                   
                   <div className="reveal-scale relative pl-12 md:pl-0 md:w-1/2 md:-translate-x-full md:pr-12 md:text-right group">
                      <div className="absolute top-0 left-[-9px] md:left-auto md:-right-[11px] bg-white border-4 border-secondary text-primary w-5 h-5 rounded-full z-10 group-hover:scale-150 group-hover:bg-secondary transition-all"></div>
                      <div className="bg-bg-light p-6 rounded-2xl border border-border group-hover:shadow-lg transition-all group-hover:border-secondary/30 relative">
                         <div className="text-4xl font-black text-primary/5 absolute right-4 top-2 pointer-events-none md:left-4 md:right-auto">01</div>
                         <h4 className="font-heading text-xl font-bold text-primary mb-3">Welcome & Orientation</h4>
                         <p className="text-text-muted text-sm leading-relaxed">Join our private community and get your digital study materials. We'll outline your learning plan and exam targets.</p>
                      </div>
                   </div>

                   <div className="reveal-scale relative pl-12 md:pl-0 md:w-1/2 md:translate-x-full md:ml-auto md:pl-12 group md:-mt-16" style={{ transitionDelay: '100ms' }}>
                      <div className="absolute top-0 left-[-9px] bg-white border-4 border-primary text-primary w-5 h-5 rounded-full z-10 group-hover:scale-150 group-hover:bg-primary transition-all"></div>
                      <div className="bg-bg-light p-6 rounded-2xl border border-border group-hover:shadow-lg transition-all group-hover:border-primary/30 relative">
                         <div className="text-4xl font-black text-primary/5 absolute right-4 top-2 pointer-events-none">02</div>
                         <h4 className="font-heading text-xl font-bold text-primary mb-3">Interactive Daily Classes</h4>
                         <p className="text-text-muted text-sm leading-relaxed">Engage in highly interactive sessions Mon-Fri. Focus on speaking, listening, and practical grammar application.</p>
                      </div>
                   </div>

                   <div className="reveal-scale relative pl-12 md:pl-0 md:w-1/2 md:-translate-x-full md:pr-12 md:text-right group md:-mt-16" style={{ transitionDelay: '200ms' }}>
                      <div className="absolute top-0 left-[-9px] md:left-auto md:-right-[11px] bg-white border-4 border-secondary text-primary w-5 h-5 rounded-full z-10 group-hover:scale-150 group-hover:bg-secondary transition-all"></div>
                      <div className="bg-bg-light p-6 rounded-2xl border border-border group-hover:shadow-lg transition-all group-hover:border-secondary/30 relative">
                         <div className="text-4xl font-black text-primary/5 absolute right-4 top-2 pointer-events-none md:left-4 md:right-auto">03</div>
                         <h4 className="font-heading text-xl font-bold text-primary mb-3">Continuous Assessment</h4>
                         <p className="text-text-muted text-sm leading-relaxed">Track your progress with weekly tests, speaking modules, and personalized feedback from Dhara ma'am.</p>
                      </div>
                   </div>

                   <div className="reveal-scale relative pl-12 md:pl-0 md:w-1/2 md:translate-x-full md:ml-auto md:pl-12 group md:-mt-16" style={{ transitionDelay: '300ms' }}>
                      <div className="absolute top-0 left-[-9px] bg-white border-4 border-primary text-primary w-5 h-5 rounded-full z-10 group-hover:scale-150 group-hover:bg-primary transition-all"></div>
                      <div className="bg-bg-light p-6 rounded-2xl border border-border group-hover:shadow-lg transition-all group-hover:border-primary/30 relative">
                         <div className="text-4xl font-black text-primary/5 absolute right-4 top-2 pointer-events-none">04</div>
                         <h4 className="font-heading text-xl font-bold text-primary mb-3">Goethe Exam Readiness</h4>
                         <p className="text-text-muted text-sm leading-relaxed">In the final weeks, we focus strictly on Goethe exam formats, mock papers, and interview preparation to ensure you pass.</p>
                      </div>
                   </div>

                </div>
             </div>
         </div>
      </section>

      {/* CTA Footer Section */}
      <section className="bg-bg-light py-20 border-t border-border">
         <div className="container-custom">
            <div className="bg-primary rounded-[32px] p-10 md:p-16 text-center reveal-scale relative overflow-hidden shadow-2xl">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-secondary via-yellow-200 to-secondary"></div>
               <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-6">Ready to start your German journey?</h2>
               <p className="text-white/70 max-w-2xl mx-auto mb-10 text-lg">Join hundreds of students who have successfully cleared their Goethe exams and moved to Germany.</p>
               <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="https://wa.me/919998973263?text=Hi%2C%20I%20want%20to%20enroll%20in%20a%20German%20course." target="_blank" rel="noopener noreferrer" className="btn-gold !px-8 !py-4 text-lg">
                     Contact Us Now
                  </a>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
