import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Check,
  Calendar,
  User,
  Mail,
  Phone,
  ArrowLeft,
  MapPin,
  Star,
  ShieldCheck,
  CreditCard,
  Globe
} from 'lucide-react';
import api from '../services/api';
import { mapApiTrip } from '../utils/tripFormatters';

const Booking = () => {
  const [searchParams] = useSearchParams();
  const tripId = searchParams.get('id');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    guests: '1'
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [referenceId, setReferenceId] = useState(null);
  const [error, setError] = useState(null);
  const [bookingRegion, setBookingRegion] = useState(null);
  const [trip, setTrip] = useState(null);

  useEffect(() => {
    if (!tripId) return;

    const fetchTrip = async () => {
      setLoading(true);
      setError(null);

      try {
        const { data } = await api.get(`/trips/${tripId}`);
        const mappedTrip = mapApiTrip(data);
        setTrip(mappedTrip);
        setFormData((current) => ({
          ...current,
          date: current.date || mappedTrip.start || ''
        }));
      } catch (err) {
        setError('Trip not found in distributed fragments');
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrip();
  }, [tripId]);

  const handleInputChange = (field) => (event) => {
    setFormData((current) => ({
      ...current,
      [field]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!trip) {
      setError('Select a trip before submitting a booking.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { data } = await api.post('/bookings', {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        tripId: parseInt(tripId, 10),
        date: formData.date || trip.start,
        guests: parseInt(formData.guests, 10),
        amount: trip.price * parseInt(formData.guests, 10)
      });

      setReferenceId(`#ALG-${String(data.bookingId).slice(-6)}`);
      setBookingRegion(data.region);
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed. Check backend console.');
      console.error('Booking error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!tripId && !submitted) {
    return (
      <div className="page-enter min-h-[80vh] flex flex-col items-center justify-center px-6 text-center bg-background">
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-soft border border-accent/30">
          <MapPin size={32} className="text-primary" />
        </div>
        <h2 className="text-3xl font-display font-bold text-dark mb-4">No Trip Selected</h2>
        <p className="text-gray-600 max-w-md mb-8">
          Please browse our catalog and select a cultural experience to begin your booking journey.
        </p>
        <Link
          to="/trips"
          className="px-8 py-3 bg-primary text-white font-semibold rounded-full hover:bg-secondary transition-all shadow-glow flex items-center gap-2"
        >
          <ArrowLeft size={18} />
          Browse Trips
        </Link>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="page-enter min-h-screen flex items-center justify-center px-6 py-20 bg-background">
        <div className="max-w-lg w-full bg-white rounded-3xl shadow-medium p-8 md:p-12 text-center border border-accent/20 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent/20 rounded-full blur-2xl" />

          <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} strokeWidth={3} />
          </div>

          <h2 className="text-3xl font-display font-bold text-dark mb-2">Booking Synchronized!</h2>

          <p className="text-gray-500 mb-8">
            Your reservation has been successfully committed across the distributed nodes.
          </p>

          <div className="bg-background rounded-2xl p-6 text-left mb-8 border border-accent/30">
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-accent/20">
              <span className="text-sm text-gray-500 flex items-center gap-1">
                <Globe size={14} />
                Reference ID
              </span>
              <span className="font-mono font-bold text-primary">{referenceId}</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <MapPin size={14} className="text-primary" />
              Region Fragment: <span className="font-medium">{bookingRegion}</span>
            </div>

            <h3 className="text-xl font-bold text-dark mb-1">{trip?.title}</h3>

            <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
              <MapPin size={14} className="text-primary" />
              {trip?.region} Region - {trip?.guide}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Date</span>
                <span className="font-medium text-dark">{formData.date || trip?.date}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Guests</span>
                <span className="font-medium text-dark">{formData.guests} Person(s)</span>
              </div>

              <div className="flex justify-between text-sm pt-2 border-t border-accent/20 mt-2">
                <span className="text-gray-500">Total Paid</span>
                <span className="font-bold text-primary text-lg">
                  {((trip?.price || 0) * parseInt(formData.guests, 10)).toLocaleString()} DZD
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <Link
              to="/"
              className="flex-1 px-6 py-3 bg-white border-2 border-accent/30 text-dark font-semibold rounded-xl hover:border-primary hover:text-primary transition-all"
            >
              Home
            </Link>
            <button
              onClick={() => window.print()}
              className="flex-1 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-secondary transition-all shadow-glow"
            >
              Download PDF
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-enter min-h-screen bg-background py-24 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <Link
            to="/trips"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-primary transition-colors mb-2"
          >
            <ArrowLeft size={16} />
            Back to Catalog
          </Link>

          <div className="bg-white rounded-3xl shadow-medium overflow-hidden border border-accent/20">
            <div className="relative h-64">
              {trip ? (
                <img src={trip.img} alt={trip.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-accent/10 animate-pulse" />
              )}
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-display font-bold text-dark">
                    {trip?.title || 'Loading trip...'}
                  </h1>
                  <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                    <MapPin size={14} className="text-primary" />
                    {trip?.region || 'Region a confirmer'}
                  </p>
                </div>

                {trip ? (
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-amber-500">
                    <Star size={14} fill="currentColor" />
                    {trip.rating}
                  </span>
                ) : null}
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-background border border-accent/20 p-4">
                  <p className="text-gray-500 mb-1">Date</p>
                  <p className="font-semibold text-dark flex items-center gap-2">
                    <Calendar size={14} className="text-primary" />
                    {trip?.date || 'Date a confirmer'}
                  </p>
                </div>

                <div className="rounded-2xl bg-background border border-accent/20 p-4">
                  <p className="text-gray-500 mb-1">Guide</p>
                  <p className="font-semibold text-dark">{trip?.guide || 'Guide local'}</p>
                </div>
              </div>

              <div className="rounded-2xl bg-background border border-accent/20 p-4">
                <p className="text-gray-500 mb-1">Prix par personne</p>
                <p className="text-2xl font-bold text-primary">
                  {trip ? `${trip.price.toLocaleString()} DZD` : '--'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl shadow-medium p-8 md:p-10 border border-accent/20">
            {error ? (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 border border-red-200 text-sm">
                {error}
              </div>
            ) : null}

            {loading && !trip ? (
              <div className="text-sm text-gray-500 mb-6">Loading trip from distributed fragments...</div>
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <h2 className="text-2xl font-display font-bold text-dark">Confirmer la reservation</h2>
                <p className="text-gray-500 mt-2">
                  Renseignez vos coordonnees. La reservation sera ecrite dans le noeud regional du voyage.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm font-medium text-dark flex items-center gap-2 mb-2">
                    <User size={16} className="text-primary" />
                    Nom complet
                  </span>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange('name')}
                    className="w-full rounded-2xl border border-accent/30 bg-background px-4 py-3 outline-none focus:border-primary"
                    placeholder="Votre nom"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-dark flex items-center gap-2 mb-2">
                    <Mail size={16} className="text-primary" />
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange('email')}
                    className="w-full rounded-2xl border border-accent/30 bg-background px-4 py-3 outline-none focus:border-primary"
                    placeholder="vous@example.com"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-dark flex items-center gap-2 mb-2">
                    <Phone size={16} className="text-primary" />
                    Telephone
                  </span>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleInputChange('phone')}
                    className="w-full rounded-2xl border border-accent/30 bg-background px-4 py-3 outline-none focus:border-primary"
                    placeholder="0550 00 00 00"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-dark flex items-center gap-2 mb-2">
                    <Calendar size={16} className="text-primary" />
                    Date souhaitee
                  </span>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={handleInputChange('date')}
                    className="w-full rounded-2xl border border-accent/30 bg-background px-4 py-3 outline-none focus:border-primary"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-sm font-medium text-dark flex items-center gap-2 mb-2">
                  <CreditCard size={16} className="text-primary" />
                  Nombre de voyageurs
                </span>
                <select
                  value={formData.guests}
                  onChange={handleInputChange('guests')}
                  className="w-full rounded-2xl border border-accent/30 bg-background px-4 py-3 outline-none focus:border-primary"
                >
                  {[1, 2, 3, 4, 5, 6].map((guestCount) => (
                    <option key={guestCount} value={guestCount}>
                      {guestCount} voyageur{guestCount > 1 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </label>

              <div className="rounded-2xl bg-background border border-accent/20 p-5 space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <ShieldCheck size={16} className="text-primary" />
                  Transaction distribuee
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Voyage</span>
                  <span className="font-medium text-dark">{trip?.title || '--'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Region</span>
                  <span className="font-medium text-dark">{trip?.region || '--'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Total</span>
                  <span className="font-bold text-primary">
                    {trip ? `${(trip.price * parseInt(formData.guests, 10)).toLocaleString()} DZD` : '--'}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !trip}
                className="w-full px-6 py-4 bg-primary text-white font-semibold rounded-2xl hover:bg-secondary transition-all shadow-glow disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Synchronisation...' : 'Confirmer la reservation'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
