export const agents = [
  {
    id: 1,
    name: 'Webdesign NL',
    status: 'Actief',
    description: 'Kleine bedrijven zonder website in Nederland',
    leads: 142,
    sent: 98,
    replied: 26,
    meetings: 4,
    lastRun: '2 uur geleden',
  },
  {
    id: 2,
    name: 'E-commerce Vlaanderen',
    status: 'Actief',
    description: 'Webshops zonder SEO-optimalisatie in België',
    leads: 87,
    sent: 61,
    replied: 9,
    meetings: 2,
    lastRun: '5 uur geleden',
  },
  {
    id: 3,
    name: 'Horeca Utrecht',
    status: 'Gepauzeerd',
    description: 'Restaurants en cafés in de regio Utrecht',
    leads: 55,
    sent: 34,
    replied: 3,
    meetings: 0,
    lastRun: 'Gisteren',
  },
];

export const leads = [
  { id: 1, company: 'Studio Noor', contact: 'Noor van Dijk', email: 'noor@studionoor.nl', website: 'studionoor.nl', phone: '+31 6 12345678', agent: 'Webdesign NL', status: 'Interested', date: '01 jun 2025', aiSummary: 'Noor reageerde positief op het eerste bericht. Vraagt om een offerte voor een nieuwe website. Heeft een budget van €2.000-€5.000 en wil graag een afspraak plannen volgende week.' },
  { id: 2, company: 'Agency Helder', contact: 'Tom Helder', email: 'tom@agencyhelder.nl', website: 'agencyhelder.nl', phone: '+31 6 23456789', agent: 'Webdesign NL', status: 'Meeting', date: '31 mei 2025', aiSummary: 'Afspraak gepland voor dinsdag 4 juni. Tom wil graag een volledige rebrand inclusief website en socials. Groot potentieel project.' },
  { id: 3, company: 'Groei Marketing', contact: 'Lisa de Groot', email: 'lisa@groeimarketing.nl', website: 'groeimarketing.nl', phone: '+31 6 34567890', agent: 'E-commerce Vlaanderen', status: 'Replied', date: '30 mei 2025', aiSummary: 'Lisa heeft gereageerd met vragen over onze aanpak. Ze wil meer informatie over prijzen en referenties voordat ze verder gaat.' },
  { id: 4, company: 'Pixel Co', contact: 'Bas Jansen', email: 'bas@pixelco.nl', website: 'pixelco.nl', phone: '+31 6 45678901', agent: 'Webdesign NL', status: 'Sent', date: '29 mei 2025', aiSummary: 'Bericht verstuurd. Nog geen reactie ontvangen. Follow-up inplannen na 3 dagen.' },
  { id: 5, company: 'Vastgoed Noord', contact: 'Erik Smit', email: 'erik@vastgoednoord.nl', website: 'vastgoednoord.nl', phone: '+31 6 56789012', agent: 'Horeca Utrecht', status: 'New', date: '28 mei 2025', aiSummary: null },
  { id: 6, company: 'De Bakkerij', contact: 'Maria Bakker', email: 'maria@debakkerij.nl', website: 'debakkerij.nl', phone: '+31 6 67890123', agent: 'Horeca Utrecht', status: 'Sent', date: '27 mei 2025', aiSummary: 'Bericht verstuurd over website verbetering. Specialiseert zich in ambachtelijk brood.' },
  { id: 7, company: 'TechStart Amsterdam', contact: 'Daan Visser', email: 'daan@techstart.nl', website: 'techstart.nl', phone: '+31 6 78901234', agent: 'Webdesign NL', status: 'Lost', date: '26 mei 2025', aiSummary: 'Lead heeft aangegeven al een bureau te hebben gekozen.' },
  { id: 8, company: 'Fitness First NL', contact: 'Sandra Wolff', email: 'sandra@fitnessfirst.nl', website: 'fitnessfirst.nl', phone: '+31 6 89012345', agent: 'E-commerce Vlaanderen', status: 'Replied', date: '25 mei 2025', aiSummary: 'Sandra vraagt naar mogelijkheden voor online boekingen en een ledenportaal.' },
  { id: 9, company: 'Bouw & Zo', contact: 'Pieter Bouwman', email: 'pieter@bouwenzo.nl', website: 'bouwenzo.nl', phone: '+31 6 90123456', agent: 'Webdesign NL', status: 'New', date: '24 mei 2025', aiSummary: null },
  { id: 10, company: 'Kapper Stijl', contact: 'Fatima El Amrani', email: 'fatima@kapperstijl.nl', website: 'kapperstijl.nl', phone: '+31 6 01234567', agent: 'Horeca Utrecht', status: 'Interested', date: '23 mei 2025', aiSummary: 'Fatima is geïnteresseerd in een nieuwe website en online boekingssysteem voor haar kapsalon.' },
];

