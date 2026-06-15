import { useState, useEffect, useRef } from 'react';
import { 
  Facebook, 
  Instagram, 
  Linkedin, 
  Twitter, 
  Figma, 
  TrendingUp, 
  DollarSign, 
  Zap, 
  Sparkles,
  BarChart3,
  Layers,
  Flame,
  RefreshCw,
  ArrowRight,
  BookOpen,
  Map,
  Compass,
  MessageCircle,
  Send,
  CheckCircle2,
  FileText
} from 'lucide-react';

export default function App() {
  const [dataVolume, setDataVolume] = useState<number>(65);
  const [activeSource, setActiveSource] = useState<string>('Facebook');
  const [isTransforming, setIsTransforming] = useState<boolean>(false);
  const [reactionProgress, setReactionProgress] = useState<number>(0);
  const [chamberStatus, setChamberStatus] = useState<string>('IDLE'); // IDLE, CHARGING, TRANSMUTING, COMPLETE
  const [selectedService, setSelectedService] = useState<string>('SEO');
  
  // Contact Form State
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    website: '',
    budget: '$5,000 - $10,000',
    timeline: 'Immediate',
    brief: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        website: '',
        budget: '$5,000 - $10,000',
        timeline: 'Immediate',
        brief: ''
      });
      setFormSubmitted(false);
    }, 4000);
  };

  // Custom interactive results based on slider/source selection
  const rawDataMetrics = {
    Facebook: { impressions: '480K', ctr: '2.4%', leads: '1,950' },
    Instagram: { impressions: '390K', ctr: '3.6%', leads: '1,400' },
    LinkedIn: { impressions: '150K', ctr: '1.9%', leads: '750' },
    Twitter: { impressions: '280K', ctr: '1.6%', leads: '1,100' },
    Figma: { impressions: '95K', ctr: '4.8%', leads: '420' },
  };

  const getMultiplier = () => {
    return 1 + (dataVolume / 100) * 1.6;
  };

  const multiplier = getMultiplier();
  const roi = Math.round(200 * multiplier);
  const revenue = (10 * multiplier).toFixed(1);
  const roas = (5 * multiplier).toFixed(1);

  // Background/Particle Canvas ref
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Animation Loop for alchemical particles flowing left -> center -> right
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle class
    class Particle {
      x!: number;
      y!: number;
      size!: number;
      speedY!: number;
      color!: string;
      phase!: 'raw' | 'transforming' | 'golden';
      progress!: number; // 0 to 1

      constructor() {
        this.reset();
        this.progress = Math.random();
        this.x = width * this.progress;
      }

      reset() {
        this.progress = 0;
        this.y = height * 0.35 + Math.random() * (height * 0.45);
        this.x = 0;
        this.size = Math.random() * 2.5 + 1;
        this.speedY = (Math.random() - 0.5) * 1.8;
        this.color = 'rgba(234, 179, 8, 0.4)'; // start gold/amber
        this.phase = 'raw';
      }

      update(volume: number, transformingActive: boolean) {
        const baseSpeed = 0.0015 + (volume / 100) * 0.004;
        this.progress += baseSpeed;

        if (this.progress >= 1) {
          this.reset();
          return;
        }

        this.x = width * this.progress;

        // Path styling & logic based on columns
        if (this.progress < 0.35) {
          this.phase = 'raw';
          // Dark gold/ember sparks on left side (Ancient Furnace zone)
          this.color = `rgba(${200 + Math.random() * 55}, ${100 + Math.random() * 60}, 10, ${0.25 + Math.random() * 0.35})`;
          this.y += this.speedY;
        } else if (this.progress >= 0.35 && this.progress <= 0.65) {
          this.phase = 'transforming';
          const targetY = height / 2;
          this.y += (targetY - this.y) * 0.08;
          
          if (transformingActive) {
            this.color = `rgba(234, 179, 8, ${0.8 + Math.random() * 0.2})`;
            this.size = Math.random() * 5 + 2.5;
          } else {
            const ratio = (this.progress - 0.35) / 0.3;
            // Transition color from ember orange to electric cyan
            this.color = `rgba(${Math.floor(234 - ratio * 228)}, ${Math.floor(179 + ratio * 3), 8 + ratio * 204}, 0.65)`;
          }
        } else {
          this.phase = 'golden';
          this.y += this.speedY + (Math.random() - 0.4) * 0.8;
          // Highly glowing cyan/golden pixels on the right side (Modern Performance zone)
          this.color = `rgba(6, 182, 212, ${0.4 + Math.random() * 0.5})`;
          this.size = Math.random() * 3 + 1.2;
        }
      }

      draw(c: CanvasRenderingContext2D) {
        c.beginPath();
        c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        c.fillStyle = this.color;
        if (this.phase === 'transforming') {
          c.shadowBlur = 12;
          c.shadowColor = this.color;
        } else {
          c.shadowBlur = 0;
        }
        c.fill();
      }
    }

    const particles: Particle[] = [];
    const count = 90;
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }

    const render = () => {
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(3, 3, 8, 0.18)'; 
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p) => {
        p.update(dataVolume, isTransforming);
        p.draw(ctx);
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [dataVolume, isTransforming]);

  // Transmutation Reactor Action Handler
  const triggerAlchemyReaction = () => {
    if (isTransforming) return;
    setIsTransforming(true);
    setChamberStatus('CHARGING');
    setReactionProgress(0);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 4;
      setReactionProgress(progress);
      if (progress === 40) {
        setChamberStatus('TRANSMUTING');
      }
      if (progress >= 100) {
        clearInterval(interval);
        setChamberStatus('COMPLETE');
        setTimeout(() => {
          setIsTransforming(false);
          setChamberStatus('IDLE');
        }, 1500);
      }
    }, 80);
  };

  return (
    <main className="relative w-full min-h-screen overflow-x-hidden text-zinc-100 bg-[#030308] font-sans selection:bg-amber-500/20 selection:text-amber-200">
      
      {/* Background Particle Canvas */}
      <canvas 
        ref={canvasRef} 
        className="fixed inset-0 w-full h-full pointer-events-none z-[1]" 
      />

      {/* Floating Sticky Navigation */}
      <nav className="sticky top-0 z-50 w-full bg-[#030308]/75 backdrop-blur-md border-b border-zinc-900/60 transition-all">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-18 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-[0_0_15px_rgba(234,179,8,0.3)]">
              <Flame className="w-5 h-5 text-black animate-pulse" />
            </div>
            <div className="text-left">
              <span className="block text-sm font-black tracking-wider uppercase bg-gradient-to-r from-white to-amber-400 bg-clip-text text-transparent">
                GROWTH ALCHEMIST
              </span>
              <span className="block text-[9px] uppercase tracking-widest text-amber-500/90 font-bold -mt-0.5">
                DIGITAL
              </span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-6 text-xs uppercase tracking-widest font-semibold text-zinc-400">
            <a href="#about" className="hover:text-amber-400 transition-colors">The Furnace</a>
            <a href="#services" className="hover:text-amber-400 transition-colors">The Lab</a>
            <a href="#process" className="hover:text-amber-400 transition-colors">Transmutation</a>
            <a href="#case-studies" className="hover:text-amber-400 transition-colors">Emerged Outcomes</a>
            <a href="#industries" className="hover:text-amber-400 transition-colors">Maps</a>
            <a href="#contact" className="hover:text-amber-400 transition-colors">Enter Lab</a>
          </div>

          <div className="flex items-center gap-3">
            <a 
              href="#contact" 
              className="px-5 py-2.5 rounded-lg border border-amber-500/30 hover:border-amber-400 text-xs font-bold uppercase tracking-wider text-amber-400 transition-all hover:bg-amber-500/10"
            >
              Begin Transformation
            </a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-16 pb-20 flex flex-col items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-505/10 border border-amber-500/20 text-xs font-semibold uppercase tracking-wider text-amber-400/90">
              <Sparkles className="w-3.5 h-3.5" />
              Gurgaon & Delhi NCR Growth Engine
            </div>

            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight bg-gradient-to-br from-white via-zinc-100 to-amber-300 bg-clip-text text-transparent">
              Where Raw Attention <br />
              <span className="text-amber-400 filter drop-shadow-[0_0_20px_rgba(234,179,8,0.2)]">Becomes Refined Growth</span>
            </h1>

            <p className="text-base md:text-lg text-zinc-400 max-w-lg leading-relaxed">
              We do not chase random noise. We refine raw digital signals, audiences, and channels into structured revenue systems. 
            </p>

            {/* Practical H2 Subheading Layer for SEO */}
            <div className="border-l-2 border-amber-500/40 pl-4 py-1 text-xs text-zinc-500 max-w-md italic">
              <strong>Digital Marketing Agency:</strong> Crafting conversions via SEO services, social media marketing, PPC management, website development, and performance branding.
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a 
                href="#contact" 
                className="px-7 py-4 rounded-xl font-bold uppercase tracking-wider text-sm bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-black shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all hover:scale-102 flex items-center justify-center gap-2"
              >
                Enter the Lab
                <ArrowRight className="w-4 h-4 text-black" />
              </a>
              <a 
                href="#contact" 
                className="px-7 py-4 rounded-xl font-bold uppercase tracking-wider text-sm bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-amber-500/30 transition-all flex items-center justify-center gap-2"
              >
                Book a Growth Consultation
              </a>
            </div>
          </div>

          {/* Hero visual Right: ALCHEMICAL-DIGITAL SPLIT SCREEN (Metaphor Visual) */}
          <div className="lg:col-span-6 relative flex justify-center">
            
            {/* Main Interactive Metaphor Dashboard Frame */}
            <div className="w-full max-w-xl border border-zinc-800/80 rounded-3xl bg-zinc-950/80 backdrop-blur-lg shadow-2xl p-6 relative overflow-hidden">
              
              {/* Glossy overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                </div>
                <span className="text-[10px] tracking-widest text-zinc-500 font-bold uppercase">
                  TRANSFORMATION ENGINE IN ACTION
                </span>
              </div>

              {/* Split Content Metaphor Layout */}
              <div className="grid grid-cols-2 gap-4 relative z-10">
                
                {/* Left Side: Ancient Alchemy Furnace */}
                <div className="border-r border-zinc-900 pr-4 flex flex-col justify-between">
                  <div className="text-left space-y-3">
                    <span className="text-[10px] text-amber-500 font-extrabold tracking-widest block uppercase">
                      ANCIENT TRANSFORMATION
                    </span>
                    <h3 className="text-sm font-extrabold text-amber-100 uppercase">
                      The Alchemist Furnace
                    </h3>
                    <p className="text-[10px] text-zinc-500 leading-relaxed">
                      Refining raw minerals into pure gold using stone chambers, fire, and formulas.
                    </p>
                  </div>

                  {/* Animated furnace core */}
                  <div className="my-6 relative h-28 w-full bg-zinc-900/60 rounded-2xl border border-amber-900/30 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-amber-950/20 to-transparent" />
                    
                    {/* Glowing Runes in background */}
                    <div className="absolute top-2 left-2 text-[10px] font-mono text-amber-500/10 select-none animate-pulse">
                      ᚠ ᚢ ᚦ ᚨ ᚱ ᚲ
                    </div>
                    <div className="absolute bottom-2 right-2 text-[10px] font-mono text-amber-500/10 select-none animate-pulse">
                      ▲ ☉ ☽ ☿ ♀
                    </div>

                    {/* Fire furnace visual */}
                    <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center relative">
                      <div className="absolute w-12 h-12 rounded-full bg-amber-600/25 blur-md animate-furnace" />
                      <Flame className="w-8 h-8 text-amber-400 animate-bounce relative z-10" />
                    </div>
                  </div>

                  <span className="text-[9px] font-semibold tracking-wider text-amber-500/70 uppercase">
                    METALS INTO GOLD
                  </span>
                </div>

                {/* Right Side: Modern Growth Lab */}
                <div className="pl-4 flex flex-col justify-between">
                  <div className="text-left space-y-3">
                    <span className="text-[10px] text-cyan-400 font-extrabold tracking-widest block uppercase">
                      MODERN METALS
                    </span>
                    <h3 className="text-sm font-extrabold text-cyan-200 uppercase">
                      Growth Engineering
                    </h3>
                    <p className="text-[10px] text-zinc-500 leading-relaxed">
                      Transmuting raw data, ad spend, and clicks into qualified lead generation.
                    </p>
                  </div>

                  {/* Modern cyber metric panel */}
                  <div className="my-2 relative w-full bg-zinc-900/60 rounded-2xl border border-cyan-950/45 flex flex-col justify-center p-3 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-cyan-950/10 to-transparent" />
                    
                    {/* Platform Selector */}
                    <div className="flex gap-1.5 mb-2.5">
                      {[
                        { id: 'Facebook', icon: Facebook },
                        { id: 'Instagram', icon: Instagram },
                        { id: 'LinkedIn', icon: Linkedin },
                        { id: 'Twitter', icon: Twitter },
                        { id: 'Figma', icon: Figma }
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveSource(item.id)}
                          className={`p-1.5 rounded-lg border transition-all ${
                            activeSource === item.id 
                              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-400 scale-105' 
                              : 'bg-zinc-950/40 border-zinc-900 text-zinc-500 hover:text-zinc-300'
                          }`}
                          title={item.id}
                        >
                          <item.icon className="w-3 h-3" />
                        </button>
                      ))}
                    </div>

                    <div className="flex justify-between text-[9px] text-zinc-400 mb-2">
                      <span>Source: {activeSource}</span>
                      <span>Raw Leads: {rawDataMetrics[activeSource as keyof typeof rawDataMetrics].leads}</span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="h-1.5 w-full bg-cyan-950/60 rounded-full overflow-hidden">
                        <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${dataVolume}%` }} />
                      </div>
                      <div className="flex justify-between text-[8px] text-zinc-400">
                        <span>Pressure: {dataVolume}%</span>
                        <span className="text-cyan-400 font-bold">ROI: +{roi}%</span>
                      </div>
                    </div>

                    <input 
                      type="range" 
                      min="20" 
                      max="100" 
                      value={dataVolume}
                      onChange={(e) => setDataVolume(Number(e.target.value))}
                      className="w-full h-1 mt-2 bg-cyan-950 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                    />

                    <div className="flex items-center gap-2 mt-3">
                      <div className="flex items-center gap-1 text-white bg-cyan-950/30 border border-cyan-900/30 rounded px-1.5 py-0.5 w-max">
                        <TrendingUp className="w-2.5 h-2.5 text-cyan-400" />
                        <span className="text-[8px] font-bold">ROAS: {roas}x</span>
                      </div>
                      <div className="flex items-center gap-1 text-white bg-amber-950/30 border border-amber-900/30 rounded px-1.5 py-0.5 w-max">
                        <DollarSign className="w-2.5 h-2.5 text-amber-400" />
                        <span className="text-[8px] font-bold">Rev: ${revenue}M</span>
                      </div>
                    </div>
                  </div>

                  <span className="text-[9px] font-semibold tracking-wider text-cyan-400/80 uppercase">
                    DATA INTO REVENUE
                  </span>
                </div>

              </div>

              {/* Central Transmutation Chamber Connector */}
              <div className="mt-8 border-t border-zinc-900 pt-6 flex flex-col items-center">
                <button
                  onClick={triggerAlchemyReaction}
                  disabled={isTransforming}
                  className={`relative w-full max-w-sm py-3.5 rounded-xl font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 overflow-hidden transition-all duration-300 ${
                    isTransforming 
                      ? 'bg-zinc-900 text-amber-500 border border-amber-500/20' 
                      : 'bg-gradient-to-r from-amber-500 to-cyan-500 text-black hover:scale-102 hover:shadow-[0_0_20px_rgba(234,179,8,0.2)]'
                  }`}
                >
                  {isTransforming ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-500" />
                      {chamberStatus} ({reactionProgress}%)...
                    </>
                  ) : (
                    <>
                      <Zap className="w-3.5 h-3.5 text-black animate-bounce" />
                      Ignite Transmutation ({chamberStatus})
                    </>
                  )}
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* BRAND PREMISE / ABOUT ("The Furnace") */}
      <section id="about" className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-900/80">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-5 text-left space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold tracking-widest text-amber-400 uppercase">
                Brand Philosophy
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white">
                Ancient Alchemy. <br />
                <span className="text-amber-400">Modern Growth Engineering.</span>
              </h2>
              <div className="h-0.5 w-20 bg-amber-500/50 mt-2" />
            </div>

            {/* Merlin Portrait */}
            <div className="relative rounded-2xl overflow-hidden border border-amber-500/20 shadow-[0_0_30px_rgba(234,179,8,0.1)] group">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
              <img 
                src="/merlin.png" 
                alt="Merlin the Alchemist" 
                className="w-full h-64 object-cover object-center group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute bottom-3 left-4 z-20">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block">
                  The Lead Alchemist
                </span>
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Merlin Refinement Guide
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 text-left space-y-6">
            <h3 className="text-lg font-bold text-zinc-200">
              Strategy-Led Digital Marketing for Brands That Want Measurable Momentum
            </h3>
            
            <p className="text-sm text-zinc-400 leading-relaxed">
              In medieval chambers, the alchemist sought to transmute unrefined iron ore into timeless gold using processes of heat, pressure, and catalyst formulas. We translate this exact discipline to modern digital media networks.
            </p>

            <p className="text-sm text-zinc-400 leading-relaxed">
              We do not sell noise, empty impressions, or simple likes. We engineer business momentum. By auditing the raw elements of your business—your message, audience coordinates, and landing vessels—we synthesize custom campaign architectures that yield qualified demand.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="p-4 rounded-xl border border-zinc-900 bg-zinc-950/40">
                <span className="text-xs font-black tracking-widest text-amber-400 uppercase block mb-1">
                  From Ore to Outcome
                </span>
                <p className="text-[11px] text-zinc-500">
                  Every campaign begins with rigorous data discovery and concludes with refined growth reports.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-zinc-900 bg-zinc-950/40">
                <span className="text-xs font-black tracking-widest text-cyan-400 uppercase block mb-1">
                  NCR Roots, Global Focus
                </span>
                <p className="text-[11px] text-zinc-500">
                  Headquartered in Delhi NCR / Gurgaon, fueling growth for both domestic market leaders and international brands.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SERVICES ("The Lab of Velocity") */}
      <section id="services" className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-900/80 bg-gradient-to-b from-[#030308] via-zinc-950/20 to-[#030308]">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
            The Service Capabilities
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            The Lab of Velocity
          </h2>
          <p className="text-xs md:text-sm text-cyan-300/80 font-bold uppercase tracking-widest">
            SEO, SMO, SMM, SEM, Graphic Design, Website Development & Brand Growth
          </p>
        </div>

        {/* Tab-driven layout for Services detail display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Service Menu List Left */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            {[
              { id: 'SEO', name: 'SEO Strategy', label: 'The Art of Being Found' },
              { id: 'SEM', name: 'SEM & PPC Paid Media', label: 'Fire with Precision' },
              { id: 'SMM', name: 'SMM & Social Content', label: 'Stories That Travel' },
              { id: 'Web', name: 'Website Development', label: 'The Vessel' },
              { id: 'Strategy', name: 'Brand & Content Formula', label: 'The Spellbook & Formula' },
              { id: 'Analytics', name: 'Analytics & CRO', label: 'Reading the Residue' }
            ].map((srv) => (
              <button
                key={srv.id}
                onClick={() => setSelectedService(srv.id)}
                className={`text-left p-4 rounded-xl border transition-all duration-300 flex flex-col ${
                  selectedService === srv.id
                    ? 'bg-cyan-950/20 border-cyan-400 text-white shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                    : 'bg-zinc-950/30 border-zinc-900 text-zinc-400 hover:border-zinc-800'
                }`}
              >
                <span className="text-xs uppercase tracking-widest text-cyan-400/80 font-bold">
                  {srv.label}
                </span>
                <span className="text-sm font-extrabold mt-1">
                  {srv.name}
                </span>
              </button>
            ))}
          </div>

          {/* Service Content Panel Right */}
          <div className="lg:col-span-8 border border-zinc-900 rounded-3xl bg-zinc-950/30 p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/5 to-transparent pointer-events-none" />
            
            {/* Display based on selected service */}
            {selectedService === 'SEO' && (
              <div className="space-y-6 text-left">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-950/40 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Poetic Direction</span>
                    <h3 className="text-xl font-bold text-white uppercase">The Art of Being Found</h3>
                  </div>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed">
                  We treat Search Engine Optimization (SEO) not as a list of static metadata tags, but as coordinate mapping. We index search intent patterns and refine your domain structures so your brand is discovered at the exact moment a buyer is seeking answers.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-black/40 border border-zinc-900">
                    <h4 className="text-xs font-extrabold text-white mb-2">Technical & Local SEO</h4>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">
                      Optimizing crawl schemas, speed indexes, and local authority layers across Delhi NCR and domestic territories.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-black/40 border border-zinc-900">
                    <h4 className="text-xs font-extrabold text-white mb-2">Content Mapping & Schema</h4>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">
                      Building keyword clusters, internal semantic linkages, and structured rich snippets that search spiders read like maps.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {selectedService === 'SEM' && (
              <div className="space-y-6 text-left">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-950/40 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Poetic Direction</span>
                    <h3 className="text-xl font-bold text-white uppercase">Fire with Precision</h3>
                  </div>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed">
                  Paid advertising (Google SEM, Meta PPC, LinkedIn Ads) is our furnace fire. We direct paid media budget with mathematical precision to secure high-intent traffic, build smart retargeting funnels, and scale qualified customer acquisitions.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-black/40 border border-zinc-900">
                    <h4 className="text-xs font-extrabold text-white mb-2">PPC Campaign Architecture</h4>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">
                      Designing multi-tier search, display, and social ad formats mapped to consumer stages.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-black/40 border border-zinc-900">
                    <h4 className="text-xs font-extrabold text-white mb-2">Audience Segmentation</h4>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">
                      Laser-focused target demography, device segmentation, and high-conversion landing page pairings.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {selectedService === 'SMM' && (
              <div className="space-y-6 text-left">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-950/40 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Poetic Direction</span>
                    <h3 className="text-xl font-bold text-white uppercase">Stories That Travel</h3>
                  </div>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed">
                  Social Media Marketing (SMM) and Optimization (SMO) must be backed by creative strategy. We map content directions, design engaging social creatives, and produce short-form reels that build community trust and drive organic search volume.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-black/40 border border-zinc-900">
                    <h4 className="text-xs font-extrabold text-white mb-2">SMO & Platform Hygiene</h4>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">
                      Consistent scheduling, identity alignment, and structural profile enhancements.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-black/40 border border-zinc-900">
                    <h4 className="text-xs font-extrabold text-white mb-2">Creative Asset Production</h4>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">
                      Custom graphic assets, decks, video copy, and scripts aligned with brand positioning.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {selectedService === 'Web' && (
              <div className="space-y-6 text-left">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-950/40 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Poetic Direction</span>
                    <h3 className="text-xl font-bold text-white uppercase">The Vessel</h3>
                  </div>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed">
                  A marketing campaign is only as strong as the vessel that catches the traffic. We design and develop custom corporate websites, mini-portals, and conversion-first landing pages optimized for speed, mobile responsiveness, and clean UI pathways.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-black/40 border border-zinc-900">
                    <h4 className="text-xs font-extrabold text-white mb-2">Custom Code Architecture</h4>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">
                      Avoiding template limitations; clean semantic structure structured to load rapidly.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-black/40 border border-zinc-900">
                    <h4 className="text-xs font-extrabold text-white mb-2">Conversion UI/UX</h4>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">
                      Frictionless input forms, optimized mobile click-targets, and sticky WhatsApp/consultation anchors.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {selectedService === 'Strategy' && (
              <div className="space-y-6 text-left">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-950/40 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Poetic Direction</span>
                    <h3 className="text-xl font-bold text-white uppercase">The Spellbook & Formula</h3>
                  </div>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed">
                  Words are the spells that trigger market actions. We craft copy architectures across pitch decks, website flows, ad sets, and video scripts, ensuring that your core brand positioning is both mathematically sound and emotionally arresting.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-black/40 border border-zinc-900">
                    <h4 className="text-xs font-extrabold text-white mb-2">Messaging Architectures</h4>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">
                      Aligning tone patterns, core offerings, and market differentiations into clear messaging guidelines.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-black/40 border border-zinc-900">
                    <h4 className="text-xs font-extrabold text-white mb-2">High-Conversion Copy</h4>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">
                      Persuasive landing page copy, concise ad hooks, and keyword-aware articles for search indexing.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {selectedService === 'Analytics' && (
              <div className="space-y-6 text-left">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-950/40 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Poetic Direction</span>
                    <h3 className="text-xl font-bold text-white uppercase">Reading the Residue</h3>
                  </div>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed">
                  Every reaction leaves a trace. We setup analytics dashboards, monitor user session scrolls, inspect marketing funnel leakages, and continuously refine conversion rates (CRO) to maximize net-value growth.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-black/40 border border-zinc-900">
                    <h4 className="text-xs font-extrabold text-white mb-2">Funnel Analysis & CRO</h4>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">
                      A/B testing lead flows, identifying user exit points, and reducing form friction.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-black/40 border border-zinc-900">
                    <h4 className="text-xs font-extrabold text-white mb-2">Executive Reports</h4>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">
                      Clear metric visibility on return inputs (ROI/ROAS), leads generated, and keyword progress.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom CTA for Services */}
            <div className="mt-8 border-t border-zinc-900 pt-6 flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-wider text-zinc-500">
                Ready to deploy these capabilities?
              </span>
              <a 
                href="#contact" 
                className="text-xs font-bold uppercase tracking-widest text-cyan-400 hover:text-white flex items-center gap-1.5 transition-colors"
              >
                Inquire of the Lab
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* PROCESS SECTION ("The Method of Transmutation") */}
      <section id="process" className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-900/80">
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <span className="text-xs font-bold tracking-widest text-amber-500 uppercase">
            Our Transmutation Workflow
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            The Method of Transmutation
          </h2>
          <p className="text-xs md:text-sm text-zinc-500 uppercase font-bold tracking-wider">
            Discovery, Strategy, Build, Launch, Optimise, Scale
          </p>
        </div>

        {/* Workflow Timeline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {[
            { step: '01', title: 'Gather Raw Material', desc: 'Comprehensive brand audit, competitor intelligence, search intent reviews, and channel leak audits.', keyword: 'Research & Audit' },
            { step: '02', title: 'Map the Formula', desc: 'Synthesizing target segments, defining offer logic, and plotting channel mix allocation.', keyword: 'Strategy Blueprint' },
            { step: '03', title: 'Build the Apparatus', desc: 'Producing ad copy spells, high-performance landing pages, tracking pixels, and graphic assets.', keyword: 'Asset Preparation' },
            { step: '04', title: 'Ignite the Chamber', desc: 'Deploying campaigns, confirming pixel triggers, running testing checks, and starting data collection.', keyword: 'Launch & Track' },
            { step: '05', title: 'Refine Without Ego', desc: 'A/B testing landing layouts, pacing ad budgets, and scaling successful ad sets to grow yields.', keyword: 'Optimize & Scale' }
          ].map((item, idx) => (
            <div 
              key={idx} 
              className="border border-zinc-900 bg-zinc-950/20 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between hover:border-amber-500/20 transition-colors group"
            >
              <div className="space-y-4 text-left">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-black text-amber-500/30 group-hover:text-amber-400/80 transition-colors duration-300">
                    {item.step}
                  </span>
                  <span className="text-[9px] uppercase tracking-widest px-2 py-0.5 rounded bg-zinc-900 text-zinc-500">
                    {item.keyword}
                  </span>
                </div>
                <h3 className="text-sm font-extrabold text-white uppercase tracking-wider group-hover:text-amber-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-[11px] text-zinc-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US ("The Discipline Behind the Flame") */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-900/80 bg-zinc-950/20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 text-left space-y-6">
            <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
              Our Structural Edge
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white">
              The Discipline <br />
              <span className="text-cyan-400">Behind the Flame</span>
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              We operate at the convergence of research, creative storytelling, conversion analysis, and rigorous technical execution under one alchemical roof.
            </p>
            <div className="border-l-2 border-cyan-500/40 pl-4 py-1 text-xs text-zinc-500 max-w-md italic">
              <strong> Gurugram Performance Lab:</strong> Blending creative copy hooks with analytical funnel setups to optimize return values.
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { title: 'Data-Led Insights', desc: 'No guessing. We extract local user search intents and competitor ad history before mapping strategy.' },
              { title: 'Custom Code Craft', desc: 'We build fast, light digital assets that rank well, convert traffic, and load with extreme agility.' },
              { title: 'Conversion Thinking', desc: 'Every line of copy, form field, and visual element is designed to convert visitors into qualified business leads.' },
              { title: 'Agile Scale Method', desc: 'Constant optimization cycles. We scale campaigns only when the conversion funnel is stable.' }
            ].map((usp, idx) => (
              <div key={idx} className="p-6 rounded-2xl border border-zinc-900 bg-zinc-950/45 text-left space-y-2 hover:border-cyan-500/20 transition-all duration-300">
                <div className="w-8 h-8 rounded-lg bg-cyan-950/60 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-3">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">{usp.title}</h3>
                <p className="text-[11px] text-zinc-500 leading-relaxed">{usp.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CASE STUDIES ("What Emerged from Fire") */}
      <section id="case-studies" className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-900/80">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold tracking-widest text-amber-500 uppercase">
            Proven Yield Outcomes
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            What Emerged from Fire
          </h2>
          <p className="text-xs md:text-sm text-zinc-500 uppercase font-bold tracking-wider">
            Lead Generation, Paid Performance & Local Authority Outcomes
          </p>
        </div>

        {/* 3 Case Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[
            {
              category: 'Real Estate Developer',
              title: 'Scaling Qualified Inquiries via SEM & Dedicated Vessels',
              challenge: 'High cost per lead with weak intent signals via templated landing pages.',
              refinement: 'Custom coded landing page + laser PPC ad targeting on high-intent terms.',
              outcome: '+240% ROI Increase, 4.8x ROAS'
            },
            {
              category: 'B2B Enterprise',
              title: 'Dominating Search Ranks through Authority SEO Mapping',
              challenge: 'Low domain visibility across competitive Gurgaon enterprise sectors.',
              refinement: 'Keyword cluster structure mapping + schema optimization + technical SEO fixes.',
              outcome: '2.5x Organic Traffic Growth, #1 Ranked Keywords'
            },
            {
              category: 'Travel & Lifestyle Brand',
              title: 'Reels Strategy & SMM Content Execution',
              challenge: 'Low community trust with generic social posting.',
              refinement: 'Interactive lifestyle creative design + Reels script layout + performance-backed paid amplification.',
              outcome: '1.2M+ Reach, 6.2x Return Ad Value'
            }
          ].map((item, idx) => (
            <div 
              key={idx} 
              className="border border-zinc-900 bg-zinc-950/25 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between hover:border-amber-500/20 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-amber-950/5 to-transparent pointer-events-none" />
              
              <div className="text-left space-y-5">
                <span className="text-[10px] font-black tracking-widest text-amber-400 uppercase">
                  {item.category}
                </span>
                
                <h3 className="text-base font-extrabold text-white leading-snug">
                  {item.title}
                </h3>
                
                <div className="space-y-3 pt-2 text-[11px] text-zinc-400">
                  <div>
                    <strong className="text-zinc-300 block uppercase text-[9px] tracking-wider mb-0.5">Raw Challenge:</strong>
                    <span>{item.challenge}</span>
                  </div>
                  <div>
                    <strong className="text-zinc-300 block uppercase text-[9px] tracking-wider mb-0.5">Strategic Refinement:</strong>
                    <span>{item.refinement}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-900/60 flex items-center justify-between">
                <span className="text-[10px] uppercase text-zinc-500 font-semibold">Verified Yield</span>
                <span className="text-lg font-black text-amber-400 filter drop-shadow-[0_0_8px_rgba(234,179,8,0.25)]">
                  {item.outcome}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a 
            href="#contact" 
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 hover:text-white transition-colors"
          >
            Want Your Brand to Be the Next Result? Let's Talk
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* INDUSTRIES SECTION ("Markets We Read Like Maps") */}
      <section id="industries" className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-900/80 bg-zinc-950/10">
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
            Sector Competency
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Markets We Read Like Maps
          </h2>
          <p className="text-xs md:text-sm text-zinc-500 uppercase font-bold tracking-wider">
            Real Estate, Travel, Aviation, Manufacturing, B2B & High-Consideration Categories
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { id: 're', title: 'Real Estate & Urban Spaces', desc: 'Capturing premium buyers for commercial and residential developments via high-intent lead generation.' },
            { id: 'tr', title: 'Travel & Premium Hospitality', desc: 'Structuring booking acquisition systems and design-led media strategies for boutique resorts and tours.' },
            { id: 'av', title: 'Aviation, MRO & Logistics', desc: 'Positioning complex service capabilities and engineering solutions to global business decision-makers.' },
            { id: 'mn', title: 'Manufacturing & Industrials', desc: 'Transmuting standard listings into digital catalog showcases that capture domestic and international distributors.' },
            { id: 'b2b', title: 'B2B Services & Enterprise', desc: 'Scaling digital authority for professional consulting, tech, and service firms to drive enterprise inquiries.' },
            { id: 'eg', title: 'Emerging Growth Brands', desc: 'Assisting well-positioned startups in building identity, scaling ad spend, and refining sales funnels.' }
          ].map((ind, idx) => (
            <div 
              key={idx} 
              className="p-6 rounded-2xl border border-zinc-900 bg-zinc-950/35 text-left space-y-2 hover:border-cyan-500/20 transition-all duration-300 group"
            >
              <div className="w-8 h-8 rounded-lg bg-zinc-900 group-hover:bg-cyan-950/40 border border-zinc-800 group-hover:border-cyan-500/20 flex items-center justify-center text-zinc-500 group-hover:text-cyan-400 mb-2 transition-all duration-300">
                <Map className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">{ind.title}</h3>
              <p className="text-[11px] text-zinc-500 leading-relaxed">{ind.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS / TRUST ("Words Left Behind in the Smoke") */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-900/80">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-4 text-left space-y-4">
            <span className="text-xs font-bold tracking-widest text-amber-500 uppercase">
              Client Appreciations
            </span>
            <h2 className="text-3xl font-extrabold text-white uppercase">
              Words Left Behind <br />
              <span className="text-amber-400">in the Smoke</span>
            </h2>
            <div className="h-0.5 w-16 bg-amber-500/50 mt-2" />
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-zinc-900 bg-zinc-950/20 text-left space-y-4">
              <p className="text-xs text-zinc-400 italic leading-relaxed">
                "Growth Alchemist Digital transformed our lead acquisition. We had been generating low-intent leads, but their custom code landing pages and targeted search ads delivered actual buyers. Excellent ROI refinement."
              </p>
              <div>
                <strong className="text-xs text-white block uppercase">V. Sharma</strong>
                <span className="text-[10px] text-zinc-500 uppercase">Marketing VP, Real Estate Group</span>
              </div>
            </div>
            <div className="p-6 rounded-2xl border border-zinc-900 bg-zinc-950/20 text-left space-y-4">
              <p className="text-xs text-zinc-400 italic leading-relaxed">
                "Their SEO expertise was exactly what our B2B manufacturing brand needed. They restructured our technical website architecture, mapped keyword intent coordinates, and drove organic inquiries within 5 months."
              </p>
              <div>
                <strong className="text-xs text-white block uppercase">M. Gupta</strong>
                <span className="text-[10px] text-zinc-500 uppercase">Director, Industrial Components Brand</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT SECTION ("Enter the Lab") */}
      <section id="contact" className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-900/80 bg-gradient-to-t from-zinc-950/40 via-[#030308] to-[#030308]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Contact Copy Left */}
          <div className="lg:col-span-5 text-left flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <span className="text-xs font-bold tracking-widest text-amber-500 uppercase">
                Initiate Transmutation
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-white uppercase">
                Enter the Lab
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed max-w-md">
                Ready to refine your digital signals and scale conversion pipelines? Share your brief coordinates, and let our performance team map your custom strategy formula.
              </p>
              
              <div className="space-y-4 text-xs text-zinc-500">
                <div className="flex items-center gap-3">
                  <Flame className="w-4 h-4 text-amber-400" />
                  <span>Based in Gurgaon / Delhi NCR, executing domestic & international client growth.</span>
                </div>
                <div className="flex items-center gap-3">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>Expect a response with growth recommendations within 24-48 hours.</span>
                </div>
              </div>
            </div>

            {/* Quick Contact Info */}
            <div className="pt-6 border-t border-zinc-900 space-y-2 text-xs">
              <span className="block text-zinc-500 uppercase tracking-wider font-semibold">Direct Signals</span>
              <p className="text-zinc-300">
                Email: <a href="mailto:hello@growthalchemist.digital" className="hover:text-amber-400 transition-colors">hello@growthalchemist.digital</a>
              </p>
              <p className="text-zinc-400 text-[10px] italic">
                No jargon. No random noise. Just structured growth conversations.
              </p>
            </div>
          </div>

          {/* Consultation Form Right */}
          <div className="lg:col-span-7 border border-zinc-900/80 rounded-3xl bg-zinc-950/60 p-8 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
            
            {formSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center py-16 text-center space-y-4 animate-[fadeIn_0.5s_ease-out]">
                <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/40 flex items-center justify-center text-amber-400">
                  <CheckCircle2 className="w-8 h-8 animate-bounce" />
                </div>
                <h3 className="text-xl font-bold text-white uppercase">Coordinates Synced Successfully</h3>
                <p className="text-xs text-zinc-400 max-w-sm">
                  Your project brief is inside the chamber. Our growth analysts will review your details and connect with you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5 text-left relative z-10">
                <h3 className="text-sm font-extrabold text-white uppercase tracking-wider mb-4 border-b border-zinc-900 pb-3">
                  Tell Us What Needs Transformation
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase text-zinc-500 font-bold">Your Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Rahul Sharma" 
                      required
                      className="w-full bg-black/40 border border-zinc-800/80 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/50 transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase text-zinc-500 font-bold">Company Name</label>
                    <input 
                      type="text" 
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="e.g. Acmo Builders" 
                      required
                      className="w-full bg-black/40 border border-zinc-800/80 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/50 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase text-zinc-500 font-bold">Email Coordinate</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. rahul@company.com" 
                      required
                      className="w-full bg-black/40 border border-zinc-800/80 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/50 transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase text-zinc-500 font-bold">Mobile Coordinate</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +91 98765 43210" 
                      required
                      className="w-full bg-black/40 border border-zinc-800/80 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/50 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase text-zinc-500 font-bold">Current Website / URL</label>
                  <input 
                    type="url" 
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    placeholder="e.g. https://company.com (leave blank if none)" 
                    className="w-full bg-black/40 border border-zinc-800/80 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/50 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase text-zinc-500 font-bold">Monthly Budget Target</label>
                    <select 
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full bg-black/60 border border-zinc-800/80 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500/50 transition-colors"
                    >
                      <option className="bg-[#030308]">$2,000 - $5,000 / month</option>
                      <option className="bg-[#030308]">$5,000 - $10,000 / month</option>
                      <option className="bg-[#030308]">$10,000 - $25,000 / month</option>
                      <option className="bg-[#030308]">$25,000+ / month</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase text-zinc-500 font-bold">Transmutation Timeline</label>
                    <select 
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleInputChange}
                      className="w-full bg-black/60 border border-zinc-800/80 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500/50 transition-colors"
                    >
                      <option className="bg-[#030308]">Immediate</option>
                      <option className="bg-[#030308]">1 - 3 Months</option>
                      <option className="bg-[#030308]">Planning / RFP Phase</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase text-zinc-500 font-bold">Project Brief Requirements</label>
                  <textarea 
                    rows={4}
                    name="brief"
                    value={formData.brief}
                    onChange={handleInputChange}
                    placeholder="Briefly describe your objectives, target audience, and current challenges..." 
                    className="w-full bg-black/40 border border-zinc-800/80 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/50 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-bold uppercase tracking-wider text-xs bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-black shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5 text-black" />
                  Begin the Transformation
                </button>
              </form>
            )}

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-zinc-900 bg-black/40 pt-16 pb-8 text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          {/* Logo column */}
          <div className="md:col-span-5 text-left space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center">
                <Flame className="w-4.5 h-4.5 text-black" />
              </div>
              <span className="font-black uppercase tracking-wider text-white">
                GROWTH ALCHEMIST DIGITAL
              </span>
            </div>
            <p className="text-[11px] leading-relaxed max-w-sm text-zinc-500">
              Refining digital signals, market campaigns, and lead generation assets into structured commercial growth. Gurgaon / Delhi NCR performance marketing agency.
            </p>
          </div>

          {/* Links Column 1 */}
          <div className="md:col-span-3 text-left space-y-3">
            <h4 className="text-[10px] font-bold text-white uppercase tracking-wider">The Matrix</h4>
            <ul className="space-y-2 text-[11px]">
              <li><a href="#about" className="hover:text-amber-400 transition-colors">The Furnace (Philosophy)</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">The Lab (Services)</a></li>
              <li><a href="#process" className="hover:text-amber-400 transition-colors">Method of Transmutation</a></li>
              <li><a href="#case-studies" className="hover:text-amber-400 transition-colors">Emerged Outcomes</a></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div className="md:col-span-4 text-left space-y-3">
            <h4 className="text-[10px] font-bold text-white uppercase tracking-wider">Keyword Directory</h4>
            <p className="text-[10px] leading-relaxed text-zinc-600">
              SEO Gurgaon • PPC Delhi NCR • Paid Media Agency • Website Development Gurgaon • Social Media Agency Delhi NCR • Lead Generation India • Branding & Creative Services.
            </p>
          </div>

        </div>

        {/* Legal block */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 border-t border-zinc-950 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] tracking-wide">
            © 2026 Growth Alchemist Digital. All rights of transmutation reserved.
          </p>
          <div className="flex gap-4 text-[10px]">
            <a href="#" className="hover:text-zinc-300">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-zinc-300">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP & CONSULT STICKY CTA */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* WhatsApp Icon */}
        <a 
          href="https://wa.me/919876543210?text=Hello%20Growth%20Alchemist%20Digital,%20I%20would%20like%20to%20discuss%20digital%20marketing%20services%20for%20my%20business." 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center text-white shadow-lg shadow-green-500/20 hover:scale-105 transition-all group"
          aria-label="Contact on WhatsApp"
        >
          <MessageCircle className="w-6 h-6 animate-pulse" />
          <span className="absolute right-14 bg-zinc-950 text-white border border-zinc-900 rounded-lg px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            Talk on WhatsApp
          </span>
        </a>
      </div>

    </main>
  );
}
