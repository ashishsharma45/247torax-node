export interface IETarget {
  event: MouseEvent;
}

export interface KEYPAIR {
  [key: string]: unknown;
}

export interface DATATABLE_COLUMN {
  dataField: string;
  text: string;
  hidden?: boolean;
  value?: string;
  search?: boolean;
}
export interface DATATABLE_ROWS {
  [field: string]: JSX.Element | JSX.Element[] | string | number | boolean;
}

export interface ACTION {
  payload?: {
    [key: string]: unknown;
  };
  model?: string;
}
export interface REQUEST {
  status: boolean;
  data?: unknown;
  errros?: unknown;
}

export interface PAYLOAD {
  data?: unknown;
}
export type RESPONSE = {
  success: boolean;
  data?: unknown;
  errors?: unknown;
};
export interface HANDLE_ERRORS {
  [key: string]: string[];
}
export interface REGISTER {
  (action: ACTION): unknown;
}

// Address List Add Interface
export interface ADDRESS {
  [key: string]: unknown;
  geoPoint?: {
    coordinates: number[];
  };
}

export interface Address {
  address: string;
  city: string;
  state: string;
  country: string;
  zipcode: string;
  buildingNo?: string;
  streetAddress?: string;
  tag: string;
  name?: string;
  phone?: string;
}

export interface FullAddress extends Address {
  geoPoint?: {
    coordinates: number[];
  };
}

export interface ADDRESSES extends Address {
  _id: string;
  tag: string;
  action?: JSX.Element;
  location?: string;
  fullAddress?: FullAddress;
  isDefault?: boolean;
}

export interface ADDRESS_PROPS {
  [key: string]: unknown;
  component?: (data: { [key: string]: unknown }) => void;
  state?: {
    [key: string]: ADDRESS;
  };
  edit?: boolean;
}

// user List Add Interface
export interface USER {
  id: string;
  name: string;
  action?: JSX.Element;
  email?: string;
  status?: boolean;
  mobile_number?: string;
  image?: string;
}

export interface USER_PROPS {
  [key: string]: unknown;
  component?: (data: { [key: string]: unknown }) => void;
  state?: {
    [key: string]: USER;
  };
  edit?: boolean;
}

// Course List Add Interface

export interface COURSE {
  id: string;
  name: string;
  short_description?: string;
  long_description?: string;
  duraion_course?: string;
  total_seat?: string;
  site_visits?: string;
  action?: JSX.Element;
  status?: boolean;
  image?: string;
}
export interface COURSE_PROPS {
  [key: string]: unknown;
  component?: (data: { [key: string]: unknown }) => void;
  state: {
    [key: string]: COURSE;
  };
  edit?: boolean;
}

// Front Page List Add Interface

export interface FRONTPAGE {
  id: string;
  type: string;
  title?: string;
  description?: string;
  action?: JSX.Element;
  status?: boolean;
  image?: string;
}
export interface FRONTPAGE_PROPS {
  [key: string]: unknown;
  component?: (data: { [key: string]: unknown }) => void;
  state: {
    [key: string]: FRONTPAGE;
  };
  edit?: boolean;
}

export interface BLOGSPAGE {
  id: string;
  category: string;
  title?: string;
  short_description?: string;
  long_description?: string;
  slug?: string;
  event_date?: string;
  author_name?: string;
  meta_title?: string;
  meta_keyword?: string;
  meta_description?: string;
  meta_social_description?: string;
  action?: JSX.Element;
  status?: boolean;
  image?: string;
}
export interface BLOGSPAGE_PROPS {
  [key: string]: unknown;
  component?: (data: { [key: string]: unknown }) => void;
  state: {
    [key: string]: BLOGSPAGE;
  };
  edit?: boolean;
}
// Front Page List Add Interface

export interface CITY {
  id: string;
  name: string;
  descriptions: string;
  small_description: string;
  escort_description: string;
  male_escort_description: string;
  massage_description: string;
  h1Tag: string;
  second_description: string;
  titleTag: string;
  descriptionTag: string;
  keywordTag: string;
  action?: JSX.Element;
}
export interface CITY_PROPS {
  [key: string]: unknown;
  component?: (data: { [key: string]: unknown }) => void;
  state: {
    [key: string]: CITY;
  };
  edit?: boolean;
}

//Banner List Add Interface

export interface BANNER {
  id: string;
  title?: string;
  action?: JSX.Element;
  status?: boolean;
  image?: string;
}
export interface BANNER_PROPS {
  [key: string]: unknown;
  component?: (data: { [key: string]: unknown }) => void;
  state: {
    [key: string]: BANNER;
  };
  edit?: boolean;
}

//List Add Interface
export interface CREDITS {
  image: string;
  id: string;
  total_credits?: string;
  current_credits?: string;
  free_credits?: string;
  price?: string;
  discount_price?: string;
  discount_percent?: string;
  status?: boolean;
  action?: JSX.Element;
}
export interface CREDITS_PROPS {
  [key: string]: unknown;
  component?: (data: { [key: string]: unknown }) => void;
  state: {
    [key: string]: any;
  };
  edit?: boolean;
}

//List Add Interface
export interface PRODUCTS {
  id: string;
  title?: string;
  sub_title?: string;
  long_description?: string;
  short_description?: string;
  image?: string;
  status?: boolean;
  action?: JSX.Element;
}
export interface PRODUCTS_PROPS {
  [key: string]: unknown;
  component?: (data: { [key: string]: unknown }) => void;
  state: {
    [key: string]: PRODUCTS;
  };
  edit?: boolean;
}

//List Add Interface
export interface TOPUPS {
  id: string;
  title?: string;
  price?: string;
  discount_price?: string;
  discount_percent?: string;
  days?: string;
  tops?: string;
  image?: string;
  status?: boolean;
  is_full?: boolean;
  action?: JSX.Element;
}
export interface TOPUPS_PROPS {
  [key: string]: unknown;
  component?: (data: { [key: string]: unknown }) => void;
  state: {
    [key: string]: TOPUPS;
  };
  edit?: boolean;
}

export interface SETTINGS {
  email: string;
  title: string;
  sub_title: string;
  phone: string;
  facebook_url: string;
  twitter_url: string;
  skype_url: string;
  linkedin_url: string;
  instagram_url: string;
  address: string;
  latitude: string;
  longitude: string;
  [key: string]: any;
}

export interface PROFILE {
  email: string;
  name: string;
  phone: string;
  [key: string]: any;
}

export interface ADS_DATA {
  id: string;
  category: string;
  city: string;
  postal_code?: string;
  area?: string;
  address?: string;
  title: string;
  description: string;
  contact_no: string;
  age: string;
  email_address: string;
  is_call: boolean;
  is_whatsapp: boolean;
  price: string;

  startDateTIme: string;
  endDateTIme: string;
  days: string;
  [key: string]: string | number | any;
}

export interface ADS_PROPS {
  [key: string]: unknown;
  component?: (data: { [key: string]: unknown }) => void;
  state: {
    [key: string]: ADS_DATA;
  };
  edit?: boolean;
}

export interface CONTACT_US_DATA {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface CONTACT_US_PROPS {
  [key: string]: unknown;
  component?: (data: { [key: string]: unknown }) => void;
  state: {
    [key: string]: ADS_DATA;
  };
  edit?: boolean;
}
