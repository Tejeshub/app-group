export interface OfficeLocation {
  id: string;
  name: string;
  line1: string;
  line2: string;
  area: string;
  city: string;
  pincode?: string;
  country: string;
  fullFormatted: string;
  mapsUrl: string;
  embedMapUrl: string;
}

export interface CompanyContact {
  name: string;
  tradingName: string;
  tagline: string;
  phones: {
    display: string;
    value: string;
  }[];
  emails: {
    label: string;
    address: string;
  }[];
  primaryEmail: string;
  salesEmail: string;
  locations: OfficeLocation[];
}

export const COMPANY_CONTACT: CompanyContact = {
  name: 'APP Group',
  tradingName: 'Post Supplies & Services',
  tagline: 'Scientific & Laboratory Equipment Supplier',
  phones: [
    { display: '+91 86521 48096', value: '+918652148096' },
    { display: '+91 96199 52266', value: '+919619952266' },
  ],
  emails: [
    { label: 'Engineering & Technical Desk', address: 'eng@app-group.in' },
    { label: 'Sales & Quotations', address: 'salesaposcientific@gmail.com' },
  ],
  primaryEmail: 'eng@app-group.in',
  salesEmail: 'salesaposcientific@gmail.com',
  locations: [
    {
      id: 'evershine-mall',
      name: 'Evershine Mall Office',
      line1: '172, 1st Floor, Evershine Mall',
      line2: 'Chincholi Bunder Road',
      area: 'Malad West',
      city: 'Mumbai',
      pincode: '400064',
      country: 'India',
      fullFormatted:
        '172, 1st Floor, Evershine Mall, Chincholi Bunder Road, Malad West, Mumbai – 400064, India',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent('172, 1st floor, Evershine Mall, Chincholi bunder Road, malad west Mumbai India'),
      embedMapUrl:
        'https://maps.google.com/maps?q=' +
        encodeURIComponent('172, 1st floor, Evershine Mall, Chincholi bunder Road, malad west Mumbai India') +
        '&t=&z=15&ie=UTF8&iwloc=&output=embed',
    },
    {
      id: 'sai-krupa',
      name: 'Sai Krupa Office',
      line1: 'B-1, 1st Floor, Sai Krupa',
      line2: 'Charkop Village, M.A. Road',
      area: 'Kandivali West',
      city: 'Mumbai',
      pincode: '400067',
      country: 'India',
      fullFormatted:
        'B-1, 1st Floor, Sai Krupa, Charkop Village, M.A. Road, Kandivali West, Mumbai – 400067, India',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent('Sai Krupa, Charkop Village, M.A. Road, Kandivali West, Mumbai 400067 India'),
      embedMapUrl:
        'https://maps.google.com/maps?q=' +
        encodeURIComponent('Sai Krupa, Charkop Village, M.A. Road, Kandivali West, Mumbai 400067 India') +
        '&t=&z=15&ie=UTF8&iwloc=&output=embed',
    },
  ],
};
