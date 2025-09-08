// Registration form constants and data

export const REGISTRATION_STEPS = [
  {
    id: 1,
    title: 'General Information',
    description: 'Company and contact information',
  },
  {
    id: 2,
    title: 'PIC Information',
    description: 'Person in Charge details',
  },
  {
    id: 3,
    title: 'Billing & Address',
    description: 'Billing information and address',
  },
  {
    id: 4,
    title: 'Constitutive Document',
    description: 'Required documents upload',
  },
]

export const ACCOUNT_TYPE_OPTIONS = [
  { value: 'company', label: 'Company' },
  { value: 'individual', label: 'Individual' },
]

export const COMPANY_TYPE_OPTIONS = [
  { value: 'data_vendor', label: 'Data Vendor' },
  { value: 'financial_institution', label: 'Financial Institution' },
  { value: 'investment_manager', label: 'Investment Manager' },
  { value: 'broker_dealer', label: 'Broker Dealer' },
  { value: 'bank', label: 'Bank' },
  { value: 'insurance', label: 'Insurance Company' },
]

export const DOMICILE_OPTIONS = [
  { value: 'local', label: 'Local' },
  { value: 'foreign', label: 'Foreign' },
]

export const PIC_TYPE_OPTIONS = [
  { value: 'main_pic', label: 'Main PIC' },
  { value: 'secondary_pic', label: 'Secondary PIC' },
  { value: 'technical_pic', label: 'Technical PIC' },
  { value: 'finance_pic', label: 'Finance PIC' },
]

export const COUNTRY_OPTIONS = [
  { value: 'indonesia', label: 'Indonesia' },
  { value: 'singapore', label: 'Singapore' },
  { value: 'malaysia', label: 'Malaysia' },
  { value: 'thailand', label: 'Thailand' },
  { value: 'philippines', label: 'Philippines' },
]

export const PHONE_COUNTRY_OPTIONS = [
  { value: 'indonesia', label: 'Indonesia (+62)' },
  { value: 'singapore', label: 'Singapore (+65)' },
  { value: 'malaysia', label: 'Malaysia (+60)' },
]

export const EMAIL_TYPE_OPTIONS = [
  { value: 'office', label: 'Office' },
  { value: 'personal', label: 'Personal' },
]

export const DOCUMENT_TYPES = [
  {
    key: 'latest_articles_of_association',
    label: 'Latest Articles of Association',
    required: true,
    description: "Company's latest articles of association document",
  },
  {
    key: 'company_deed',
    label: 'Company Deed',
    required: true,
    description: 'Official company establishment deed',
  },
  {
    key: 'trade_business_license',
    label: 'Trade Business License',
    required: true,
    description: 'Valid trade and business license',
  },
  {
    key: 'business_identification_number',
    label: 'Business Identification Number',
    required: true,
    description: 'Tax identification number (NPWP)',
  },
  {
    key: 'company_domicile_certificate',
    label: 'Company Domicile Certificate',
    required: true,
    description: 'Certificate of company domicile',
  },
]

export const DUMMY_REGISTRATION_DATA = {
  general_information: {
    company_name: 'PT Bank BCA',
    account_type: 'company',
    company_type: 'data_vendor',
    licensee_domicile: 'local',
    address: 'Gedung Menara BCA',
    country: 'indonesia',
    province: 'dki_jakarta',
    city: 'jakarta_selatan',
    postal_code: '10310',
    office_phone: '81312403065',
    mobile_phone: '81312403065',
    email: 'rey@bca.co.id',
    website: 'bca.co.id',
  },
  pic_information: {
    pic_list: [
      {
        pic_name: 'Rey',
        pic_type: 'main_pic',
        office_phone: '81312403065',
        mobile_phone: '81312403065',
        email: 'rey@bca.co.id',
      },
    ],
  },
  billing_address: {
    billing_name: 'Rey',
    address: 'Gedung Menara BCA',
    country: 'indonesia',
    province: 'dki_jakarta',
    city: 'jakarta_selatan',
    postal_code: '10310',
    office_phone: '81312403065',
    mobile_phone: '81312403065',
    email: 'rey@bca.co.id',
  },
}