export const activityFeed = [
  { id: 1, color: '#10b981', text: 'Studio Noor heeft gereageerd op je bericht', time: '2 min geleden' },
  { id: 2, color: '#8b5cf6', text: 'Meeting gepland met Agency Helder op 4 juni', time: '1 uur geleden' },
  { id: 3, color: '#6366f1', text: 'Agent "Webdesign NL" heeft 12 nieuwe leads gevonden', time: '2 uur geleden' },
  { id: 4, color: '#3b82f6', text: 'Groei Marketing heeft je follow-up beantwoord', time: '3 uur geleden' },
  { id: 5, color: '#f59e0b', text: '8 berichten verstuurd via Outreach agent', time: '5 uur geleden' },
  { id: 6, color: '#10b981', text: 'Kapper Stijl heeft interesse getoond', time: '6 uur geleden' },
  { id: 7, color: '#6366f1', text: 'Agent "E-commerce Vlaanderen" gestart', time: 'Gisteren, 18:42' },
  { id: 8, color: '#ef4444', text: 'TechStart Amsterdam gemarkeerd als Lost', time: 'Gisteren, 15:10' },
];

export const lineChartData = [
  { date: '3 mei', leads: 5 },
  { date: '4 mei', leads: 8 },
  { date: '5 mei', leads: 6 },
  { date: '6 mei', leads: 11 },
  { date: '7 mei', leads: 9 },
  { date: '8 mei', leads: 14 },
  { date: '9 mei', leads: 7 },
  { date: '10 mei', leads: 10 },
  { date: '11 mei', leads: 13 },
  { date: '12 mei', leads: 8 },
  { date: '13 mei', leads: 15 },
  { date: '14 mei', leads: 12 },
  { date: '15 mei', leads: 18 },
  { date: '16 mei', leads: 11 },
  { date: '17 mei', leads: 9 },
  { date: '18 mei', leads: 16 },
  { date: '19 mei', leads: 14 },
  { date: '20 mei', leads: 7 },
  { date: '21 mei', leads: 10 },
  { date: '22 mei', leads: 13 },
  { date: '23 mei', leads: 17 },
  { date: '24 mei', leads: 11 },
  { date: '25 mei', leads: 8 },
  { date: '26 mei', leads: 14 },
  { date: '27 mei', leads: 12 },
  { date: '28 mei', leads: 16 },
  { date: '29 mei', leads: 10 },
  { date: '30 mei', leads: 15 },
  { date: '31 mei', leads: 13 },
  { date: '1 jun', leads: 9 },
];

export const pieChartData = [
  { name: 'Nieuw', value: 48, color: '#6366f1' },
  { name: 'Verstuurd', value: 142, color: '#f59e0b' },
  { name: 'Gereageerd', value: 38, color: '#3b82f6' },
  { name: 'Interested', value: 14, color: '#10b981' },
  { name: 'Meeting', value: 6, color: '#8b5cf6' },
  { name: 'Lost', value: 22, color: '#ef4444' },
];

