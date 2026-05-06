import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Filter, Star, MapPin, Calendar, ArrowRight } from 'lucide-react';
import api from '../services/api';
import { mapApiTrip } from '../utils/tripFormatters';

const regionColors = {
  North: { badge: 'bg-primary/10 text-primary border-primary/20' },
  South: { badge: 'bg-secondary/10 text-secondary border-secondary/20' },
  East: { badge: 'bg-accent/30 text-primary border-accent/50' }
};

const Trips = () => {
  const [searchParams] = useSearchParams();
  const regionFilter = searchParams.get('region') || 'All';

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTrips = async () => {
      setLoading(true);

      try {
        const { data } = await api.get(`/trips?region=${regionFilter}`);
        setTrips(data.map(mapApiTrip));
        setError(null);
      } catch (err) {
        setError('Failed to fetch distributed trip data');
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
  }, [regionFilter]);

  return (
    <div className="page-enter pt-24 pb-20 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-dark mb-2">
              {regionFilter === 'All' ? 'Tous les voyages culturels' : `Voyages region ${regionFilter}`}
            </h1>
            <p className="text-gray-600">
              {loading
                ? 'Interrogation de fragments distribues...'
                : error || 'Vue globale synchronisee avec succes.'}
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-accent/30 shadow-soft">
            <Filter size={16} className="text-primary" />
            <span className="text-sm text-gray-600">{trips.length} resultat</span>
          </div>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white rounded-2xl border border-accent/30 p-4 animate-pulse">
                <div className="h-48 bg-accent/20 rounded-xl mb-4" />
                <div className="h-4 bg-accent/20 rounded w-3/4 mb-2" />
                <div className="h-3 bg-accent/20 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-20 text-red-500">
            <p>{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 bg-primary text-white rounded-full hover:bg-secondary transition"
            >
              Retry
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trips.map((trip) => (
              <div
                key={trip.id}
                className="group bg-white rounded-2xl border border-accent/30 shadow-soft hover:shadow-medium transition overflow-hidden"
              >
                <div className="relative h-48">
                  <img src={trip.img} className="w-full h-full object-cover" alt={trip.title} />
                  <span
                    className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold border ${
                      regionColors[trip.region]?.badge || regionColors.North.badge
                    }`}
                  >
                    Fragment {trip.region}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex justify-between items-start mb-2 gap-4">
                    <h3 className="text-lg font-bold leading-tight group-hover:text-primary transition">
                      {trip.title}
                    </h3>

                    <div className="flex items-center gap-1 text-amber-500 text-xs font-semibold">
                      <Star size={12} fill="currentColor" />
                      {trip.rating}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {trip.date}
                    </span>

                    <span className="flex items-center gap-1">
                      <MapPin size={12} />
                      {trip.region}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-accent/20">
                    <div>
                      <span className="text-xs text-gray-400">Depuis</span>
                      <p className="text-lg font-bold text-dark">{trip.price.toLocaleString()} DZD</p>
                    </div>

                    <Link
                      to={`/booking?id=${trip.id}`}
                      className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-full hover:bg-secondary transition flex items-center gap-1 shadow-soft hover:shadow-glow"
                    >
                      Livre
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Trips;
