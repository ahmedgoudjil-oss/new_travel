 import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Database, Calendar, Waves, Compass, Sun } from 'lucide-react';

const Home = () => {
  const regions = [
    { name: 'North', db: 'NorthDB', city: 'Algiers, Tipaza', icon: Waves, img: '/images/north.jpg', color: 'from-primary to-secondary' },
    { name: 'East', db: 'EastDB', city: 'Batna, Constantine', icon: Compass, img: '/images/east.jpg', color: 'from-secondary to-accent' },
    { name: 'South', db: 'SouthDB', city: 'Tamanrasset, Djanet', icon: Sun, img: '/images/south.jpg', color: 'from-accent to-primary' },
  ];

  return (
    <div className="page-enter">
      {/* Full-Screen Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <img 
          src="/images/hero.jpg" 
          alt="Algeria Mediterranean Coast" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"></div>
        
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <div className="max-w-4xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white text-xs tracking-widest uppercase mb-6">
              <Database size={14} />
              Distributed Booking Platform
            </span>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white leading-tight mb-6 drop-shadow-lg">
              Discover Algeria's<br />Coastal Heritage
            </h1>
            
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
              Explore the Mediterranean charm of North Algeria, ancient ruins of the East, 
              and Sahara wonders of the South—all through our unified distributed booking system.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/trips" 
                className="px-8 py-4 bg-white text-primary font-semibold rounded-full hover:bg-accent transition-all shadow-lg hover:scale-105 flex items-center justify-center gap-2"
              >
                Browse Trips
                <ArrowRight size={18} />
              </Link>
              <Link 
                to="/booking" 
                className="px-8 py-4 bg-primary/80 backdrop-blur-md border-2 border-white/50 text-white font-semibold rounded-full hover:bg-primary transition-all flex items-center justify-center gap-2"
              >
                Quick Book
              </Link>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Regional Cards */}
      <section className="bg-background py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              Three Regions, One Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Each region managed by its own database node for optimal performance and cultural authenticity.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {regions.map((region) => (
              <Link 
                key={region.name} 
                to={`/trips?region=${region.name}`} 
                className="group relative h-[420px] rounded-2xl overflow-hidden shadow-soft hover:shadow-medium transition-all duration-500"
              >
 <img 
                  src={region.img} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  alt={region.name} 
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${region.color} opacity-60 group-hover:opacity-80 transition-opacity`} />
                
                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <div className="flex items-center gap-2 mb-3">
                    <region.icon size={18} className="text-white" />
                    <span className="text-white/90 text-xs tracking-widest uppercase">{region.db}</span>
                  </div>
                  <h3 className="font-display text-2xl text-white mb-2 group-hover:translate-x-1 transition-transform">
                    {region.name} Region
                  </h3>
                  <p className="text-white/80 mb-4 text-sm leading-relaxed">{region.city}</p>
                  
                  <div className="flex items-center gap-2 text-white font-medium text-sm group-hover:gap-4 transition-all">
                    Explore <ArrowRight size={18} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              Why AlgeriaConnect?
            </h2>
            <p className="text-lg text-gray-600">Built on distributed database technology for seamless travel</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-background p-8 rounded-2xl border border-accent/30 shadow-soft hover:shadow-medium transition">
              <div className="w-14 h-14 ocean-gradient rounded-xl flex items-center justify-center mb-4">
                <Database size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-dark">Distributed Architecture</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Data fragmented across NorthDB, EastDB, and SouthDB for regional autonomy and faster queries.
              </p>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-accent/30 shadow-soft hover:shadow-medium transition">
              <div className="w-14 h-14 ocean-gradient rounded-xl flex items-center justify-center mb-4">
                <Waves size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-dark">Seamless Experience</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Unified booking interface hides database complexity—users see one platform, not three nodes.
              </p>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-accent/30 shadow-soft hover:shadow-medium transition">
              <div className="w-14 h-14 ocean-gradient rounded-xl flex items-center justify-center mb-4">
                <Compass size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-dark">Cultural Discovery</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Curated itineraries with local guides, from Roman ruins to Sahara oases and coastal heritage.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;