export const outreachItems = [
  { id: 1, company: 'Studio Noor', contact: 'Noor van Dijk', agent: 'Webdesign NL', status: 'Interested', message: 'Hoi Noor,\n\nIk zag dat Studio Noor prachtig creatief werk maakt, maar de huidige website doet jullie portfolio niet genoeg recht. Wij helpen creatieve bureaus als Studio Noor met een moderne website die écht converteert.\n\nMag ik je een vrijblijvend voorstel sturen?\n\nMet vriendelijke groet,\nJan de Vries\nProspera', reply: 'Hoi Jan, thanks voor je bericht! Ja, we zijn inderdaad toe aan een nieuwe site. Zou graag meer horen over jullie aanpak en prijzen.', time: '2 min geleden' },
  { id: 2, company: 'Agency Helder', contact: 'Tom Helder', agent: 'Webdesign NL', status: 'Meeting', message: 'Goedemiddag Tom,\n\nIk kom Agency Helder regelmatig tegen in de Amsterdamse marketingscene. Jullie werk voor lokale merken is indrukwekkend. Ik denk dat een vernieuwd digitaal platform jullie groei naar de volgende fase kan brengen.\n\nZin om even te sparren?\n\nGroet, Jan', reply: 'Hey Jan! Toevallig zijn we bezig met een rebrand. Laten we die afspreken. Dinsdag 4 juni werkt voor mij.', time: '1 uur geleden' },
  { id: 3, company: 'Groei Marketing', contact: 'Lisa de Groot', agent: 'E-commerce Vlaanderen', status: 'Replied', message: 'Beste Lisa,\n\nGroei Marketing heeft een sterke reputatie opgebouwd in digitale marketing. Ik geloof dat we jullie online aanwezigheid kunnen versterken met een website die even krachtig is als jullie dienstverlening.\n\nKan ik je meer vertellen over onze aanpak?\n\nMet groet, Jan', reply: 'Dag Jan, bedankt voor je bericht. Kun je wat meer vertellen over jullie prijzen en welke resultaten jullie eerder hebben behaald?', time: '3 uur geleden' },
  { id: 4, company: 'Pixel Co', contact: 'Bas Jansen', agent: 'Webdesign NL', status: 'Sent', message: 'Hi Bas,\n\nPixel Co maakt geweldig visueel werk — dat zag ik direct op jullie socials. Maar een website die dat niveau weerspiegelt, kan het verschil maken bij nieuwe klanten.\n\nZin om te ontdekken wat er mogelijk is?\n\nJan', reply: null, time: '5 uur geleden' },
  { id: 5, company: 'De Bakkerij', contact: 'Maria Bakker', agent: 'Horeca Utrecht', status: 'Sent', message: 'Beste Maria,\n\nDe Bakkerij staat bekend om haar ambachtelijke producten. Een moderne website met online besteloptie kan jullie klantenbestand flink uitbreiden — zeker in de huidige markt.\n\nBenieuwd naar de mogelijkheden?\n\nJan de Vries', reply: null, time: 'Gisteren' },
  { id: 6, company: 'Kapper Stijl', contact: 'Fatima El Amrani', agent: 'Horeca Utrecht', status: 'Interested', message: 'Hoi Fatima,\n\nIk zag dat Kapper Stijl prachtige recensies heeft op Google. Met een moderne website en online boekingssysteem kun je nog meer klanten aantrekken en je agenda efficiënter beheren.\n\nWil je hier meer over weten?\n\nJan', reply: 'Hoi Jan! Ja dit klinkt heel interessant. Ik wil al lang een online boekingssysteem. Wat zijn jullie tarieven?', time: '6 uur geleden' },
];

export const pipelineColumns = [
  {
    id: 'new', title: 'Nieuw', color: '#6366f1',
    cards: [
      { id: 1, company: 'Vastgoed Noord', contact: 'Erik Smit', value: '€1.200', agent: 'Horeca Utrecht' },
      { id: 2, company: 'Bouw & Zo', contact: 'Pieter Bouwman', value: '€800', agent: 'Webdesign NL' },
      { id: 3, company: 'Schildersbedrijf Wit', contact: 'Henk Wit', value: '€600', agent: 'Webdesign NL' },
    ],
  },
  {
    id: 'sent', title: 'Verstuurd', color: '#f59e0b',
    cards: [
      { id: 4, company: 'Pixel Co', contact: 'Bas Jansen', value: '€2.400', agent: 'Webdesign NL' },
      { id: 5, company: 'De Bakkerij', contact: 'Maria Bakker', value: '€900', agent: 'Horeca Utrecht' },
      { id: 6, company: 'AutoHuis Breda', contact: 'Frank Auto', value: '€1.800', agent: 'Webdesign NL' },
    ],
  },
  {
    id: 'replied', title: 'Gereageerd', color: '#3b82f6',
    cards: [
      { id: 7, company: 'Groei Marketing', contact: 'Lisa de Groot', value: '€3.200', agent: 'E-commerce' },
      { id: 8, company: 'Fitness First NL', contact: 'Sandra Wolff', value: '€2.100', agent: 'E-commerce' },
    ],
  },
  {
    id: 'interested', title: 'Interested', color: '#10b981',
    cards: [
      { id: 9, company: 'Studio Noor', contact: 'Noor van Dijk', value: '€4.500', agent: 'Webdesign NL' },
      { id: 10, company: 'Kapper Stijl', contact: 'Fatima El Amrani', value: '€1.400', agent: 'Horeca Utrecht' },
    ],
  },
  {
    id: 'meeting', title: 'Meeting', color: '#8b5cf6',
    cards: [
      { id: 11, company: 'Agency Helder', contact: 'Tom Helder', value: '€8.000', agent: 'Webdesign NL' },
      { id: 12, company: 'StartupHub Eindhoven', contact: 'Roos de Jong', value: '€5.500', agent: 'Webdesign NL' },
    ],
  },
  {
    id: 'proposal', title: 'Voorstel', color: '#ec4899',
    cards: [
      { id: 13, company: 'MediaGroup BV', contact: 'Arjan Meijer', value: '€12.000', agent: 'Webdesign NL' },
    ],
  },
  {
    id: 'lost', title: 'Lost', color: '#ef4444',
    cards: [
      { id: 14, company: 'TechStart Amsterdam', contact: 'Daan Visser', value: '€3.000', agent: 'Webdesign NL' },
      { id: 15, company: 'Café De Kroeg', contact: 'Wim Kroeg', value: '€700', agent: 'Horeca Utrecht' },
    ],
  },
];
