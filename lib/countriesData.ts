// Supported Countries & Cities Dataset - Exactly 195 Sovereign Countries Recognized Worldwide
export interface CountryInfo {
  code: string
  name: string
  flag: string
  currency: string
  defaultLanguage: string
  availableLanguages: string[]
  cities?: string[]
  region?: string
}

export const COUNTRIES_DATA: CountryInfo[] = [
  {
    "code": "AF",
    "name": "Afghanistan",
    "flag": "🇦🇫",
    "currency": "AFN (؋)",
    "defaultLanguage": "ur",
    "availableLanguages": [
      "ur",
      "en"
    ],
    "cities": [
      "Kabul",
      "Herat",
      "Kandahar",
      "Mazar-i-Sharif"
    ],
    "region": "Asia"
  },
  {
    "code": "AL",
    "name": "Albania",
    "flag": "🇦🇱",
    "currency": "ALL (L)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Tirana",
      "Durres",
      "Vlore"
    ],
    "region": "Europe"
  },
  {
    "code": "DZ",
    "name": "Algeria",
    "flag": "🇩🇿",
    "currency": "DZD (د.ج)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "fr",
      "en"
    ],
    "cities": [
      "Algiers",
      "Oran",
      "Constantine"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "AD",
    "name": "Andorra",
    "flag": "🇦🇩",
    "currency": "EUR (€)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "fr",
      "en"
    ],
    "cities": [
      "Andorra la Vella"
    ],
    "region": "Europe"
  },
  {
    "code": "AO",
    "name": "Angola",
    "flag": "🇦🇴",
    "currency": "AOA (Kz)",
    "defaultLanguage": "pt",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Luanda",
      "Huambo",
      "Lobito"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "AG",
    "name": "Antigua and Barbuda",
    "flag": "🇦🇬",
    "currency": "XCD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "St. John's"
    ],
    "region": "Americas"
  },
  {
    "code": "AR",
    "name": "Argentina",
    "flag": "🇦🇷",
    "currency": "ARS ($)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "en"
    ],
    "cities": [
      "Buenos Aires",
      "Cordoba",
      "Rosario",
      "Mendoza"
    ],
    "region": "Americas"
  },
  {
    "code": "AM",
    "name": "Armenia",
    "flag": "🇦🇲",
    "currency": "AMD (֏)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Yerevan",
      "Gyumri",
      "Vanadzor"
    ],
    "region": "Asia"
  },
  {
    "code": "AU",
    "name": "Australia",
    "flag": "🇦🇺",
    "currency": "AUD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Sydney",
      "Melbourne",
      "Brisbane",
      "Perth",
      "Adelaide",
      "Canberra",
      "Gold Coast"
    ],
    "region": "Oceania"
  },
  {
    "code": "AT",
    "name": "Austria",
    "flag": "🇦🇹",
    "currency": "EUR (€)",
    "defaultLanguage": "de",
    "availableLanguages": [
      "de",
      "en"
    ],
    "cities": [
      "Vienna",
      "Salzburg",
      "Innsbruck",
      "Graz",
      "Linz"
    ],
    "region": "Europe"
  },
  {
    "code": "AZ",
    "name": "Azerbaijan",
    "flag": "🇦🇿",
    "currency": "AZN (₼)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Baku",
      "Ganja",
      "Sumqayit"
    ],
    "region": "Asia"
  },
  {
    "code": "BS",
    "name": "Bahamas",
    "flag": "🇧🇸",
    "currency": "BSD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Nassau",
      "Freeport"
    ],
    "region": "Americas"
  },
  {
    "code": "BH",
    "name": "Bahrain",
    "flag": "🇧🇭",
    "currency": "BHD (.د.ب)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "en"
    ],
    "cities": [
      "Manama",
      "Riffa",
      "Muharraq"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "BD",
    "name": "Bangladesh",
    "flag": "🇧🇩",
    "currency": "BDT (৳)",
    "defaultLanguage": "bn",
    "availableLanguages": [
      "en",
      "hi"
    ],
    "cities": [
      "Dhaka",
      "Chittagong",
      "Sylhet",
      "Khulna",
      "Rajshahi"
    ],
    "region": "Asia"
  },
  {
    "code": "BB",
    "name": "Barbados",
    "flag": "🇧🇧",
    "currency": "BBD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Bridgetown"
    ],
    "region": "Americas"
  },
  {
    "code": "BY",
    "name": "Belarus",
    "flag": "🇧🇾",
    "currency": "BYN (Br)",
    "defaultLanguage": "ru",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Minsk",
      "Brest",
      "Grodno",
      "Gomel"
    ],
    "region": "Europe"
  },
  {
    "code": "BE",
    "name": "Belgium",
    "flag": "🇧🇪",
    "currency": "EUR (€)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "de",
      "en"
    ],
    "cities": [
      "Brussels",
      "Antwerp",
      "Ghent",
      "Bruges",
      "Liege"
    ],
    "region": "Europe"
  },
  {
    "code": "BZ",
    "name": "Belize",
    "flag": "🇧🇿",
    "currency": "BZD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "es"
    ],
    "cities": [
      "Belize City",
      "Belmopan"
    ],
    "region": "Americas"
  },
  {
    "code": "BJ",
    "name": "Benin",
    "flag": "🇧🇯",
    "currency": "XOF (CFA)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "en"
    ],
    "cities": [
      "Cotonou",
      "Porto-Novo"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "BT",
    "name": "Bhutan",
    "flag": "🇧🇹",
    "currency": "BTN (Nu.)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "ne",
      "hi"
    ],
    "cities": [
      "Thimphu",
      "Phuntsholing",
      "Paro"
    ],
    "region": "Asia"
  },
  {
    "code": "BO",
    "name": "Bolivia",
    "flag": "🇧🇴",
    "currency": "BOB (Bs.)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "en"
    ],
    "cities": [
      "La Paz",
      "Santa Cruz",
      "Cochabamba",
      "Sucre"
    ],
    "region": "Americas"
  },
  {
    "code": "BA",
    "name": "Bosnia and Herzegovina",
    "flag": "🇧🇦",
    "currency": "BAM (KM)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Sarajevo",
      "Banja Luka",
      "Mostar"
    ],
    "region": "Europe"
  },
  {
    "code": "BW",
    "name": "Botswana",
    "flag": "🇧🇼",
    "currency": "BWP (P)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Gaborone",
      "Francistown"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "BR",
    "name": "Brazil",
    "flag": "🇧🇷",
    "currency": "BRL (R$)",
    "defaultLanguage": "pt",
    "availableLanguages": [
      "en",
      "es"
    ],
    "cities": [
      "Sao Paulo",
      "Rio de Janeiro",
      "Brasilia",
      "Salvador",
      "Fortaleza"
    ],
    "region": "Americas"
  },
  {
    "code": "BN",
    "name": "Brunei",
    "flag": "🇧🇳",
    "currency": "BND ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Bandar Seri Begawan"
    ],
    "region": "Asia"
  },
  {
    "code": "BG",
    "name": "Bulgaria",
    "flag": "🇧🇬",
    "currency": "BGN (лв)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Sofia",
      "Plovdiv",
      "Varna",
      "Burgas"
    ],
    "region": "Europe"
  },
  {
    "code": "BF",
    "name": "Burkina Faso",
    "flag": "🇧🇫",
    "currency": "XOF (CFA)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "en"
    ],
    "cities": [
      "Ouagadougou",
      "Bobo-Dioulasso"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "BI",
    "name": "Burundi",
    "flag": "🇧🇮",
    "currency": "BIF (FBu)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "en"
    ],
    "cities": [
      "Gitega",
      "Bujumbura"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "CV",
    "name": "Cabo Verde",
    "flag": "🇨🇻",
    "currency": "CVE ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Praia",
      "Mindelo"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "KH",
    "name": "Cambodia",
    "flag": "🇰🇭",
    "currency": "KHR (៛)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Phnom Penh",
      "Siem Reap",
      "Battambang"
    ],
    "region": "Asia"
  },
  {
    "code": "CM",
    "name": "Cameroon",
    "flag": "🇨🇲",
    "currency": "XAF (FCFA)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "en"
    ],
    "cities": [
      "Yaounde",
      "Douala",
      "Garoua"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "CA",
    "name": "Canada",
    "flag": "🇨🇦",
    "currency": "CAD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "fr"
    ],
    "cities": [
      "Toronto",
      "Vancouver",
      "Montreal",
      "Ottawa",
      "Calgary",
      "Edmonton",
      "Quebec City",
      "Winnipeg",
      "Halifax"
    ],
    "region": "Americas"
  },
  {
    "code": "CF",
    "name": "Central African Republic",
    "flag": "🇨🇫",
    "currency": "XAF (FCFA)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "en"
    ],
    "cities": [
      "Bangui"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "TD",
    "name": "Chad",
    "flag": "🇹🇩",
    "currency": "XAF (FCFA)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "ar",
      "en"
    ],
    "cities": [
      "N'Djamena",
      "Moundou"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "CL",
    "name": "Chile",
    "flag": "🇨🇱",
    "currency": "CLP ($)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "en"
    ],
    "cities": [
      "Santiago",
      "Valparaiso",
      "Concepcion"
    ],
    "region": "Americas"
  },
  {
    "code": "CN",
    "name": "China",
    "flag": "🇨🇳",
    "currency": "CNY (¥)",
    "defaultLanguage": "zh",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Beijing",
      "Shanghai",
      "Shenzhen",
      "Guangzhou",
      "Chengdu",
      "Hangzhou",
      "Wuhan"
    ],
    "region": "Asia"
  },
  {
    "code": "CO",
    "name": "Colombia",
    "flag": "🇨🇴",
    "currency": "COP ($)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "en"
    ],
    "cities": [
      "Bogota",
      "Medellin",
      "Cali",
      "Barranquilla",
      "Cartagena"
    ],
    "region": "Americas"
  },
  {
    "code": "KM",
    "name": "Comoros",
    "flag": "🇰🇲",
    "currency": "KMF (CF)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "fr",
      "en"
    ],
    "cities": [
      "Moroni"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "CG",
    "name": "Congo (Republic of)",
    "flag": "🇨🇬",
    "currency": "XAF (FCFA)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "en"
    ],
    "cities": [
      "Brazzaville",
      "Pointe-Noire"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "CD",
    "name": "Congo (Democratic Republic of)",
    "flag": "🇨🇩",
    "currency": "CDF (FC)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "en"
    ],
    "cities": [
      "Kinshasa",
      "Lubumbashi",
      "Goma"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "CR",
    "name": "Costa Rica",
    "flag": "🇨🇷",
    "currency": "CRC (₡)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "en"
    ],
    "cities": [
      "San Jose",
      "Alajuela",
      "Heredia"
    ],
    "region": "Americas"
  },
  {
    "code": "CI",
    "name": "Cote d'Ivoire",
    "flag": "🇨🇮",
    "currency": "XOF (CFA)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "en"
    ],
    "cities": [
      "Abidjan",
      "Yamoussoukro"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "HR",
    "name": "Croatia",
    "flag": "🇭🇷",
    "currency": "EUR (€)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "de"
    ],
    "cities": [
      "Zagreb",
      "Split",
      "Dubrovnik",
      "Rijeka"
    ],
    "region": "Europe"
  },
  {
    "code": "CU",
    "name": "Cuba",
    "flag": "🇨🇺",
    "currency": "CUP ($)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "en"
    ],
    "cities": [
      "Havana",
      "Santiago de Cuba"
    ],
    "region": "Americas"
  },
  {
    "code": "CY",
    "name": "Cyprus",
    "flag": "🇨🇾",
    "currency": "EUR (€)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Nicosia",
      "Limassol",
      "Larnaca",
      "Paphos"
    ],
    "region": "Europe"
  },
  {
    "code": "CZ",
    "name": "Czech Republic",
    "flag": "🇨🇿",
    "currency": "CZK (Kč)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "de"
    ],
    "cities": [
      "Prague",
      "Brno",
      "Ostrava",
      "Plzen"
    ],
    "region": "Europe"
  },
  {
    "code": "DK",
    "name": "Denmark",
    "flag": "🇩🇰",
    "currency": "DKK (kr)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "de"
    ],
    "cities": [
      "Copenhagen",
      "Aarhus",
      "Odense",
      "Aalborg"
    ],
    "region": "Europe"
  },
  {
    "code": "DJ",
    "name": "Djibouti",
    "flag": "🇩🇯",
    "currency": "DJF (Fdj)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "ar",
      "en"
    ],
    "cities": [
      "Djibouti City"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "DM",
    "name": "Dominica",
    "flag": "🇩🇲",
    "currency": "XCD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Roseau"
    ],
    "region": "Americas"
  },
  {
    "code": "DO",
    "name": "Dominican Republic",
    "flag": "🇩🇴",
    "currency": "DOP (RD$)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "en"
    ],
    "cities": [
      "Santo Domingo",
      "Santiago"
    ],
    "region": "Americas"
  },
  {
    "code": "EC",
    "name": "Ecuador",
    "flag": "🇪🇨",
    "currency": "USD ($)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "en"
    ],
    "cities": [
      "Quito",
      "Guayaquil",
      "Cuenca"
    ],
    "region": "Americas"
  },
  {
    "code": "EG",
    "name": "Egypt",
    "flag": "🇪🇬",
    "currency": "EGP (E£)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "en"
    ],
    "cities": [
      "Cairo",
      "Alexandria",
      "Giza",
      "Sharm El Sheikh"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "SV",
    "name": "El Salvador",
    "flag": "🇸🇻",
    "currency": "USD ($)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "en"
    ],
    "cities": [
      "San Salvador",
      "Santa Ana"
    ],
    "region": "Americas"
  },
  {
    "code": "GQ",
    "name": "Equatorial Guinea",
    "flag": "🇬🇶",
    "currency": "XAF (FCFA)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "fr",
      "en"
    ],
    "cities": [
      "Malabo",
      "Bata"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "ER",
    "name": "Eritrea",
    "flag": "🇪🇷",
    "currency": "ERN (Nfk)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "en"
    ],
    "cities": [
      "Asmara",
      "Keren"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "EE",
    "name": "Estonia",
    "flag": "🇪🇪",
    "currency": "EUR (€)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Tallinn",
      "Tartu",
      "Narva"
    ],
    "region": "Europe"
  },
  {
    "code": "SZ",
    "name": "Eswatini",
    "flag": "🇸🇿",
    "currency": "SZL (E)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Mbabane",
      "Manzini"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "ET",
    "name": "Ethiopia",
    "flag": "🇪🇹",
    "currency": "ETB (Br)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "ar"
    ],
    "cities": [
      "Addis Ababa",
      "Dire Dawa",
      "Hawassa"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "FJ",
    "name": "Fiji",
    "flag": "🇫🇯",
    "currency": "FJD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "hi"
    ],
    "cities": [
      "Suva",
      "Nadi",
      "Lautoka"
    ],
    "region": "Oceania"
  },
  {
    "code": "FI",
    "name": "Finland",
    "flag": "🇫🇮",
    "currency": "EUR (€)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Helsinki",
      "Espoo",
      "Tampere",
      "Vantaa",
      "Oulu"
    ],
    "region": "Europe"
  },
  {
    "code": "FR",
    "name": "France",
    "flag": "🇫🇷",
    "currency": "EUR (€)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "en"
    ],
    "cities": [
      "Paris",
      "Marseille",
      "Lyon",
      "Toulouse",
      "Nice",
      "Nantes",
      "Strasbourg",
      "Bordeaux",
      "Lille"
    ],
    "region": "Europe"
  },
  {
    "code": "GA",
    "name": "Gabon",
    "flag": "🇬🇦",
    "currency": "XAF (FCFA)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "en"
    ],
    "cities": [
      "Libreville",
      "Port-Gentil"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "GM",
    "name": "Gambia",
    "flag": "🇬🇲",
    "currency": "GMD (D)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Banjul",
      "Serekunda"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "GE",
    "name": "Georgia",
    "flag": "🇬🇪",
    "currency": "GEL (₾)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Tbilisi",
      "Batumi",
      "Kutaisi"
    ],
    "region": "Asia"
  },
  {
    "code": "DE",
    "name": "Germany",
    "flag": "🇩🇪",
    "currency": "EUR (€)",
    "defaultLanguage": "de",
    "availableLanguages": [
      "de",
      "en"
    ],
    "cities": [
      "Berlin",
      "Munich",
      "Frankfurt",
      "Hamburg",
      "Cologne",
      "Stuttgart",
      "Dusseldorf",
      "Dortmund",
      "Leipzig"
    ],
    "region": "Europe"
  },
  {
    "code": "GH",
    "name": "Ghana",
    "flag": "🇬🇭",
    "currency": "GHS (₵)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Accra",
      "Kumasi",
      "Tamale",
      "Takoradi"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "GR",
    "name": "Greece",
    "flag": "🇬🇷",
    "currency": "EUR (€)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Athens",
      "Thessaloniki",
      "Patras",
      "Heraklion",
      "Santorini"
    ],
    "region": "Europe"
  },
  {
    "code": "GD",
    "name": "Grenada",
    "flag": "🇬🇩",
    "currency": "XCD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "St. George's"
    ],
    "region": "Americas"
  },
  {
    "code": "GT",
    "name": "Guatemala",
    "flag": "🇬🇹",
    "currency": "GTQ (Q)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "en"
    ],
    "cities": [
      "Guatemala City",
      "Antigua",
      "Quetzaltenango"
    ],
    "region": "Americas"
  },
  {
    "code": "GN",
    "name": "Guinea",
    "flag": "🇬🇳",
    "currency": "GNF (FG)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "en"
    ],
    "cities": [
      "Conakry"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "GW",
    "name": "Guinea-Bissau",
    "flag": "🇬🇼",
    "currency": "XOF (CFA)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Bissau"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "GY",
    "name": "Guyana",
    "flag": "🇬🇾",
    "currency": "GYD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "hi"
    ],
    "cities": [
      "Georgetown",
      "Linden"
    ],
    "region": "Americas"
  },
  {
    "code": "HT",
    "name": "Haiti",
    "flag": "🇭🇹",
    "currency": "HTG (G)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "en"
    ],
    "cities": [
      "Port-au-Prince",
      "Cap-Haitien"
    ],
    "region": "Americas"
  },
  {
    "code": "HN",
    "name": "Honduras",
    "flag": "🇭🇳",
    "currency": "HNL (L)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "en"
    ],
    "cities": [
      "Tegucigalpa",
      "San Pedro Sula"
    ],
    "region": "Americas"
  },
  {
    "code": "HU",
    "name": "Hungary",
    "flag": "🇭🇺",
    "currency": "HUF (Ft)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "de"
    ],
    "cities": [
      "Budapest",
      "Debrecen",
      "Szeged"
    ],
    "region": "Europe"
  },
  {
    "code": "IS",
    "name": "Iceland",
    "flag": "🇮🇸",
    "currency": "ISK (kr)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Reykjavik",
      "Kopavogur",
      "Akureyri"
    ],
    "region": "Europe"
  },
  {
    "code": "IN",
    "name": "India",
    "flag": "🇮🇳",
    "currency": "INR (₹)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "hi",
      "ur"
    ],
    "cities": [
      "New Delhi",
      "Delhi",
      "Mumbai",
      "Bangalore",
      "Bengaluru",
      "Hyderabad",
      "Chennai",
      "Kolkata",
      "Pune",
      "Ahmedabad",
      "Jaipur",
      "Noida",
      "Gurugram",
      "Chandigarh",
      "Lucknow",
      "Kochi",
      "Patna",
      "Bihar",
      "Muzaffarpur",
      "Gaya",
      "Bhagalpur",
      "Varanasi",
      "Kanpur",
      "Prayagraj",
      "Bhopal",
      "Indore",
      "Ranchi"
    ],
    "region": "Asia"
  },
  {
    "code": "ID",
    "name": "Indonesia",
    "flag": "🇮🇩",
    "currency": "IDR (Rp)",
    "defaultLanguage": "id",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Jakarta",
      "Surabaya",
      "Bandung",
      "Bali",
      "Denpasar",
      "Medan"
    ],
    "region": "Asia"
  },
  {
    "code": "IR",
    "name": "Iran",
    "flag": "🇮🇷",
    "currency": "IRR (﷼)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "ar"
    ],
    "cities": [
      "Tehran",
      "Mashhad",
      "Isfahan",
      "Shiraz",
      "Tabriz"
    ],
    "region": "Asia"
  },
  {
    "code": "IQ",
    "name": "Iraq",
    "flag": "🇮🇶",
    "currency": "IQD (ع.د)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "en"
    ],
    "cities": [
      "Baghdad",
      "Basra",
      "Erbil",
      "Mosul"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "IE",
    "name": "Ireland",
    "flag": "🇮🇪",
    "currency": "EUR (€)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Dublin",
      "Cork",
      "Galway",
      "Limerick"
    ],
    "region": "Europe"
  },
  {
    "code": "IL",
    "name": "Israel",
    "flag": "🇮🇱",
    "currency": "ILS (₪)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "ar"
    ],
    "cities": [
      "Jerusalem",
      "Tel Aviv",
      "Haifa"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "IT",
    "name": "Italy",
    "flag": "🇮🇹",
    "currency": "EUR (€)",
    "defaultLanguage": "it",
    "availableLanguages": [
      "en",
      "fr",
      "es"
    ],
    "cities": [
      "Rome",
      "Milan",
      "Naples",
      "Turin",
      "Florence",
      "Venice",
      "Bologna"
    ],
    "region": "Europe"
  },
  {
    "code": "JM",
    "name": "Jamaica",
    "flag": "🇯🇲",
    "currency": "JMD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Kingston",
      "Montego Bay"
    ],
    "region": "Americas"
  },
  {
    "code": "JP",
    "name": "Japan",
    "flag": "🇯🇵",
    "currency": "JPY (¥)",
    "defaultLanguage": "ja",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Tokyo",
      "Osaka",
      "Kyoto",
      "Yokohama",
      "Nagoya",
      "Sapporo",
      "Fukuoka"
    ],
    "region": "Asia"
  },
  {
    "code": "JO",
    "name": "Jordan",
    "flag": "🇯🇴",
    "currency": "JOD (د.ا)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "en"
    ],
    "cities": [
      "Amman",
      "Zarqa",
      "Irbid",
      "Aqaba"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "KZ",
    "name": "Kazakhstan",
    "flag": "🇰🇿",
    "currency": "KZT (₸)",
    "defaultLanguage": "ru",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Astana",
      "Almaty",
      "Shymkent"
    ],
    "region": "Asia"
  },
  {
    "code": "KE",
    "name": "Kenya",
    "flag": "🇰🇪",
    "currency": "KES (KSh)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Nairobi",
      "Mombasa",
      "Kisumu",
      "Nakuru"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "KI",
    "name": "Kiribati",
    "flag": "🇰🇮",
    "currency": "AUD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Tarawa"
    ],
    "region": "Oceania"
  },
  {
    "code": "KP",
    "name": "North Korea",
    "flag": "🇰🇵",
    "currency": "KPW (₩)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Pyongyang"
    ],
    "region": "Asia"
  },
  {
    "code": "KR",
    "name": "South Korea",
    "flag": "🇰🇷",
    "currency": "KRW (₩)",
    "defaultLanguage": "ko",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Seoul",
      "Busan",
      "Incheon",
      "Daegu",
      "Daejeon"
    ],
    "region": "Asia"
  },
  {
    "code": "KW",
    "name": "Kuwait",
    "flag": "🇰🇼",
    "currency": "KWD (د.ك)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "en"
    ],
    "cities": [
      "Kuwait City",
      "Hawalli",
      "Salmiya"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "KG",
    "name": "Kyrgyzstan",
    "flag": "🇰🇬",
    "currency": "KGS (сом)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Bishkek",
      "Osh"
    ],
    "region": "Asia"
  },
  {
    "code": "LA",
    "name": "Laos",
    "flag": "🇱🇦",
    "currency": "LAK (₭)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Vientiane",
      "Luang Prabang"
    ],
    "region": "Asia"
  },
  {
    "code": "LV",
    "name": "Latvia",
    "flag": "🇱🇻",
    "currency": "EUR (€)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "de"
    ],
    "cities": [
      "Riga",
      "Daugavpils",
      "Liepaja"
    ],
    "region": "Europe"
  },
  {
    "code": "LB",
    "name": "Lebanon",
    "flag": "🇱🇧",
    "currency": "LBP (ل.ل)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "fr",
      "en"
    ],
    "cities": [
      "Beirut",
      "Tripoli",
      "Sidon"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "LS",
    "name": "Lesotho",
    "flag": "🇱🇸",
    "currency": "LSL (L)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Maseru"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "LR",
    "name": "Liberia",
    "flag": "🇱🇷",
    "currency": "LRD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Monrovia"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "LY",
    "name": "Libya",
    "flag": "🇱🇾",
    "currency": "LYD (ل.د)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "en"
    ],
    "cities": [
      "Tripoli",
      "Benghazi",
      "Misrata"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "LI",
    "name": "Liechtenstein",
    "flag": "🇱🇮",
    "currency": "CHF (CHF)",
    "defaultLanguage": "de",
    "availableLanguages": [
      "de",
      "en"
    ],
    "cities": [
      "Vaduz",
      "Schaan"
    ],
    "region": "Europe"
  },
  {
    "code": "LT",
    "name": "Lithuania",
    "flag": "🇱🇹",
    "currency": "EUR (€)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "de"
    ],
    "cities": [
      "Vilnius",
      "Kaunas",
      "Klaipeda"
    ],
    "region": "Europe"
  },
  {
    "code": "LU",
    "name": "Luxembourg",
    "flag": "🇱🇺",
    "currency": "EUR (€)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "de",
      "en"
    ],
    "cities": [
      "Luxembourg City"
    ],
    "region": "Europe"
  },
  {
    "code": "MG",
    "name": "Madagascar",
    "flag": "🇲🇬",
    "currency": "MGA (Ar)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "en"
    ],
    "cities": [
      "Antananarivo",
      "Toamasina"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "MW",
    "name": "Malawi",
    "flag": "🇲🇼",
    "currency": "MWK (MK)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Lilongwe",
      "Blantyre"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "MY",
    "name": "Malaysia",
    "flag": "🇲🇾",
    "currency": "MYR (RM)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "hi"
    ],
    "cities": [
      "Kuala Lumpur",
      "Penang",
      "George Town",
      "Johor Bahru"
    ],
    "region": "Asia"
  },
  {
    "code": "MV",
    "name": "Maldives",
    "flag": "🇲🇻",
    "currency": "MVR (Rf)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "ar",
      "hi"
    ],
    "cities": [
      "Male",
      "Hulhumale"
    ],
    "region": "Asia"
  },
  {
    "code": "ML",
    "name": "Mali",
    "flag": "🇲🇱",
    "currency": "XOF (CFA)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "en"
    ],
    "cities": [
      "Bamako",
      "Sikasso"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "MT",
    "name": "Malta",
    "flag": "🇲🇹",
    "currency": "EUR (€)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Valletta",
      "Birkirkara",
      "Sliema"
    ],
    "region": "Europe"
  },
  {
    "code": "MH",
    "name": "Marshall Islands",
    "flag": "🇲🇭",
    "currency": "USD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Majuro"
    ],
    "region": "Oceania"
  },
  {
    "code": "MR",
    "name": "Mauritania",
    "flag": "🇲🇷",
    "currency": "MRU (UM)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "fr",
      "en"
    ],
    "cities": [
      "Nouakchott"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "MU",
    "name": "Mauritius",
    "flag": "🇲🇺",
    "currency": "MUR (₨)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "fr",
      "hi"
    ],
    "cities": [
      "Port Louis",
      "Grand Baie",
      "Curepipe"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "MX",
    "name": "Mexico",
    "flag": "🇲🇽",
    "currency": "MXN ($)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "en"
    ],
    "cities": [
      "Mexico City",
      "Guadalajara",
      "Monterrey",
      "Cancun",
      "Puebla",
      "Tijuana"
    ],
    "region": "Americas"
  },
  {
    "code": "FM",
    "name": "Micronesia",
    "flag": "🇫🇲",
    "currency": "USD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Palikir",
      "Weno"
    ],
    "region": "Oceania"
  },
  {
    "code": "MD",
    "name": "Moldova",
    "flag": "🇲🇩",
    "currency": "MDL (L)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Chisinau",
      "Balti"
    ],
    "region": "Europe"
  },
  {
    "code": "MC",
    "name": "Monaco",
    "flag": "🇲🇨",
    "currency": "EUR (€)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "en"
    ],
    "cities": [
      "Monaco",
      "Monte Carlo"
    ],
    "region": "Europe"
  },
  {
    "code": "MN",
    "name": "Mongolia",
    "flag": "🇲🇳",
    "currency": "MNT (₮)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Ulaanbaatar",
      "Erdenet"
    ],
    "region": "Asia"
  },
  {
    "code": "ME",
    "name": "Montenegro",
    "flag": "🇲🇪",
    "currency": "EUR (€)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Podgorica",
      "Kotor",
      "Budva"
    ],
    "region": "Europe"
  },
  {
    "code": "MA",
    "name": "Morocco",
    "flag": "🇲🇦",
    "currency": "MAD (د.م.)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "fr",
      "en"
    ],
    "cities": [
      "Casablanca",
      "Rabat",
      "Marrakech",
      "Fes",
      "Tangier"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "MZ",
    "name": "Mozambique",
    "flag": "🇲🇿",
    "currency": "MZN (MT)",
    "defaultLanguage": "pt",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Maputo",
      "Matola",
      "Beira"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "MM",
    "name": "Myanmar",
    "flag": "🇲🇲",
    "currency": "MMK (K)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Yangon",
      "Mandalay",
      "Naypyidaw"
    ],
    "region": "Asia"
  },
  {
    "code": "NA",
    "name": "Namibia",
    "flag": "🇳🇦",
    "currency": "NAD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "de"
    ],
    "cities": [
      "Windhoek",
      "Walvis Bay"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "NR",
    "name": "Nauru",
    "flag": "🇳🇷",
    "currency": "AUD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Yaren"
    ],
    "region": "Oceania"
  },
  {
    "code": "NP",
    "name": "Nepal",
    "flag": "🇳🇵",
    "currency": "NPR (₨)",
    "defaultLanguage": "ne",
    "availableLanguages": [
      "ne",
      "en",
      "hi"
    ],
    "cities": [
      "Kathmandu",
      "Pokhara",
      "Lalitpur",
      "Biratnagar",
      "Bharatpur",
      "Janakpur",
      "Dharān"
    ],
    "region": "Asia"
  },
  {
    "code": "NL",
    "name": "Netherlands",
    "flag": "🇳🇱",
    "currency": "EUR (€)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "de",
      "fr"
    ],
    "cities": [
      "Amsterdam",
      "Rotterdam",
      "The Hague",
      "Utrecht",
      "Eindhoven"
    ],
    "region": "Europe"
  },
  {
    "code": "NZ",
    "name": "New Zealand",
    "flag": "🇳🇿",
    "currency": "NZD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Auckland",
      "Wellington",
      "Christchurch",
      "Hamilton",
      "Tauranga",
      "Dunedin"
    ],
    "region": "Oceania"
  },
  {
    "code": "NI",
    "name": "Nicaragua",
    "flag": "🇳🇮",
    "currency": "NIO (C$)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "en"
    ],
    "cities": [
      "Managua",
      "Leon",
      "Granada"
    ],
    "region": "Americas"
  },
  {
    "code": "NE",
    "name": "Niger",
    "flag": "🇳🇪",
    "currency": "XOF (CFA)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "en"
    ],
    "cities": [
      "Niamey",
      "Zinder"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "NG",
    "name": "Nigeria",
    "flag": "🇳🇬",
    "currency": "NGN (₦)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Lagos",
      "Abuja",
      "Kano",
      "Ibadan",
      "Port Harcourt"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "MK",
    "name": "North Macedonia",
    "flag": "🇲🇰",
    "currency": "MKD (ден)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Skopje",
      "Bitola"
    ],
    "region": "Europe"
  },
  {
    "code": "NO",
    "name": "Norway",
    "flag": "🇳🇴",
    "currency": "NOK (kr)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "de"
    ],
    "cities": [
      "Oslo",
      "Bergen",
      "Trondheim",
      "Stavanger"
    ],
    "region": "Europe"
  },
  {
    "code": "OM",
    "name": "Oman",
    "flag": "🇴🇲",
    "currency": "OMR (ر.ع.)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "en"
    ],
    "cities": [
      "Muscat",
      "Salalah",
      "Sohar"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "PK",
    "name": "Pakistan",
    "flag": "🇵🇰",
    "currency": "PKR (₨)",
    "defaultLanguage": "ur",
    "availableLanguages": [
      "ur",
      "en"
    ],
    "cities": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Peshawar",
      "Multan",
      "Quetta"
    ],
    "region": "Asia"
  },
  {
    "code": "PW",
    "name": "Palau",
    "flag": "🇵🇼",
    "currency": "USD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Ngerulmud",
      "Koror"
    ],
    "region": "Oceania"
  },
  {
    "code": "PS",
    "name": "Palestine",
    "flag": "🇵🇸",
    "currency": "ILS (₪)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "en"
    ],
    "cities": [
      "Ramallah",
      "Gaza",
      "Jerusalem",
      "Hebron",
      "Nablus"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "PA",
    "name": "Panama",
    "flag": "🇵🇦",
    "currency": "USD ($)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "en"
    ],
    "cities": [
      "Panama City",
      "Colon"
    ],
    "region": "Americas"
  },
  {
    "code": "PG",
    "name": "Papua New Guinea",
    "flag": "🇵🇬",
    "currency": "PGK (K)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Port Moresby",
      "Lae"
    ],
    "region": "Oceania"
  },
  {
    "code": "PY",
    "name": "Paraguay",
    "flag": "🇵🇾",
    "currency": "PYG (₲)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "en"
    ],
    "cities": [
      "Asuncion",
      "Ciudad del Este"
    ],
    "region": "Americas"
  },
  {
    "code": "PE",
    "name": "Peru",
    "flag": "🇵🇪",
    "currency": "PEN (S/)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "en"
    ],
    "cities": [
      "Lima",
      "Arequipa",
      "Cusco",
      "Trujillo"
    ],
    "region": "Americas"
  },
  {
    "code": "PH",
    "name": "Philippines",
    "flag": "🇵🇭",
    "currency": "PHP (₱)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "es"
    ],
    "cities": [
      "Manila",
      "Quezon City",
      "Cebu City",
      "Davao City",
      "Makati"
    ],
    "region": "Asia"
  },
  {
    "code": "PL",
    "name": "Poland",
    "flag": "🇵🇱",
    "currency": "PLN (zł)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "de"
    ],
    "cities": [
      "Warsaw",
      "Krakow",
      "Wroclaw",
      "Gdansk",
      "Poznan"
    ],
    "region": "Europe"
  },
  {
    "code": "PT",
    "name": "Portugal",
    "flag": "🇵🇹",
    "currency": "EUR (€)",
    "defaultLanguage": "pt",
    "availableLanguages": [
      "en",
      "es",
      "fr"
    ],
    "cities": [
      "Lisbon",
      "Porto",
      "Coimbra",
      "Braga",
      "Faro"
    ],
    "region": "Europe"
  },
  {
    "code": "QA",
    "name": "Qatar",
    "flag": "🇶🇦",
    "currency": "QAR (ر.ق)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "en"
    ],
    "cities": [
      "Doha",
      "Al Rayyan",
      "Lusail",
      "Al Wakrah"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "RO",
    "name": "Romania",
    "flag": "🇷🇴",
    "currency": "RON (lei)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "fr",
      "de"
    ],
    "cities": [
      "Bucharest",
      "Cluj-Napoca",
      "Timisoara",
      "Iasi"
    ],
    "region": "Europe"
  },
  {
    "code": "RU",
    "name": "Russia",
    "flag": "🇷🇺",
    "currency": "RUB (₽)",
    "defaultLanguage": "ru",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Moscow",
      "Saint Petersburg",
      "Novosibirsk",
      "Yekaterinburg",
      "Kazan"
    ],
    "region": "Europe"
  },
  {
    "code": "RW",
    "name": "Rwanda",
    "flag": "🇷🇼",
    "currency": "RWF (FRw)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "fr"
    ],
    "cities": [
      "Kigali",
      "Butare"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "KN",
    "name": "Saint Kitts and Nevis",
    "flag": "🇰🇳",
    "currency": "XCD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Basseterre"
    ],
    "region": "Americas"
  },
  {
    "code": "LC",
    "name": "Saint Lucia",
    "flag": "🇱🇨",
    "currency": "XCD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Castries"
    ],
    "region": "Americas"
  },
  {
    "code": "VC",
    "name": "Saint Vincent and the Grenadines",
    "flag": "🇻🇨",
    "currency": "XCD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Kingstown"
    ],
    "region": "Americas"
  },
  {
    "code": "WS",
    "name": "Samoa",
    "flag": "🇼🇸",
    "currency": "WST (T)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Apia"
    ],
    "region": "Oceania"
  },
  {
    "code": "SM",
    "name": "San Marino",
    "flag": "🇸🇲",
    "currency": "EUR (€)",
    "defaultLanguage": "it",
    "availableLanguages": [
      "en",
      "es"
    ],
    "cities": [
      "City of San Marino"
    ],
    "region": "Europe"
  },
  {
    "code": "ST",
    "name": "Sao Tome and Principe",
    "flag": "🇸🇹",
    "currency": "STN (Db)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Sao Tome"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "SA",
    "name": "Saudi Arabia",
    "flag": "🇸🇦",
    "currency": "SAR (ر.س)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "en"
    ],
    "cities": [
      "Riyadh",
      "Jeddah",
      "Mecca",
      "Medina",
      "Dammam",
      "Khobar"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "SN",
    "name": "Senegal",
    "flag": "🇸🇳",
    "currency": "XOF (CFA)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "en"
    ],
    "cities": [
      "Dakar",
      "Thies",
      "Saint-Louis"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "RS",
    "name": "Serbia",
    "flag": "🇷🇸",
    "currency": "RSD (дин.)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "de"
    ],
    "cities": [
      "Belgrade",
      "Novi Sad",
      "Nis"
    ],
    "region": "Europe"
  },
  {
    "code": "SC",
    "name": "Seychelles",
    "flag": "🇸🇨",
    "currency": "SCR (₨)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "fr"
    ],
    "cities": [
      "Victoria"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "SL",
    "name": "Sierra Leone",
    "flag": "🇸🇱",
    "currency": "SLL (Le)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Freetown"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "SG",
    "name": "Singapore",
    "flag": "🇸🇬",
    "currency": "SGD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "hi"
    ],
    "cities": [
      "Singapore"
    ],
    "region": "Asia"
  },
  {
    "code": "SK",
    "name": "Slovakia",
    "flag": "🇸🇰",
    "currency": "EUR (€)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "de"
    ],
    "cities": [
      "Bratislava",
      "Kosice"
    ],
    "region": "Europe"
  },
  {
    "code": "SI",
    "name": "Slovenia",
    "flag": "🇸🇮",
    "currency": "EUR (€)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "de"
    ],
    "cities": [
      "Ljubljana",
      "Maribor"
    ],
    "region": "Europe"
  },
  {
    "code": "SB",
    "name": "Solomon Islands",
    "flag": "🇸🇧",
    "currency": "SBD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Honiara"
    ],
    "region": "Oceania"
  },
  {
    "code": "SO",
    "name": "Somalia",
    "flag": "🇸🇴",
    "currency": "SOS (Sh)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "en"
    ],
    "cities": [
      "Mogadishu",
      "Hargeisa"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "ZA",
    "name": "South Africa",
    "flag": "🇿🇦",
    "currency": "ZAR (R)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Johannesburg",
      "Cape Town",
      "Durban",
      "Pretoria",
      "Gqeberha"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "SS",
    "name": "South Sudan",
    "flag": "🇸🇸",
    "currency": "SSP (£)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "ar"
    ],
    "cities": [
      "Juba"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "ES",
    "name": "Spain",
    "flag": "🇪🇸",
    "currency": "EUR (€)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "en"
    ],
    "cities": [
      "Madrid",
      "Barcelona",
      "Valencia",
      "Seville",
      "Zaragoza",
      "Malaga",
      "Bilbao"
    ],
    "region": "Europe"
  },
  {
    "code": "LK",
    "name": "Sri Lanka",
    "flag": "🇱🇰",
    "currency": "LKR (Rs)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "hi"
    ],
    "cities": [
      "Colombo",
      "Kandy",
      "Galle",
      "Jaffna"
    ],
    "region": "Asia"
  },
  {
    "code": "SD",
    "name": "Sudan",
    "flag": "🇸🇩",
    "currency": "SDG (ج.س.)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "en"
    ],
    "cities": [
      "Khartoum",
      "Omdurman"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "SR",
    "name": "Suriname",
    "flag": "🇸🇷",
    "currency": "SRD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "hi"
    ],
    "cities": [
      "Paramaribo"
    ],
    "region": "Americas"
  },
  {
    "code": "SE",
    "name": "Sweden",
    "flag": "🇸🇪",
    "currency": "SEK (kr)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "de"
    ],
    "cities": [
      "Stockholm",
      "Gothenburg",
      "Malmo",
      "Uppsala"
    ],
    "region": "Europe"
  },
  {
    "code": "CH",
    "name": "Switzerland",
    "flag": "🇨🇭",
    "currency": "CHF (CHF)",
    "defaultLanguage": "de",
    "availableLanguages": [
      "de",
      "fr",
      "en"
    ],
    "cities": [
      "Zurich",
      "Geneva",
      "Basel",
      "Bern",
      "Lausanne",
      "Lucerne"
    ],
    "region": "Europe"
  },
  {
    "code": "SY",
    "name": "Syria",
    "flag": "🇸🇾",
    "currency": "SYP (£S)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "en"
    ],
    "cities": [
      "Damascus",
      "Aleppo",
      "Homs",
      "Latakia"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "TJ",
    "name": "Tajikistan",
    "flag": "🇹🇯",
    "currency": "TJS (ЅМ)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Dushanbe",
      "Khujand"
    ],
    "region": "Asia"
  },
  {
    "code": "TZ",
    "name": "Tanzania",
    "flag": "🇹🇿",
    "currency": "TZS (Sh)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Dar es Salaam",
      "Dodoma",
      "Arusha",
      "Zanzibar City"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "TH",
    "name": "Thailand",
    "flag": "🇹🇭",
    "currency": "THB (฿)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Bangkok",
      "Chiang Mai",
      "Phuket",
      "Pattaya"
    ],
    "region": "Asia"
  },
  {
    "code": "TL",
    "name": "Timor-Leste",
    "flag": "🇹🇱",
    "currency": "USD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Dili"
    ],
    "region": "Asia"
  },
  {
    "code": "TG",
    "name": "Togo",
    "flag": "🇹🇬",
    "currency": "XOF (CFA)",
    "defaultLanguage": "fr",
    "availableLanguages": [
      "fr",
      "en"
    ],
    "cities": [
      "Lome"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "TO",
    "name": "Tonga",
    "flag": "🇹🇴",
    "currency": "TOP (T$)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Nuku'alofa"
    ],
    "region": "Oceania"
  },
  {
    "code": "TT",
    "name": "Trinidad and Tobago",
    "flag": "🇹🇹",
    "currency": "TTD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "hi"
    ],
    "cities": [
      "Port of Spain",
      "San Fernando"
    ],
    "region": "Americas"
  },
  {
    "code": "TN",
    "name": "Tunisia",
    "flag": "🇹🇳",
    "currency": "TND (د.ت)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "fr",
      "en"
    ],
    "cities": [
      "Tunis",
      "Sfax",
      "Sousse"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "TR",
    "name": "Turkey",
    "flag": "🇹🇷",
    "currency": "TRY (₺)",
    "defaultLanguage": "tr",
    "availableLanguages": [
      "en",
      "de"
    ],
    "cities": [
      "Istanbul",
      "Ankara",
      "Izmir",
      "Antalya",
      "Bursa"
    ],
    "region": "Europe"
  },
  {
    "code": "TM",
    "name": "Turkmenistan",
    "flag": "🇹🇲",
    "currency": "TMT (m)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Ashgabat"
    ],
    "region": "Asia"
  },
  {
    "code": "TV",
    "name": "Tuvalu",
    "flag": "🇹🇻",
    "currency": "AUD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Funafuti"
    ],
    "region": "Oceania"
  },
  {
    "code": "UG",
    "name": "Uganda",
    "flag": "🇺🇬",
    "currency": "UGX (USh)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Kampala",
      "Entebbe",
      "Jinja"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "UA",
    "name": "Ukraine",
    "flag": "🇺🇦",
    "currency": "UAH (₴)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "de"
    ],
    "cities": [
      "Kyiv",
      "Kharkiv",
      "Odesa",
      "Dnipro",
      "Lviv"
    ],
    "region": "Europe"
  },
  {
    "code": "AE",
    "name": "United Arab Emirates",
    "flag": "🇦🇪",
    "currency": "AED (د.إ)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "en",
      "ur",
      "hi"
    ],
    "cities": [
      "Dubai",
      "Abu Dhabi",
      "Sharjah",
      "Ajman",
      "Ras Al Khaimah",
      "Al Ain"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "GB",
    "name": "United Kingdom",
    "flag": "🇬🇧",
    "currency": "GBP (£)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "London",
      "Manchester",
      "Birmingham",
      "Edinburgh",
      "Glasgow",
      "Leeds",
      "Bristol",
      "Liverpool",
      "Oxford",
      "Cambridge",
      "Belfast",
      "Cardiff"
    ],
    "region": "Europe"
  },
  {
    "code": "US",
    "name": "United States",
    "flag": "🇺🇸",
    "currency": "USD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "es"
    ],
    "cities": [
      "New York",
      "Los Angeles",
      "Chicago",
      "Houston",
      "Phoenix",
      "Philadelphia",
      "San Antonio",
      "San Diego",
      "Dallas",
      "San Jose",
      "Austin",
      "San Francisco",
      "Seattle",
      "Boston",
      "Denver",
      "Washington DC",
      "Miami",
      "Atlanta"
    ],
    "region": "Americas"
  },
  {
    "code": "UY",
    "name": "Uruguay",
    "flag": "🇺🇾",
    "currency": "UYU ($U)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "en"
    ],
    "cities": [
      "Montevideo",
      "Punta del Este"
    ],
    "region": "Americas"
  },
  {
    "code": "UZ",
    "name": "Uzbekistan",
    "flag": "🇺🇿",
    "currency": "UZS (soʻm)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Tashkent",
      "Samarkand",
      "Bukhara"
    ],
    "region": "Asia"
  },
  {
    "code": "VU",
    "name": "Vanuatu",
    "flag": "🇻🇺",
    "currency": "VUV (VT)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en",
      "fr"
    ],
    "cities": [
      "Port Vila"
    ],
    "region": "Oceania"
  },
  {
    "code": "VA",
    "name": "Vatican City",
    "flag": "🇻🇦",
    "currency": "EUR (€)",
    "defaultLanguage": "it",
    "availableLanguages": [
      "en",
      "es",
      "fr",
      "de"
    ],
    "cities": [
      "Vatican City"
    ],
    "region": "Europe"
  },
  {
    "code": "VE",
    "name": "Venezuela",
    "flag": "🇻🇪",
    "currency": "VES (Bs.)",
    "defaultLanguage": "es",
    "availableLanguages": [
      "es",
      "en"
    ],
    "cities": [
      "Caracas",
      "Maracaibo",
      "Valencia"
    ],
    "region": "Americas"
  },
  {
    "code": "VN",
    "name": "Vietnam",
    "flag": "🇻🇳",
    "currency": "VND (₫)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Ho Chi Minh City",
      "Hanoi",
      "Da Nang"
    ],
    "region": "Asia"
  },
  {
    "code": "YE",
    "name": "Yemen",
    "flag": "🇾🇪",
    "currency": "YER (﷼)",
    "defaultLanguage": "ar",
    "availableLanguages": [
      "ar",
      "en"
    ],
    "cities": [
      "Sanaa",
      "Aden"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "ZM",
    "name": "Zambia",
    "flag": "🇿🇲",
    "currency": "ZMW (ZK)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Lusaka",
      "Kitwe",
      "Ndola"
    ],
    "region": "Middle East & Africa"
  },
  {
    "code": "ZW",
    "name": "Zimbabwe",
    "flag": "🇿🇼",
    "currency": "USD ($)",
    "defaultLanguage": "en",
    "availableLanguages": [
      "en"
    ],
    "cities": [
      "Harare",
      "Bulawayo"
    ],
    "region": "Middle East & Africa"
  }
];

