export interface OfficeLocation {
  id: 'registered-office' | 'office';
  name: string;
  line1: string;
  line2: string;
  area: string;
  city: string;
  pincode: string;
  state: string;
  country: string;
  fullFormatted: string;
  mapsUrl: string;
  embedMapUrl: string;
}

export interface CompanyContact {
  name: string;
  tagline: string;
  websiteDisplay: string;
  websiteUrl: string;
  gstin: string;
  iecCode: string;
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
  name: 'APP – BEST SERVICES ASSURED',
  tagline: 'Precision in Science. Excellence in Service.',
  websiteDisplay: 'www.appanalytical.com',
  websiteUrl: 'https://www.appanalytical.com',
  gstin: '27BDOPP0137M1Z4',
  iecCode: 'BDOPP0137M',
  phones: [
    { display: '+91 86521 48096', value: '+918652148096' },
    { display: '+91 96199 52266', value: '+919619952266' },
  ],
  emails: [
    { label: 'Engineering & Technical Desk', address: 'eng@app-group.in' },
    { label: 'Sales & Enquiries', address: 'sales.appscientific@gmail.com' },
  ],
  primaryEmail: 'eng@app-group.in',
  salesEmail: 'sales.appscientific@gmail.com',
  locations: [
    {
      id: 'registered-office',
      name: 'Registered Office',
      line1: 'B-11, 01st Floor, Sai Krupa',
      line2: 'Charkop Village, M.G. Road',
      area: 'Kandivali (W)',
      city: 'Mumbai',
      pincode: '400067',
      state: 'Maharashtra',
      country: 'India',
      fullFormatted:
        'B-11, 01st Floor, Sai Krupa, Charkop Village, M.G. Road, Kandivali (W), Mumbai – 400067, Maharashtra, India.',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent(
          'B-11, 01st Floor, Sai Krupa, Charkop Village, M.G. Road, Kandivali West, Mumbai 400067, Maharashtra, India'
        ),
      embedMapUrl:
        'https://maps.google.com/maps?q=' +
        encodeURIComponent(
          'B-11, 01st Floor, Sai Krupa, Charkop Village, M.G. Road, Kandivali West, Mumbai 400067, Maharashtra, India'
        ) +
        '&t=&z=15&ie=UTF8&iwloc=&output=embed',
    },
    {
      id: 'office',
      name: 'Office',
      line1: 'Unit No. 172, 01st Floor, Evershine PCS',
      line2: 'Chincholi Bunder, Link Road',
      area: 'Malad (W)',
      city: 'Mumbai',
      pincode: '400064',
      state: 'Maharashtra',
      country: 'India',
      fullFormatted:
        'Unit No. 172, 01st Floor, Evershine PCS, Chincholi Bunder, Link Road, Malad (W), Mumbai – 400064, Maharashtra, India.',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent(
          'Unit No. 172, 01st Floor, Evershine PCS, Chincholi Bunder, Link Road, Malad West, Mumbai 400064, Maharashtra, India'
        ),
      embedMapUrl:
        'https://maps.google.com/maps?q=' +
        encodeURIComponent(
          'Unit No. 172, 01st Floor, Evershine PCS, Chincholi Bunder, Link Road, Malad West, Mumbai 400064, Maharashtra, India'
        ) +
        '&t=&z=15&ie=UTF8&iwloc=&output=embed',
    },
  ],
};
