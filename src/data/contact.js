export const contactInfo = {
  clinicName: 'Shayans Align Dental',
  clinicSubtitle: 'Invisalign & Orthodontic Centre',
  clinicFullName: 'Shayans Align Dental — Invisalign & Orthodontic Centre',
  doctor: 'Dr. Salimiah MDS',
  email: 'shayansaligndental@gmail.com',
  phones: [
    { display: '+91 94937 00749', tel: '+919493700749' },
    { display: '+91 94931 84596', tel: '+919493184596' },
  ],
  workingHours: '9:00 AM - 9:00 PM',
  addressLines: [
    '45/203-K-150, 1st Floor, Above Gowtam Kiranam Shop,',
    'Opp. H.P. Petrol Pump, V.R. Colony Main Road,',
    'Veenus Colony, Kurnool, Andhra Pradesh, India',
  ],
};

export const formatAddress = (separator = ', ') =>
  contactInfo.addressLines.join(separator);
