const tripCatalog = {
  101: {
    title: 'Promenade de Casbah',
    start: '2026-05-10',
    end: '2026-05-10',
    image: '/images/trip1.jpg',
    rating: 4.8,
    guide: 'Ahmed Benali',
    itinerary: [
      '09:00 Rendez-vous à la Place des Martyrs',
      '10:30 Visite du palais ottoman',
      '13:00 Déjeuner traditionnel',
      '15:00 Musée de la Casbah'
    ]
  },
  102: {
    title: 'Expedition au Sahara',
    start: '2026-06-15',
    end: '2026-06-18',
    image: '/images/trip2.jpg',
    rating: 4.9,
    guide: 'Moussa Kel Ahaggar',
    itinerary: [
      'Jour 1 : Arrivee a Djanet',
      'Jour 2 : Exploration du Tassili',
      'Jour 3 : Camp sous les etoiles',
      'Jour 4 : Retour'
    ]
  },
  103: {
    title: 'Visite de Timgad',
    start: '2026-05-20',
    end: '2026-05-20',
    image: '/images/trip3.jpg',
    rating: 4.7,
    guide: 'Karim Chaoui',
    itinerary: [
      '08:30 Depart depuis Batna',
      '10:00 Forum et theatre',
      '12:30 Dejeuner local',
      '14:00 Arc de Trajan'
    ]
  },
  104: {
    title: 'Visite de Constantin',
    start: '2026-07-02',
    end: '2026-07-02',
    image: '/images/trip4.jpg',
    rating: 4.6,
    guide: 'Amina Ziani',
    itinerary: [
      '09:00 Pont Sidi M\'Cid',
      '11:00 Palais d\'Ahmed Bey',
      '13:30 Vue sur les gorges',
      '15:30 Musee culturel'
    ]
  },
  105: {
    title: 'Tournee Djanet',
    start: '2026-08-12',
    end: '2026-08-15',
    image: '/images/trip5.jpg',
    rating: 5,
    guide: 'Ibrahim Tuareg',
    itinerary: [
      'Jour 1 : Route vers l\'oasis',
      'Jour 2 : Iherir',
      'Jour 3 : Gravures prehistoriques',
      'Jour 4 : Retour a Djanet'
    ]
  },
  106: {
    title: 'Circuit Tipaza',
    start: '2026-05-28',
    end: '2026-05-28',
    image: '/images/trip6.jpg',
    rating: 4.5,
    guide: 'Sarah Khelifi',
    itinerary: [
      '10:00 Mausolee royal',
      '12:00 Dejeuner en bord de mer',
      '14:00 Basilique antique',
      '16:00 Point de vue au coucher du soleil'
    ]
  }
};

function normalizeTrip(trip) {
  const catalogEntry = tripCatalog[trip.tripId] || {};

  return {
    tripId: trip.tripId,
    region: trip.region,
    title: catalogEntry.title || trip.title,
    price: trip.price,
    start: trip.start || catalogEntry.start || null,
    end: trip.end || catalogEntry.end || null,
    image: trip.image || catalogEntry.image || '/images/hero.jpg',
    rating: trip.rating ?? catalogEntry.rating ?? 4.5,
    guide: trip.guide || catalogEntry.guide || 'Guide local',
    itinerary: trip.itinerary || catalogEntry.itinerary || []
  };
}

module.exports = { normalizeTrip };