export const TOTAL_COUNTRIES_COUNT = COUNTRIES_DATA.length;

export interface CountrySearchResult {
  country: CountryInfo
  matchedCity?: string
}

/**
 * Intelligent search function:
 * Searches across country names, ISO codes, and associated cities.
 * If a city name like "London" or "New York" is typed, maps intelligently to the parent sovereign country.
 */
export function searchCountries(query: string, regionFilter?: string): CountrySearchResult[] {
  const q = query.trim().toLowerCase();
  let baseList = COUNTRIES_DATA;
  if (regionFilter && regionFilter !== 'All') {
    if (regionFilter === 'Popular') {
      const popularCodes = ['IN', 'US', 'GB', 'CA', 'AU', 'CN', 'PK', 'AE', 'DE', 'FR', 'NP', 'JP', 'SA', 'SG'];
      baseList = baseList.filter(c => popularCodes.includes(c.code));
    } else {
      baseList = baseList.filter(c => c.region === regionFilter);
    }
  }

  if (!q) {
    return baseList.map(country => ({ country }));
  }

  const results: CountrySearchResult[] = [];
  for (const country of baseList) {
    const countryName = country.name.toLowerCase();
    const countryCode = country.code.toLowerCase();
    if (countryName.startsWith(q)) {
      results.unshift({ country });
      continue;
    }
    if (countryName.includes(q) || countryCode === q) {
      results.push({ country });
      continue;
    }
    if (country.cities && country.cities.length > 0) {
      const matchedCity = country.cities.find(city => city.toLowerCase().includes(q));
      if (matchedCity) {
        results.push({ country, matchedCity });
      }
    }
  }
  return results;
}

export function getCountryByCode(code: string): CountryInfo {
  const found = COUNTRIES_DATA.find(c => c.code.toUpperCase() === code.toUpperCase());
  return found || COUNTRIES_DATA.find(c => c.code === 'US') || COUNTRIES_DATA[0];
}
