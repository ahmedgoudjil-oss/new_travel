export function formatTripDate(value) {
  if (!value) return 'Date a confirmer';

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return 'Date a confirmer';

  return parsed.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

export function mapApiTrip(trip) {
  return {
    id: trip.tripId,
    title: trip.title,
    region: trip.region,
    date: formatTripDate(trip.start),
    start: trip.start || '',
    end: trip.end || '',
    price: Number(trip.price) || 0,
    rating: trip.rating ?? 4.5,
    guide: trip.guide || 'Guide local',
    img: trip.image || '/images/hero.jpg',
    itinerary: Array.isArray(trip.itinerary) ? trip.itinerary : []
  };
}
