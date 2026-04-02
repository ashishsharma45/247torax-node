const city = [
  { value: "delhi", label: "delhi" },
  { value: "goa", label: "goa" },
  { value: "gurgaon", label: "gurgaon" },
  { value: "coimbatore", label: "coimbatore" },
  { value: "mysore", label: "mysore" },
  { value: "vijayawada", label: "vijayawada" },
  { value: "amritsar", label: "amritsar" },
  { value: "ludhiana", label: "ludhiana" },
  { value: "lucknow", label: "lucknow" },
  { value: "noida", label: "noida" },
  { value: "mangalore", label: "mangalore" },
  { value: "kolkata", label: "kolkata" },
  { value: "chandigarh", label: "chandigarh" },
  { value: "dehradun", label: "dehradun" },
  { value: "dwarka", label: "dwarka" },
  { value: "jalandhar", label: "jalandhar" },
  { value: "guntur", label: "guntur" },
  { value: "jammu", label: "jammu" },
  { value: "kochi", label: "kochi" },
  { value: "ajmer", label: "ajmer" },
  { value: "saket", label: "saket" },
  { value: "ernakulam", label: "ernakulam" },
  { value: "thrissur", label: "thrissur" },
  { value: "belgaum", label: "belgaum" },
  { value: "munirka", label: "munirka" },
  { value: "rajahmundry", label: "rajahmundry" },
  { value: "guwahati", label: "guwahati" },
  { value: "dharwad", label: "dharwad" },
  { value: "ambala", label: "ambala" },
  { value: "patna", label: "patna" },
  { value: "hospet", label: "hospet" },
  { value: "new-delhi", label: "new-delhi" },
  { value: "bhubaneswar", label: "bhubaneswar" },
  { value: "ahmedabad", label: "ahmedabad" },
  { value: "nizamabad", label: "nizamabad" },
  { value: "kanpur", label: "kanpur" },
  { value: "karol-bagh", label: "karol-bagh" },
  { value: "visakhapatnam", label: "visakhapatnam" },
  { value: "ghaziabad", label: "ghaziabad" },
  { value: "dindigul", label: "dindigul" },
  { value: "bhopal", label: "bhopal" },
  { value: "agra", label: "agra" },
  { value: "south-delhi", label: "south-delhi" },
  { value: "vizianagaram", label: "vizianagaram" },
  { value: "palakkad", label: "palakkad" },
  { value: "kannur", label: "kannur" },
  { value: "udupi", label: "udupi" },
  { value: "tirunelveli", label: "tirunelveli" },
  { value: "kottayam", label: "kottayam" },
  { value: "rishikesh", label: "rishikesh" },
  { value: "kollam", label: "kollam" },
  { value: "manali", label: "manali" },
  { value: "malviya-nagar", label: "malviya-nagar" },
  { value: "vasant-kunj", label: "vasant-kunj" },
  { value: "kodaikanal", label: "kodaikanal" },
  { value: "lonavala", label: "lonavala" },
  { value: "warangal", label: "warangal" },
  { value: "nagpur", label: "nagpur" },
  { value: "east-delhi", label: "east-delhi" },
  { value: "lajpat-nagar", label: "lajpat-nagar" },
  { value: "chitradurga", label: "chitradurga" },
  { value: "krishnagiri", label: "krishnagiri" },
  { value: "madanapalle", label: "madanapalle" },
  { value: "vaishali", label: "vaishali" },
  { value: "pollachi", label: "pollachi" },
  { value: "connaught-place", label: "connaught-place" },
  { value: "thiruvananthapuram", label: "thiruvananthapuram" },
  { value: "srikakulam", label: "srikakulam" },
  { value: "madikeri", label: "madikeri" },
  { value: "srinagar", label: "srinagar" },
  { value: "khammam", label: "khammam" },
  { value: "ongole", label: "ongole" },
  { value: "theni", label: "theni" },
  { value: "dharamshala", label: "dharamshala" },
  { value: "tiruvannamalai", label: "tiruvannamalai" },
  { value: "bhimavaram", label: "bhimavaram" },
  { value: "janakpuri", label: "janakpuri" },
  { value: "raichur", label: "raichur" },
  { value: "vellore", label: "vellore" },
  { value: "chikmagalur", label: "chikmagalur" },
  { value: "kozhikode", label: "kozhikode" },
  { value: "bijapur", label: "bijapur" },
  { value: "kalkaji", label: "kalkaji" },
  { value: "nerul", label: "nerul" },
  { value: "pudukkottai", label: "pudukkottai" },
  { value: "puducherry", label: "puducherry" },
  { value: "hinjewadi", label: "hinjewadi" },
  { value: "wayanad", label: "wayanad" },
  { value: "munnar", label: "munnar" },
  { value: "hauz-khas", label: "hauz-khas" },
  { value: "thiruvallur", label: "thiruvallur" },
  { value: "andheri", label: "andheri" },
  { value: "port-blair", label: "port-blair" },
  { value: "bidar", label: "bidar" },
  { value: "green-park", label: "green-park" },
  { value: "mayur-vihar", label: "mayur-vihar" },
  { value: "alappuzha", label: "alappuzha" },
  { value: "west-delhi", label: "west-delhi" },
  { value: "machilipatnam", label: "machilipatnam" },
  { value: "kandivali", label: "kandivali" },
  { value: "gadag", label: "gadag" },
  { value: "dharmavaram", label: "dharmavaram" },
  { value: "grant-road", label: "grant-road" },
  { value: "panaji", label: "panaji" },
  { value: "medak", label: "medak" },
  { value: "kancheepuram", label: "kancheepuram" },
  { value: "bhadravathi", label: "bhadravathi" },
  { value: "chilakaluripet", label: "chilakaluripet" },
  { value: "narasaraopet", label: "narasaraopet" },
  { value: "kasaragod", label: "kasaragod" },
  { value: "telangana", label: "telangana" },
  { value: "nagaland", label: "nagaland" },
  { value: "hindupur", label: "hindupur" },
  { value: "idukki", label: "idukki" },
  {
    value: "Delhi",
    label: "Delhi",
  },
  {
    value: "Baner",
    label: "Baner",
  },
  {
    value: "connaught-place",
    label: "Connaught Place",
  },
  {
    value: "Saket",
    label: "Saket",
  },
  {
    value: "Aerocity",
    label: "Aerocity",
  },
  {
    value: "Mahipalpur",
    label: "Mahipalpur",
  },
  {
    value: "Nehru Place",
    label: "Nehru Place",
  },
  {
    value: "Laxmi Nagar",
    label: "Laxmi Nagar",
  },
  {
    value: "Rohini",
    label: "Rohini",
  },
  {
    value: "Dwarka",
    label: "Dwarka",
  },
  {
    value: "Pitampura",
    label: "Pitampura",
  },
  {
    value: "Vasant Kunj",
    label: "Vasant Kunj",
  },
  {
    value: "Chattarpur",
    label: "Chattarpur",
  },
  {
    value: "Daryaganj",
    label: "Daryaganj",
  },
  {
    value: "Paharganj",
    label: "Paharganj",
  },
  {
    value: "Karol Bagh",
    label: "Karol Bagh",
  },
  {
    value: "Lajpat Nagar",
    label: "Lajpat Nagar",
  },
  {
    value: "Munirka",
    label: "Munirka",
  },
  {
    value: "Paschim Vihar",
    label: "Paschim Vihar",
  },
  {
    value: "Chhatarpur",
    label: "Chhatarpur",
  },
  {
    value: "Anand Lok",
    label: "Anand Lok",
  },
  {
    value: "Defence Colony",
    label: "Defence Colony",
  },
  {
    value: "Golf Links",
    label: "Golf Links",
  },
  {
    value: "Greater Kailash",
    label: "Greater Kailash",
  },
  {
    value: "Green Park",
    label: "Green Park",
  },
  {
    value: "Hauz Khas",
    label: "Hauz Khas",
  },
  {
    value: "Janakpuri",
    label: "Janakpuri",
  },
  {
    value: "Jor Bagh",
    label: "Jor Bagh",
  },
  {
    value: "Malviya Nagar",
    label: "Malviya Nagar",
  },
  {
    value: "Model Town",
    label: "Model Town",
  },
  {
    value: "Moti Bagh",
    label: "Moti Bagh",
  },
  {
    value: "Shahdara",
    label: "Shahdara",
  },
  {
    value: "Shalimar Bagh",
    label: "Shalimar Bagh",
  },
  {
    value: "Uttam Nagar",
    label: "Uttam Nagar",
  },
  {
    value: "Vasant Vihar",
    label: "Vasant Vihar",
  },
  {
    value: "Adarsh Nagar",
    label: "Adarsh Nagar",
  },
  {
    value: "Ashok Vihar",
    label: "Ashok Vihar",
  },
  {
    value: "Narela",
    label: "Narela",
  },
  {
    value: "Gulabi Bagh",
    label: "Gulabi Bagh",
  },
  {
    value: "Kamla Nagar",
    label: "Kamla Nagar",
  },
  {
    value: "Kashmiri Gate",
    label: "Kashmiri Gate",
  },
  {
    value: "Sadar Bazar",
    label: "Sadar Bazar",
  },
  {
    value: "Sarai Rohilla",
    label: "Sarai Rohilla",
  },
  {
    value: "Shakti Nagar",
    label: "Shakti Nagar",
  },
  {
    value: "Timarpur",
    label: "Timarpur",
  },
  {
    value: "Wazirabad",
    label: "Wazirabad",
  },
  {
    value: "Dilshad Garden",
    label: "Dilshad Garden",
  },
  {
    value: "Chandni Chowk",
    label: "Chandni Chowk",
  },
  {
    value: "Mori Gate",
    label: "Mori Gate",
  },
  {
    value: "Sadar Bazar",
    label: "Sadar Bazar",
  },
  {
    value: "Tis Hazari",
    label: "Tis Hazari",
  },
  {
    value: "Barakhamba Road",
    label: "Barakhamba Road",
  },
  {
    value: "Mayur Vihar",
    label: "Mayur Vihar",
  },
  {
    value: "Mehrauli",
    label: "Mehrauli",
  },
  {
    value: "Safdarjung Enclave",
    label: "Safdarjung Enclave",
  },
  {
    value: "Sangam Vihar",
    label: "Sangam Vihar",
  },
  {
    value: "South Extension",
    label: "South Extension",
  },
  {
    value: "Kadapa",
    label: "Kadapa",
  },
  {
    value: "Tirupati",
    label: "Tirupati",
  },
  {
    value: "Vijayawada",
    label: "Vijayawada",
  },
  {
    value: "Visakhapatnam",
    label: "Visakhapatnam",
  },
  {
    value: "Amaravati",
    label: "Amaravati",
  },
  {
    value: "Guntur",
    label: "Guntur",
  },
  {
    value: "Nellore",
    label: "Nellore",
  },
  {
    value: "Ongole",
    label: "Ongole",
  },
  {
    value: "Chittoor",
    label: "Chittoor",
  },
  {
    value: "Kurnool",
    label: "Kurnool",
  },
  {
    value: "Guntakal",
    label: "Guntakal",
  },
  {
    value: "Tadepalligudem",
    label: "Tadepalligudem",
  },
  {
    value: "Dharmavaram",
    label: "Dharmavaram",
  },
  {
    value: "Hindupur",
    label: "Hindupur",
  },
  {
    value: "Adoni",
    label: "Adoni",
  },
  {
    value: "Rajampet",
    label: "Rajampet",
  },
  {
    value: "Tirumala",
    label: "Tirumala",
  },
  {
    value: "Vizianagaram",
    label: "Vizianagaram",
  },
  {
    value: "Machilipatnam",
    label: "Machilipatnam",
  },
  {
    value: "Bhimavaram",
    label: "Bhimavaram",
  },
  {
    value: "Palakollu",
    label: "Palakollu",
  },
  {
    value: "Proddatur",
    label: "Proddatur",
  },
  {
    value: "Srikakulam",
    label: "Srikakulam",
  },
  {
    value: "Kakinada",
    label: "Kakinada",
  },
  {
    value: "Rajahmundry",
    label: "Rajahmundry",
  },
  {
    value: "Anantapur",
    label: "Anantapur",
  },
  {
    value: "Eluru",
    label: "Eluru",
  },
  {
    value: "Nandyal",
    label: "Nandyal",
  },
  {
    value: "Madanapalle",
    label: "Madanapalle",
  },
  {
    value: "Tenali",
    label: "Tenali",
  },
  {
    value: "Gudivada",
    label: "Gudivada",
  },
  {
    value: "Narasaraopet",
    label: "Narasaraopet",
  },
  {
    value: "Mangalagiri",
    label: "Mangalagiri",
  },
  {
    value: "Chilakaluripet",
    label: "Chilakaluripet",
  },
  {
    value: "Dibrugarh",
    label: "Dibrugarh",
  },
  {
    value: "Jorhat",
    label: "Jorhat",
  },
  {
    value: "Rangia",
    label: "Rangia",
  },
  {
    value: "Guwahati",
    label: "Guwahati",
  },
  {
    value: "Silchar",
    label: "Silchar",
  },
  {
    value: "Nagaon",
    label: "Nagaon",
  },
  {
    value: "Bongaigaon",
    label: "Bongaigaon",
  },
  {
    value: "Tinsukia",
    label: "Tinsukia",
  },
  {
    value: "Tezpur",
    label: "Tezpur",
  },
  {
    value: "Patna",
    label: "Patna",
  },
  {
    value: "Gaya",
    label: "Gaya",
  },
  {
    value: "Bhagalpur",
    label: "Bhagalpur",
  },
  {
    value: "Muzaffarpur",
    label: "Muzaffarpur",
  },
  {
    value: "Purnia",
    label: "Purnia",
  },
  {
    value: "Darbhanga",
    label: "Darbhanga",
  },
  {
    value: "Bihar Sharif",
    label: "Bihar Sharif",
  },
  {
    value: "Arrah",
    label: "Arrah",
  },
  {
    value: "Nalanda",
    label: "Nalanda",
  },
  {
    value: "Bhojpur",
    label: "Bhojpur",
  },
  {
    value: "Begusarai",
    label: "Begusarai",
  },
  {
    value: "Katihar",
    label: "Katihar",
  },
  {
    value: "Munger",
    label: "Munger",
  },
  {
    value: "Chhapra",
    label: "Chhapra",
  },
  {
    value: "Danapur",
    label: "Danapur",
  },
  {
    value: "Bettiah",
    label: "Bettiah",
  },
  {
    value: "Saharsa",
    label: "Saharsa",
  },
  {
    value: "Sasaram",
    label: "Sasaram",
  },
  {
    value: "Hajipur",
    label: "Hajipur",
  },
  {
    value: "Vaishali",
    label: "Vaishali",
  },
  {
    value: "Rohtas",
    label: "Rohtas",
  },
  {
    value: "Siwan",
    label: "Siwan",
  },
  {
    value: "Motihari",
    label: "Motihari",
  },
  {
    value: "Nawada",
    label: "Nawada",
  },
  {
    value: "Bagaha",
    label: "Bagaha",
  },
  {
    value: "Buxar",
    label: "Buxar",
  },
  {
    value: "Kishanganj",
    label: "Kishanganj",
  },
  {
    value: "Sitamarhi",
    label: "Sitamarhi",
  },
  {
    value: "Jamalpur",
    label: "Jamalpur",
  },
  {
    value: "Jehanabad",
    label: "Jehanabad",
  },
  {
    value: "Aurangabad",
    label: "Aurangabad",
  },
  {
    value: "Chandigarh",
    label: "Chandigarh",
  },
  {
    value: "Manimajra",
    label: "Manimajra",
  },
  {
    value: "Bhilai",
    label: "Bhilai",
  },
  {
    value: "Kumhari",
    label: "Kumhari",
  },
  {
    value: "Ratanpur",
    label: "Ratanpur",
  },
  {
    value: "Raipur",
    label: "Raipur",
  },
  {
    value: "Korba",
    label: "Korba",
  },
  {
    value: "Bilaspur",
    label: "Bilaspur",
  },
  {
    value: "Raigarh",
    label: "Raigarh",
  },
  {
    value: "Jagdalpur",
    label: "Jagdalpur",
  },
  {
    value: "Ambikapur",
    label: "Ambikapur",
  },
  {
    value: "Dhamtari",
    label: "Dhamtari",
  },
  {
    value: "Mahasamund",
    label: "Mahasamund",
  },
  {
    value: "Durg",
    label: "Durg",
  },
  {
    value: "Amli",
    label: "Amli",
  },
  {
    value: "Ahmedabad",
    label: "Ahmedabad",
  },
  {
    value: "Bharuch",
    label: "Bharuch",
  },
  {
    value: "Bhuj",
    label: "Bhuj",
  },
  {
    value: "Jamnagar",
    label: "Jamnagar",
  },
  {
    value: "Navsari",
    label: "Navsari",
  },
  {
    value: "Palanpur",
    label: "Palanpur",
  },
  {
    value: "Rajkot",
    label: "Rajkot",
  },
  {
    value: "Vadodara",
    label: "Vadodara",
  },
  {
    value: "Vapi",
    label: "Vapi",
  },
  {
    value: "Surat",
    label: "Surat",
  },
  {
    value: "Silvassa",
    label: "Silvassa",
  },
  {
    value: "Bhavnagar",
    label: "Bhavnagar",
  },
  {
    value: "Junagadh",
    label: "Junagadh",
  },
  {
    value: "Gandhinagar",
    label: "Gandhinagar",
  },
  {
    value: "Gandhidham",
    label: "Gandhidham",
  },
  {
    value: "Anand",
    label: "Anand",
  },
  {
    value: "Morbi",
    label: "Morbi",
  },
  {
    value: "Nadiad",
    label: "Nadiad",
  },
  {
    value: "Surendranagar",
    label: "Surendranagar",
  },
  {
    value: "Mehsana",
    label: "Mehsana",
  },
  {
    value: "Porbandar",
    label: "Porbandar",
  },
  {
    value: "Valsad",
    label: "Valsad",
  },
  {
    value: "Gondal",
    label: "Gondal",
  },
  {
    value: "Veraval",
    label: "Veraval",
  },
  {
    value: "Godhra",
    label: "Godhra",
  },
  {
    value: "Patan",
    label: "Patan",
  },
  {
    value: "Kalol",
    label: "Kalol",
  },
  {
    value: "Dahod",
    label: "Dahod",
  },
  {
    value: "Botad",
    label: "Botad",
  },
  {
    value: "Amreli",
    label: "Amreli",
  },
  {
    value: "Deesa",
    label: "Deesa",
  },
  {
    value: "Jetpur",
    label: "Jetpur",
  },
  {
    value: "Ambala",
    label: "Ambala",
  },
  {
    value: "Bahadurgarh",
    label: "Bahadurgarh",
  },
  {
    value: "Faridabad",
    label: "Faridabad",
  },
  {
    value: "Gurgaon",
    label: "Gurgaon",
  },
  {
    value: "Panchkula",
    label: "Panchkula",
  },
  {
    value: "Panipat",
    label: "Panipat",
  },
  {
    value: "Yamunanagar",
    label: "Yamunanagar",
  },
  {
    value: "Rohtak",
    label: "Rohtak",
  },
  {
    value: "Hisar",
    label: "Hisar",
  },
  {
    value: "Karnal",
    label: "Karnal",
  },
  {
    value: "Sonipat",
    label: "Sonipat",
  },
  {
    value: "Bhiwani",
    label: "Bhiwani",
  },
  {
    value: "Sirsa",
    label: "Sirsa",
  },
  {
    value: "Jhajjar",
    label: "Jhajjar",
  },
  {
    value: "Jind",
    label: "Jind",
  },
  {
    value: "Kurukshetra",
    label: "Kurukshetra",
  },
  {
    value: "Thanesar",
    label: "Thanesar",
  },
  {
    value: "Kaithal",
    label: "Kaithal",
  },
  {
    value: "Rewari",
    label: "Rewari",
  },
  {
    value: "Mahendragarh",
    label: "Mahendragarh",
  },
  {
    value: "Ranchi",
    label: "Ranchi",
  },
  {
    value: "Jamshedpur",
    label: "Jamshedpur",
  },
  {
    value: "Dhanbad",
    label: "Dhanbad",
  },
  {
    value: "Bokaro",
    label: "Bokaro",
  },
  {
    value: "Deoghar",
    label: "Deoghar",
  },
  {
    value: "Hazaribagh",
    label: "Hazaribagh",
  },
  {
    value: "Giridih",
    label: "Giridih",
  },
  {
    value: "Ramgarh",
    label: "Ramgarh",
  },
  {
    value: "Bangalore",
    label: "Bangalore",
  },
  {
    value: "Belgaum",
    label: "Belgaum",
  },
  {
    value: "Mysore",
    label: "Mysore",
  },
  {
    value: "Koramangala",
    label: "Koramangala",
  },
  {
    value: "Indiranagar",
    label: "Indiranagar",
  },
  {
    value: "MG Road",
    label: "MG Road",
  },
  {
    value: "JP Nagar",
    label: "JP Nagar",
  },
  {
    value: "Jayanagar",
    label: "Jayanagar",
  },
  {
    value: "Whitefield",
    label: "Whitefield",
  },
  {
    value: "Sarjapur",
    label: "Sarjapur",
  },
  {
    value: "Raichur",
    label: "Raichur",
  },
  {
    value: "Dharwad",
    label: "Dharwad",
  },
  {
    value: "Gulbarga",
    label: "Gulbarga",
  },
  {
    value: "Mangalore",
    label: "Mangalore",
  },
  {
    value: "Davanagere",
    label: "Davanagere",
  },
  {
    value: "Bellary",
    label: "Bellary",
  },
  {
    value: "Bijapur",
    label: "Bijapur",
  },
  {
    value: "Shimoga",
    label: "Shimoga",
  },
  {
    value: "Tumkur",
    label: "Tumkur",
  },
  {
    value: "Bidar",
    label: "Bidar",
  },
  {
    value: "Hospet",
    label: "Hospet",
  },
  {
    value: "Gadag",
    label: "Gadag",
  },
  {
    value: "Kolar",
    label: "Kolar",
  },
  {
    value: "Hassan",
    label: "Hassan",
  },
  {
    value: "Bhadravati",
    label: "Bhadravati",
  },
  {
    value: "Chitradurga",
    label: "Chitradurga",
  },
  {
    value: "Udupi",
    label: "Udupi",
  },
  {
    value: "Mandya",
    label: "Mandya",
  },
  {
    value: "Chikmagalur",
    label: "Chikmagalur",
  },
  {
    value: "Koppal",
    label: "Koppal",
  },
  {
    value: "Bagalkot",
    label: "Bagalkot",
  },
  {
    value: "Ranebennur",
    label: "Ranebennur",
  },
  {
    value: "Haveri",
    label: "Haveri",
  },
  {
    value: "Alappuzha",
    label: "Alappuzha",
  },
  {
    value: "Kochi",
    label: "Kochi",
  },
  {
    value: "Thiruvananthapuram",
    label: "Thiruvananthapuram",
  },
  {
    value: "Kerala",
    label: "Kerala",
  },
  {
    value: "Kozhikode",
    label: "Kozhikode",
  },
  {
    value: "Kollam",
    label: "Kollam",
  },
  {
    value: "Thrissur",
    label: "Thrissur",
  },
  {
    value: "Kannur",
    label: "Kannur",
  },
  {
    value: "Kottayam",
    label: "Kottayam",
  },
  {
    value: "Palakkad",
    label: "Palakkad",
  },
  {
    value: "Manjeri",
    label: "Manjeri",
  },
  {
    value: "Thalassery",
    label: "Thalassery",
  },
  {
    value: "Ponnani",
    label: "Ponnani",
  },
  {
    value: "Payyanur",
    label: "Payyanur",
  },
  {
    value: "Kodungallur",
    label: "Kodungallur",
  },
  {
    value: "Parappanangadi",
    label: "Parappanangadi",
  },
  {
    value: "Guruvayur",
    label: "Guruvayur",
  },
  {
    value: "Tanur",
    label: "Tanur",
  },
  {
    value: "Malappuram",
    label: "Malappuram",
  },
  {
    value: "Irinjalakuda",
    label: "Irinjalakuda",
  },
  {
    value: "Tirur",
    label: "Tirur",
  },
  {
    value: "Changanassery",
    label: "Changanassery",
  },
  {
    value: "Kunnamkulam",
    label: "Kunnamkulam",
  },
  {
    value: "Kasaragod",
    label: "Kasaragod",
  },
  {
    value: "Ottappalam",
    label: "Ottappalam",
  },
  {
    value: "Tiruvalla",
    label: "Tiruvalla",
  },
  {
    value: "Chalakudy",
    label: "Chalakudy",
  },
  {
    value: "Kottakkal",
    label: "Kottakkal",
  },
  {
    value: "Mananthavady",
    label: "Mananthavady",
  },
  {
    value: "Punalur",
    label: "Punalur",
  },
  {
    value: "Nilambur",
    label: "Nilambur",
  },
  {
    value: "Taliparamba",
    label: "Taliparamba",
  },
  {
    value: "Varkala",
    label: "Varkala",
  },
  {
    value: "Chavakkad",
    label: "Chavakkad",
  },
  {
    value: "Kothamangalam",
    label: "Kothamangalam",
  },
  {
    value: "Pathanamthitta",
    label: "Pathanamthitta",
  },
  {
    value: "Attingal",
    label: "Attingal",
  },
  {
    value: "Paravur",
    label: "Paravur",
  },
  {
    value: "Ramanattukara",
    label: "Ramanattukara",
  },
  {
    value: "Erattupetta",
    label: "Erattupetta",
  },
  {
    value: "Angamaly",
    label: "Angamaly",
  },
  {
    value: "Kalpetta",
    label: "Kalpetta",
  },
  {
    value: "Haripad",
    label: "Haripad",
  },
  {
    value: "Muvattupuzha",
    label: "Muvattupuzha",
  },
  {
    value: "Kottarakara",
    label: "Kottarakara",
  },
  {
    value: "Adoor",
    label: "Adoor",
  },
  {
    value: "Pattambi",
    label: "Pattambi",
  },
  {
    value: "Perumbavoor",
    label: "Perumbavoor",
  },
  {
    value: "Mavelikkara",
    label: "Mavelikkara",
  },
  {
    value: "Chengannur",
    label: "Chengannur",
  },
  {
    value: "Vaikom",
    label: "Vaikom",
  },
  {
    value: "Aluva",
    label: "Aluva",
  },
  {
    value: "Bhopal",
    label: "Bhopal",
  },
  {
    value: "Indore",
    label: "Indore",
  },
  {
    value: "Jabalpur",
    label: "Jabalpur",
  },
  {
    value: "Gwalior",
    label: "Gwalior",
  },
  {
    value: "Ujjain",
    label: "Ujjain",
  },
  {
    value: "Sagar",
    label: "Sagar",
  },
  {
    value: "Dewas",
    label: "Dewas",
  },
  {
    value: "Satna",
    label: "Satna",
  },
  {
    value: "Ratlam",
    label: "Ratlam",
  },
  {
    value: "Rewa",
    label: "Rewa",
  },
  {
    value: "Katni",
    label: "Katni",
  },
  {
    value: "Singrauli",
    label: "Singrauli",
  },
  {
    value: "Burhanpur",
    label: "Burhanpur",
  },
  {
    value: "Khandwa",
    label: "Khandwa",
  },
  {
    value: "Bhind",
    label: "Bhind",
  },
  {
    value: "Chhindwara",
    label: "Chhindwara",
  },
  {
    value: "Guna",
    label: "Guna",
  },
  {
    value: "Shivpuri",
    label: "Shivpuri",
  },
  {
    value: "Vidisha",
    label: "Vidisha",
  },
  {
    value: "Chhatarpur",
    label: "Chhatarpur",
  },
  {
    value: "Damoh",
    label: "Damoh",
  },
  {
    value: "Mandsaur",
    label: "Mandsaur",
  },
  {
    value: "Khargone",
    label: "Khargone",
  },
  {
    value: "Neemuch",
    label: "Neemuch",
  },
  {
    value: "Pithampur",
    label: "Pithampur",
  },
  {
    value: "Dhar",
    label: "Dhar",
  },
  {
    value: "Itarsi",
    label: "Itarsi",
  },
  {
    value: "Sehore",
    label: "Sehore",
  },
  {
    value: "Morena",
    label: "Morena",
  },
  {
    value: "Betul",
    label: "Betul",
  },
  {
    value: "Seoni",
    label: "Seoni",
  },
  {
    value: "Datia",
    label: "Datia",
  },
  {
    value: "Nagda",
    label: "Nagda",
  },
  {
    value: "Dindori",
    label: "Dindori",
  },
  {
    value: "Mumbai",
    label: "Mumbai",
  },
  {
    value: "Nagpur",
    label: "Nagpur",
  },
  {
    value: "Panvel",
    label: "Panvel",
  },
  {
    value: "Pune",
    label: "Pune",
  },
  {
    value: "Aundh",
    label: "Aundh",
  },
  {
    value: "Viman Nagar",
    label: "Viman Nagar",
  },
  {
    value: "Shivaji Nagar",
    label: "Shivaji Nagar",
  },
  {
    value: "Kondhwa",
    label: "Kondhwa",
  },
  {
    value: "Magarpatta",
    label: "Magarpatta",
  },
  {
    value: "Wakad",
    label: "Wakad",
  },
  {
    value: "Kalyani Nagar",
    label: "Kalyani Nagar",
  },
  {
    value: "Nanded",
    label: "Nanded",
  },
  {
    value: "Visharant Wadi",
    label: "Visharant Wadi",
  },
  {
    value: "Hadapsar",
    label: "Hadapsar",
  },
  {
    value: "Kothrud",
    label: "Kothrud",
  },
  {
    value: "Pashan",
    label: "Pashan",
  },
  {
    value: "Andheri",
    label: "Andheri",
  },
  {
    value: "Bandra",
    label: "Bandra",
  },
  {
    value: "Bhandup",
    label: "Bhandup",
  },
  {
    value: "Borivali",
    label: "Borivali",
  },
  {
    value: "Byculla",
    label: "Byculla",
  },
  {
    value: "Charni Road",
    label: "Charni Road",
  },
  {
    value: "Chembur",
    label: "Chembur",
  },
  {
    value: "Chinchpokli",
    label: "Chinchpokli",
  },
  {
    value: "Chunabhatti",
    label: "Chunabhatti",
  },
  {
    value: "Churchgate",
    label: "Churchgate",
  },
  {
    value: "Colaba",
    label: "Colaba",
  },
  {
    value: "Cotton Green",
    label: "Cotton Green",
  },
  {
    value: "Currey Road",
    label: "Currey Road",
  },
  {
    value: "Dadar",
    label: "Dadar",
  },
  {
    value: "Dahisar",
    label: "Dahisar",
  },
  {
    value: "Ghatkopar",
    label: "Ghatkopar",
  },
  {
    value: "Goregaon",
    label: "Goregaon",
  },
  {
    value: "Govandi",
    label: "Govandi",
  },
  {
    value: "Grant Road",
    label: "Grant Road",
  },
  {
    value: "Jogeshwari",
    label: "Jogeshwari",
  },
  {
    value: "Juhu",
    label: "Juhu",
  },
  {
    value: "Khar",
    label: "Khar",
  },
  {
    value: "Kurla",
    label: "Kurla",
  },
  {
    value: "Lower Parel",
    label: "Lower Parel",
  },
  {
    value: "Mahalaxmi",
    label: "Mahalaxmi",
  },
  {
    value: "Mahim",
    label: "Mahim",
  },
  {
    value: "Malad",
    label: "Malad",
  },
  {
    value: "Mankhurd",
    label: "Mankhurd",
  },
  {
    value: "Marine Lines",
    label: "Marine Lines",
  },
  {
    value: "Mulund",
    label: "Mulund",
  },
  {
    value: "Mumbai Central",
    label: "Mumbai Central",
  },
  {
    value: "Nahur",
    label: "Nahur",
  },
  {
    value: "Nariman Point",
    label: "Nariman Point",
  },
  {
    value: "Powai",
    label: "Powai",
  },
  {
    value: "Prabhadevi",
    label: "Prabhadevi",
  },
  {
    value: "Sandhurst Road",
    label: "Sandhurst Road",
  },
  {
    value: "Santacruz",
    label: "Santacruz",
  },
  {
    value: "Sewri",
    label: "Sewri",
  },
  {
    value: "Tardeo",
    label: "Tardeo",
  },
  {
    value: "Vikhroli",
    label: "Vikhroli",
  },
  {
    value: "Vile Parle",
    label: "Vile Parle",
  },
  {
    value: "Wadala",
    label: "Wadala",
  },
  {
    value: "Worli",
    label: "Worli",
  },
  {
    value: "Bavdhan",
    label: "Bavdhan",
  },
  {
    value: "Boat Club Road",
    label: "Boat Club Road",
  },
  {
    value: "Kharadi",
    label: "Kharadi",
  },
  {
    value: "Koregaon Park",
    label: "Koregaon Park",
  },
  {
    value: "Sangamwadi",
    label: "Sangamwadi",
  },
  {
    value: "Senapati Bapat Road",
    label: "Senapati Bapat Road",
  },
  {
    value: "Wagholi",
    label: "Wagholi",
  },
  {
    value: "Nashik",
    label: "Nashik",
  },
  {
    value: "Lonavala",
    label: "Lonavala",
  },
  {
    value: "Pimpri Chinchwad",
    label: "Pimpri Chinchwad",
  },
  {
    value: "Swargate",
    label: "Swargate",
  },
  {
    value: "Dhanori",
    label: "Dhanori",
  },
  {
    value: "Yerwada",
    label: "Yerwada",
  },
  {
    value: "Khadki",
    label: "Khadki",
  },
  {
    value: "Mundhwa",
    label: "Mundhwa",
  },
  {
    value: "Dhayari",
    label: "Dhayari",
  },
  {
    value: "Dapodi",
    label: "Dapodi",
  },
  {
    value: "Alandi",
    label: "Alandi",
  },
  {
    value: "Katraj",
    label: "Katraj",
  },
  {
    value: "Bhamburda",
    label: "Bhamburda",
  },
  {
    value: "Mali Munjeri",
    label: "Mali Munjeri",
  },
  {
    value: "Lohegaon",
    label: "Lohegaon",
  },
  {
    value: "Fatima Nagar",
    label: "Fatima Nagar",
  },
  {
    value: "Hinjewadi",
    label: "Hinjewadi",
  },
  {
    value: "Dhankawadi",
    label: "Dhankawadi",
  },
  {
    value: "Khandala",
    label: "Khandala",
  },
  {
    value: "Vishrantwadi",
    label: "Vishrantwadi",
  },
  {
    value: "Baramati",
    label: "Baramati",
  },
  {
    value: "Thane",
    label: "Thane",
  },
  {
    value: "Kalyan",
    label: "Kalyan",
  },
  {
    value: "Vasai Virar",
    label: "Vasai Virar",
  },
  {
    value: "Aurangabad",
    label: "Aurangabad",
  },
  {
    value: "Navi Mumbai",
    label: "Navi Mumbai",
  },
  {
    value: "Solapur",
    label: "Solapur",
  },
  {
    value: "Latur",
    label: "Latur",
  },
  {
    value: "Amravati",
    label: "Amravati",
  },
  {
    value: "Kolhapur",
    label: "Kolhapur",
  },
  {
    value: "Akola",
    label: "Akola",
  },
  {
    value: "Raigad",
    label: "Raigad",
  },
  {
    value: "Ulhasnagar",
    label: "Ulhasnagar",
  },
  {
    value: "Sangli",
    label: "Sangli",
  },
  {
    value: "Jalgaon",
    label: "Jalgaon",
  },
  {
    value: "Dhule",
    label: "Dhule",
  },
  {
    value: "Bhiwandi",
    label: "Bhiwandi",
  },
  {
    value: "Ahmednagar",
    label: "Ahmednagar",
  },
  {
    value: "Chandrapur",
    label: "Chandrapur",
  },
  {
    value: "Parbhani",
    label: "Parbhani",
  },
  {
    value: "Ichalkaranji",
    label: "Ichalkaranji",
  },
  {
    value: "Jalna",
    label: "Jalna",
  },
  {
    value: "Bhusawal",
    label: "Bhusawal",
  },
  {
    value: "Ratnagiri",
    label: "Ratnagiri",
  },
  {
    value: "Beed",
    label: "Beed",
  },
  {
    value: "Gondia",
    label: "Gondia",
  },
  {
    value: "Satara",
    label: "Satara",
  },
  {
    value: "Barshi",
    label: "Barshi",
  },
  {
    value: "Yavatmal",
    label: "Yavatmal",
  },
  {
    value: "Achalpur",
    label: "Achalpur",
  },
  {
    value: "Osmanabad",
    label: "Osmanabad",
  },
  {
    value: "Nandurbar",
    label: "Nandurbar",
  },
  {
    value: "Wardha",
    label: "Wardha",
  },
  {
    value: "Udgir",
    label: "Udgir",
  },
  {
    value: "Hinganghat",
    label: "Hinganghat",
  },
  {
    value: "Dimapur",
    label: "Dimapur",
  },
  {
    value: "Bhubaneswar",
    label: "Bhubaneswar",
  },
  {
    value: "Ludhiana",
    label: "Ludhiana",
  },
  {
    value: "Jalandhar",
    label: "Jalandhar",
  },
  {
    value: "Bathinda",
    label: "Bathinda",
  },
  {
    value: "Mohali",
    label: "Mohali",
  },
  {
    value: "Pathankot",
    label: "Pathankot",
  },
  {
    value: "Hoshiarpur",
    label: "Hoshiarpur",
  },
  {
    value: "Batala",
    label: "Batala",
  },
  {
    value: "Moga",
    label: "Moga",
  },
  {
    value: "Fazilka",
    label: "Fazilka",
  },
  {
    value: "Phagwara",
    label: "Phagwara",
  },
  {
    value: "Barnala",
    label: "Barnala",
  },
  {
    value: "Patiala",
    label: "Patiala",
  },
  {
    value: "Firozpur",
    label: "Firozpur",
  },
  {
    value: "Kapurthala",
    label: "Kapurthala",
  },
  {
    value: "Sangrur",
    label: "Sangrur",
  },
  {
    value: "Zirakpur",
    label: "Zirakpur",
  },
  {
    value: "Rupnagar",
    label: "Rupnagar",
  },
  {
    value: "Abohar",
    label: "Abohar",
  },
  {
    value: "Amritsar",
    label: "Amritsar",
  },
  {
    value: "Gurdaspur",
    label: "Gurdaspur",
  },
  {
    value: "Khanna",
    label: "Khanna",
  },
  {
    value: "Malerkotla",
    label: "Malerkotla",
  },
  {
    value: "Muktsar",
    label: "Muktsar",
  },
  {
    value: "Rajpura",
    label: "Rajpura",
  },
  {
    value: "Sunam",
    label: "Sunam",
  },
  {
    value: "Faridkot",
    label: "Faridkot",
  },
  {
    value: "Ajmer",
    label: "Ajmer",
  },
  {
    value: "Jaipur",
    label: "Jaipur",
  },
  {
    value: "Jodhpur",
    label: "Jodhpur",
  },
  {
    value: "Kota",
    label: "Kota",
  },
  {
    value: "Mount Abu",
    label: "Mount Abu",
  },
  {
    value: "Udaipur",
    label: "Udaipur",
  },
  {
    value: "Bikaner",
    label: "Bikaner",
  },
  {
    value: "Jaisalmer",
    label: "Jaisalmer",
  },
  {
    value: "Alwar",
    label: "Alwar",
  },
  {
    value: "Pushkar",
    label: "Pushkar",
  },
  {
    value: "Chittorgarh",
    label: "Chittorgarh",
  },
  {
    value: "Bundi",
    label: "Bundi",
  },
  {
    value: "Sikar",
    label: "Sikar",
  },
  {
    value: "Bhilwara",
    label: "Bhilwara",
  },
  {
    value: "Sri Ganganagar",
    label: "Sri Ganganagar",
  },
  {
    value: "Bharatpur",
    label: "Bharatpur",
  },
  {
    value: "Sawai Madhopur",
    label: "Sawai Madhopur",
  },
  {
    value: "Nagaur",
    label: "Nagaur",
  },
  {
    value: "Dungarpur",
    label: "Dungarpur",
  },
  {
    value: "Jhunjhunu",
    label: "Jhunjhunu",
  },
  {
    value: "Hanumangarh",
    label: "Hanumangarh",
  },
  {
    value: "Nathdwara",
    label: "Nathdwara",
  },
  {
    value: "Banswara",
    label: "Banswara",
  },
  {
    value: "Jhalawar",
    label: "Jhalawar",
  },
  {
    value: "Beawar",
    label: "Beawar",
  },
  {
    value: "Pali",
    label: "Pali",
  },
  {
    value: "Hindaun",
    label: "Hindaun",
  },
  {
    value: "Barmer",
    label: "Barmer",
  },
  {
    value: "Nawalgarh",
    label: "Nawalgarh",
  },
  {
    value: "Bhiwadi",
    label: "Bhiwadi",
  },
  {
    value: "Makrana",
    label: "Makrana",
  },
  {
    value: "Dholpur",
    label: "Dholpur",
  },
  {
    value: "Baran",
    label: "Baran",
  },
  {
    value: "Churu",
    label: "Churu",
  },
  {
    value: "Vaishali Nagar",
    label: "Vaishali Nagar",
  },
  {
    value: "Ajmer Road",
    label: "Ajmer Road",
  },
  {
    value: "Mansarovar",
    label: "Mansarovar",
  },
  {
    value: "Jagatpura",
    label: "Jagatpura",
  },
  {
    value: "C Scheme",
    label: "C Scheme",
  },
  {
    value: "Tonk Road",
    label: "Tonk Road",
  },
  {
    value: "Durgapura",
    label: "Durgapura",
  },
  {
    value: "Jhotwara",
    label: "Jhotwara",
  },
  {
    value: "Bapu Nagar",
    label: "Bapu Nagar",
  },
  {
    value: "Kishangarh",
    label: "Kishangarh",
  },
  {
    value: "Tonk",
    label: "Tonk",
  },
  {
    value: "Chennai",
    label: "Chennai",
  },
  {
    value: "Coimbatore",
    label: "Coimbatore",
  },
  {
    value: "Erode",
    label: "Erode",
  },
  {
    value: "Madurai",
    label: "Madurai",
  },
  {
    value: "Nagapattinam",
    label: "Nagapattinam",
  },
  {
    value: "Pollachi",
    label: "Pollachi",
  },
  {
    value: "Salem",
    label: "Salem",
  },
  {
    value: "Tiruchchirappalli",
    label: "Tiruchchirappalli",
  },
  {
    value: "Anna Nagar",
    label: "Anna Nagar",
  },
  {
    value: "T Nagar",
    label: "T Nagar",
  },
  {
    value: "Marina Beach",
    label: "Marina Beach",
  },
  {
    value: "Ooty",
    label: "Ooty",
  },
  {
    value: "Adyar",
    label: "Adyar",
  },
  {
    value: "Alwarpet",
    label: "Alwarpet",
  },
  {
    value: "Ambattur",
    label: "Ambattur",
  },
  {
    value: "Besant Nagar",
    label: "Besant Nagar",
  },
  {
    value: "Gopalapuram",
    label: "Gopalapuram",
  },
  {
    value: "Madipakkam",
    label: "Madipakkam",
  },
  {
    value: "Nungambakkam",
    label: "Nungambakkam",
  },
  {
    value: "Porur",
    label: "Porur",
  },
  {
    value: "Royapettah",
    label: "Royapettah",
  },
  {
    value: "Tambaram",
    label: "Tambaram",
  },
  {
    value: "Velachery",
    label: "Velachery",
  },
  {
    value: "Vellore",
    label: "Vellore",
  },
  {
    value: "Thiruvalluvar",
    label: "Thiruvalluvar",
  },
  {
    value: "Tiruchirappalli",
    label: "Tiruchirappalli",
  },
  {
    value: "Kodaikanal",
    label: "Kodaikanal",
  },
  {
    value: "Harrington Road",
    label: "Harrington Road",
  },
  {
    value: "Alwarthirunagar",
    label: "Alwarthirunagar",
  },
  {
    value: "Annanur",
    label: "Annanur",
  },
  {
    value: "Kazhipattur",
    label: "Kazhipattur",
  },
  {
    value: "Manapakkam",
    label: "Manapakkam",
  },
  {
    value: "Anakaputhur",
    label: "Anakaputhur",
  },
  {
    value: "Kodambakkam",
    label: "Kodambakkam",
  },
  {
    value: "Shenoy Nagar",
    label: "Shenoy Nagar",
  },
  {
    value: "Choolai",
    label: "Choolai",
  },
  {
    value: "Korukkupet",
    label: "Korukkupet",
  },
  {
    value: "Madhavaram",
    label: "Madhavaram",
  },
  {
    value: "Sholavaram",
    label: "Sholavaram",
  },
  {
    value: "Koyambedu",
    label: "Koyambedu",
  },
  {
    value: "Mount Road",
    label: "Mount Road",
  },
  {
    value: "Pondy Bazaar",
    label: "Pondy Bazaar",
  },
  {
    value: "Sriperumbudur",
    label: "Sriperumbudur",
  },
  {
    value: "Teynampet",
    label: "Teynampet",
  },
  {
    value: "Triplicane",
    label: "Triplicane",
  },
  {
    value: "Pattravakkam",
    label: "Pattravakkam",
  },
  {
    value: "Meenambakkam",
    label: "Meenambakkam",
  },
  {
    value: "Vadapalani",
    label: "Vadapalani",
  },
  {
    value: "Ayanavaram",
    label: "Ayanavaram",
  },
  {
    value: "Polichalur",
    label: "Polichalur",
  },
  {
    value: "Pattaravakkam",
    label: "Pattaravakkam",
  },
  {
    value: "Kattivakkam",
    label: "Kattivakkam",
  },
  {
    value: "Chrompet",
    label: "Chrompet",
  },
  {
    value: "Minjur",
    label: "Minjur",
  },
  {
    value: "Neelankarai",
    label: "Neelankarai",
  },
  {
    value: "Abhiramapuram",
    label: "Abhiramapuram",
  },
  {
    value: "Chepauk",
    label: "Chepauk",
  },
  {
    value: "Tiruppur",
    label: "Tiruppur",
  },
  {
    value: "Tirunelveli",
    label: "Tirunelveli",
  },
  {
    value: "Thoothukudi",
    label: "Thoothukudi",
  },
  {
    value: "Dindigul",
    label: "Dindigul",
  },
  {
    value: "Thanjavur",
    label: "Thanjavur",
  },
  {
    value: "Sivakasi",
    label: "Sivakasi",
  },
  {
    value: "Karur",
    label: "Karur",
  },
  {
    value: "Hosur",
    label: "Hosur",
  },
  {
    value: "Nagercoil",
    label: "Nagercoil",
  },
  {
    value: "Kanchipuram",
    label: "Kanchipuram",
  },
  {
    value: "Namakkal",
    label: "Namakkal",
  },
  {
    value: "Sivaganga",
    label: "Sivaganga",
  },
  {
    value: "Cuddalore",
    label: "Cuddalore",
  },
  {
    value: "Kumbakonam",
    label: "Kumbakonam",
  },
  {
    value: "Tiruvannamalai",
    label: "Tiruvannamalai",
  },
  {
    value: "Rajapalayam",
    label: "Rajapalayam",
  },
  {
    value: "Gudiyatham",
    label: "Gudiyatham",
  },
  {
    value: "Pudukkottai",
    label: "Pudukkottai",
  },
  {
    value: "Vaniyambadi",
    label: "Vaniyambadi",
  },
  {
    value: "Tirupathur",
    label: "Tirupathur",
  },
  {
    value: "Ambur",
    label: "Ambur",
  },
  {
    value: "Hyderabad",
    label: "Hyderabad",
  },
  {
    value: "Warangal",
    label: "Warangal",
  },
  {
    value: "Khammam",
    label: "Khammam",
  },
  {
    value: "Karimnagar",
    label: "Karimnagar",
  },
  {
    value: "Nizamabad",
    label: "Nizamabad",
  },
  {
    value: "Adilabad",
    label: "Adilabad",
  },
  {
    value: "Secunderabad",
    label: "Secunderabad",
  },
  {
    value: "Nalgonda",
    label: "Nalgonda",
  },
  {
    value: "Suryapet",
    label: "Suryapet",
  },
  {
    value: "Ramagundam",
    label: "Ramagundam",
  },
  {
    value: "Jagtial",
    label: "Jagtial",
  },
  {
    value: "Mahbubnagar",
    label: "Mahbubnagar",
  },
  {
    value: "Miryalaguda",
    label: "Miryalaguda",
  },
  {
    value: "Siddipet",
    label: "Siddipet",
  },
  {
    value: "Uppal",
    label: "Uppal",
  },
  {
    value: "Madhapur",
    label: "Madhapur",
  },
  {
    value: "Banjara Hills",
    label: "Banjara Hills",
  },
  {
    value: "Jubilee Hills",
    label: "Jubilee Hills",
  },
  {
    value: "HITEC City",
    label: "HITEC City",
  },
  {
    value: "Abids",
    label: "Abids",
  },
  {
    value: "Miyapur",
    label: "Miyapur",
  },
  {
    value: "Himayatnagar",
    label: "Himayatnagar",
  },
  {
    value: "SR Nagar",
    label: "SR Nagar",
  },
  {
    value: "Kukatpally",
    label: "Kukatpally",
  },
  {
    value: "Serilingampally",
    label: "Serilingampally",
  },
  {
    value: "Dilsukhnagar",
    label: "Dilsukhnagar",
  },
  {
    value: "Nallagandla",
    label: "Nallagandla",
  },
  {
    value: "Chandra Nagar",
    label: "Chandra Nagar",
  },
  {
    value: "Ameerpet",
    label: "Ameerpet",
  },
  {
    value: "Begumpet",
    label: "Begumpet",
  },
  {
    value: "Somajiguda",
    label: "Somajiguda",
  },
  {
    value: "Gachibowli",
    label: "Gachibowli",
  },
  {
    value: "Manikonda",
    label: "Manikonda",
  },
  {
    value: "Kondapur",
    label: "Kondapur",
  },
  {
    value: "Hyderguda",
    label: "Hyderguda",
  },
  {
    value: "Agra",
    label: "Agra",
  },
  {
    value: "Ghaziabad",
    label: "Ghaziabad",
  },
  {
    value: "Gorakhpur",
    label: "Gorakhpur",
  },
  {
    value: "Kanpur",
    label: "Kanpur",
  },
  {
    value: "Lucknow",
    label: "Lucknow",
  },
  {
    value: "Meerut",
    label: "Meerut",
  },
  {
    value: "Noida",
    label: "Noida",
  },
  {
    value: "Varanasi",
    label: "Varanasi",
  },
  {
    value: "Prayagraj",
    label: "Prayagraj",
  },
  {
    value: "Bareilly",
    label: "Bareilly",
  },
  {
    value: "Aligarh",
    label: "Aligarh",
  },
  {
    value: "Moradabad",
    label: "Moradabad",
  },
  {
    value: "Saharanpur",
    label: "Saharanpur",
  },
  {
    value: "Faizabad",
    label: "Faizabad",
  },
  {
    value: "Firozabad",
    label: "Firozabad",
  },
  {
    value: "Jhansi",
    label: "Jhansi",
  },
  {
    value: "Muzaffarnagar",
    label: "Muzaffarnagar",
  },
  {
    value: "Mathura",
    label: "Mathura",
  },
  {
    value: "Budaun",
    label: "Budaun",
  },
  {
    value: "Rampur",
    label: "Rampur",
  },
  {
    value: "Shahjahanpur",
    label: "Shahjahanpur",
  },
  {
    value: "Farrukhabad",
    label: "Farrukhabad",
  },
  {
    value: "Ayodhya",
    label: "Ayodhya",
  },
  {
    value: "Mau",
    label: "Mau",
  },
  {
    value: "Hapur",
    label: "Hapur",
  },
  {
    value: "Etawah",
    label: "Etawah",
  },
  {
    value: "Mirzapur",
    label: "Mirzapur",
  },
  {
    value: "Bulandshahr",
    label: "Bulandshahr",
  },
  {
    value: "Sambhal",
    label: "Sambhal",
  },
  {
    value: "Amroha",
    label: "Amroha",
  },
  {
    value: "Hardoi",
    label: "Hardoi",
  },
  {
    value: "Fatehpur",
    label: "Fatehpur",
  },
  {
    value: "Raebareli",
    label: "Raebareli",
  },
  {
    value: "Orai",
    label: "Orai",
  },
  {
    value: "Jalaun",
    label: "Jalaun",
  },
  {
    value: "Sitapur",
    label: "Sitapur",
  },
  {
    value: "Bahraich",
    label: "Bahraich",
  },
  {
    value: "Modinagar",
    label: "Modinagar",
  },
  {
    value: "Unnao",
    label: "Unnao",
  },
  {
    value: "Jaunpur",
    label: "Jaunpur",
  },
  {
    value: "Lakhimpur Kheri",
    label: "Lakhimpur Kheri",
  },
  {
    value: "Hathras",
    label: "Hathras",
  },
  {
    value: "Banda",
    label: "Banda",
  },
  {
    value: "Pilibhit",
    label: "Pilibhit",
  },
  {
    value: "Mughalsarai",
    label: "Mughalsarai",
  },
  {
    value: "Chandauli",
    label: "Chandauli",
  },
  {
    value: "Barabanki",
    label: "Barabanki",
  },
  {
    value: "Khurja",
    label: "Khurja",
  },
  {
    value: "Gonda",
    label: "Gonda",
  },
  {
    value: "Mainpuri",
    label: "Mainpuri",
  },
  {
    value: "Lalitpur",
    label: "Lalitpur",
  },
  {
    value: "Etah",
    label: "Etah",
  },
  {
    value: "Deoria",
    label: "Deoria",
  },
  {
    value: "Ujhani",
    label: "Ujhani",
  },
  {
    value: "Ghazipur",
    label: "Ghazipur",
  },
  {
    value: "Sultanpur",
    label: "Sultanpur",
  },
  {
    value: "Azamgarh",
    label: "Azamgarh",
  },
  {
    value: "Bijnor",
    label: "Bijnor",
  },
  {
    value: "Basti",
    label: "Basti",
  },
  {
    value: "Chandausi",
    label: "Chandausi",
  },
  {
    value: "Akbarpur",
    label: "Akbarpur",
  },
  {
    value: "Ambedkar Nagar",
    label: "Ambedkar Nagar",
  },
  {
    value: "Ballia",
    label: "Ballia",
  },
  {
    value: "Tanda",
    label: "Tanda",
  },
  {
    value: "Greater Noida",
    label: "Greater Noida",
  },
  {
    value: "Shikohabad",
    label: "Shikohabad",
  },
  {
    value: "Shamli",
    label: "Shamli",
  },
  {
    value: "Kasganj",
    label: "Kasganj",
  },
  {
    value: "Dehradun",
    label: "Dehradun",
  },
  {
    value: "Haridwar",
    label: "Haridwar",
  },
  {
    value: "Roorkee",
    label: "Roorkee",
  },
  {
    value: "Nainital",
    label: "Nainital",
  },
  {
    value: "Kathgodam",
    label: "Kathgodam",
  },
  {
    value: "Rudrapur",
    label: "Rudrapur",
  },
  {
    value: "Kashipur",
    label: "Kashipur",
  },
  {
    value: "Rishikesh",
    label: "Rishikesh",
  },
  {
    value: "Kolkata",
    label: "Kolkata",
  },
  {
    value: "Howrah",
    label: "Howrah",
  },
  {
    value: "Salt Lake",
    label: "Salt Lake",
  },
  {
    value: "Sealdah",
    label: "Sealdah",
  },
  {
    value: "Dum Dum",
    label: "Dum Dum",
  },
  {
    value: "Newtown",
    label: "Newtown",
  },
  {
    value: "Dharmatala",
    label: "Dharmatala",
  },
  {
    value: "Park Street",
    label: "Park Street",
  },
  {
    value: "Ballygunge",
    label: "Ballygunge",
  },
  {
    value: "Behala",
    label: "Behala",
  },
  {
    value: "Belghoria",
    label: "Belghoria",
  },
  {
    value: "Budge Budge",
    label: "Budge Budge",
  },
  {
    value: "Lake Town",
    label: "Lake Town",
  },
  {
    value: "Phool Bagan",
    label: "Phool Bagan",
  },
  {
    value: "VIP Bazar",
    label: "VIP Bazar",
  },
  {
    value: "Khidirpur",
    label: "Khidirpur",
  },
  {
    value: "Bidhan Nagar",
    label: "Bidhan Nagar",
  },
  {
    value: "Tagore Park",
    label: "Tagore Park",
  },
  {
    value: "Asansol",
    label: "Asansol",
  },
  {
    value: "Siliguri",
    label: "Siliguri",
  },
  {
    value: "Durgapur",
    label: "Durgapur",
  },
  {
    value: "Bardhaman",
    label: "Bardhaman",
  },
  {
    value: "Baharampur",
    label: "Baharampur",
  },
  {
    value: "Habra",
    label: "Habra",
  },
  {
    value: "Kharagpur",
    label: "Kharagpur",
  },
  {
    value: "Shantipur",
    label: "Shantipur",
  },
  {
    value: "Dankuni",
    label: "Dankuni",
  },
  {
    value: "Dhulian",
    label: "Dhulian",
  },
  {
    value: "Ranaghat",
    label: "Ranaghat",
  },
  {
    value: "Haldia",
    label: "Haldia",
  },
  {
    value: "Raiganj",
    label: "Raiganj",
  },
  {
    value: "Garia",
    label: "Garia",
  },
  {
    value: "Jadavpur",
    label: "Jadavpur",
  },
  {
    value: "Kasba",
    label: "Kasba",
  },
  {
    value: "Krishnapur",
    label: "Krishnapur",
  },
  {
    value: "New Alipore",
    label: "New Alipore",
  },
  {
    value: "Rajarhat",
    label: "Rajarhat",
  },
  {
    value: "Tollygunge",
    label: "Tollygunge",
  },
  {
    value: "Bara Bazar",
    label: "Bara Bazar",
  },
  {
    value: "Panihati",
    label: "Panihati",
  },
  {
    value: "AJC Boss Road",
    label: "AJC Boss Road",
  },
  {
    value: "Tangra",
    label: "Tangra",
  },
  {
    value: "New Market",
    label: "New Market",
  },
  {
    value: "Alipore",
    label: "Alipore",
  },
  {
    value: "Baguiati",
    label: "Baguiati",
  },
  {
    value: "Chinar Park",
    label: "Chinar Park",
  },
  {
    value: "Cossipore",
    label: "Cossipore",
  },
  {
    value: "Belgachia",
    label: "Belgachia",
  },
  {
    value: "Dhakuria",
    label: "Dhakuria",
  },
  {
    value: "Maheshtala",
    label: "Maheshtala",
  },
  {
    value: "Khardah",
    label: "Khardah",
  },
  {
    value: "Barasat",
    label: "Barasat",
  },
  {
    value: "Baruipur",
    label: "Baruipur",
  },
  {
    value: "Barrackpore",
    label: "Barrackpore",
  },
  {
    value: "Bansdroni",
    label: "Bansdroni",
  },
  {
    value: "Malda",
    label: "Malda",
  },
  {
    value: "Murshidabad",
    label: "Murshidabad",
  },
  {
    value: "Nadia",
    label: "Nadia",
  },
  {
    value: "Hooghly",
    label: "Hooghly",
  },
  {
    value: "Krishnanagar",
    label: "Krishnanagar",
  },
  {
    value: "Medinipur",
    label: "Medinipur",
  },
  {
    value: "Jalpaiguri",
    label: "Jalpaiguri",
  },
  {
    value: "Balurghat",
    label: "Balurghat",
  },
  {
    value: "Basirhat",
    label: "Basirhat",
  },
  {
    value: "Bankura",
    label: "Bankura",
  },
  {
    value: "Chakdaha",
    label: "Chakdaha",
  },
  {
    value: "Darjeeling",
    label: "Darjeeling",
  },
  {
    value: "Purulia",
    label: "Purulia",
  },
  {
    value: "Jangipur",
    label: "Jangipur",
  },
  {
    value: "Bangaon",
    label: "Bangaon",
  },
  {
    value: "Cooch Behar",
    label: "Cooch Behar",
  },
  {
    value: "North 24 Parganas",
    label: "North 24 Parganas",
  },
  {
    value: "South 24 Parganas",
    label: "South 24 Parganas",
  },
  {
    value: "Goa",
    label: "Goa",
  },
  {
    value: "Mormugao",
    label: "Mormugao",
  },
  {
    value: "Ponda",
    label: "Ponda",
  },
  {
    value: "Bicholim",
    label: "Bicholim",
  },
  {
    value: "Canacona",
    label: "Canacona",
  },
  {
    value: "Cuncolim",
    label: "Cuncolim",
  },
  {
    value: "Curchorem",
    label: "Curchorem",
  },
  {
    value: "Mapusa",
    label: "Mapusa",
  },
  {
    value: "Margao",
    label: "Margao",
  },
  {
    value: "Panaji",
    label: "Panaji",
  },
  {
    value: "Pernem",
    label: "Pernem",
  },
  {
    value: "Quepem",
    label: "Quepem",
  },
  {
    value: "Sanguem",
    label: "Sanguem",
  },
  {
    value: "Sanquelim",
    label: "Sanquelim",
  },
  {
    value: "Valpoi",
    label: "Valpoi",
  },
  {
    value: "Morjim Beach",
    label: "Morjim Beach",
  },
  {
    value: "Baga Beach",
    label: "Baga Beach",
  },
  {
    value: "Candolim Beach",
    label: "Candolim Beach",
  },
  {
    value: "Calangute Beach",
    label: "Calangute Beach",
  },
  {
    value: "Sinquerim Beach",
    label: "Sinquerim Beach",
  },
  {
    value: "Arossim Beach",
    label: "Arossim Beach",
  },
  {
    value: "Benaulim Beach",
    label: "Benaulim Beach",
  },
  {
    value: "Varca Beach",
    label: "Varca Beach",
  },
  {
    value: "Mobor Beach",
    label: "Mobor Beach",
  },
  {
    value: "Colva Beach",
    label: "Colva Beach",
  },
  {
    value: "Palolem Beach",
    label: "Palolem Beach",
  },
  {
    value: "Cupa",
    label: "Cupa",
  },
  {
    value: "Jammu",
    label: "Jammu",
  },
  {
    value: "Kashmir",
    label: "Kashmir",
  },
  {
    value: "Shimla",
    label: "Shimla",
  },
  {
    value: "Solan",
    label: "Solan",
  },
  {
    value: "Dharamshala",
    label: "Dharamshala",
  },
  {
    value: "Mandi",
    label: "Mandi",
  },
  {
    value: "Chamba",
    label: "Chamba",
  },
  {
    value: "Kullu",
    label: "Kullu",
  },
  {
    value: "Kangra",
    label: "Kangra",
  },
  {
    value: "Hamirpur",
    label: "Hamirpur",
  },
  {
    value: "Palampur",
    label: "Palampur",
  },
  {
    value: "Una",
    label: "Una",
  },
  {
    value: "Shimla",
    label: "Shimla",
  },
  {
    value: "Solan",
    label: "Solan",
  },
  {
    value: "Dharamshala",
    label: "Dharamshala",
  },
  {
    value: "Mandi",
    label: "Mandi",
  },
  {
    value: "Chamba",
    label: "Chamba",
  },
  {
    value: "Kullu",
    label: "Kullu",
  },
  {
    value: "Kangra",
    label: "Kangra",
  },
  {
    value: "Hamirpur",
    label: "Hamirpur",
  },
  {
    value: "Palampur",
    label: "Palampur",
  },
  {
    value: "Una",
    label: "Una",
  },
  {
    value: "Tawang",
    label: "Tawang",
  },
  {
    value: "Itanagar",
    label: "Itanagar",
  },
  {
    value: "Ziro",
    label: "Ziro",
  },
  {
    value: "Pasighat",
    label: "Pasighat",
  },
  {
    value: "Bishnupur",
    label: "Bishnupur",
  },
  {
    value: "Imphal",
    label: "Imphal",
  },
  {
    value: "Shillong",
    label: "Shillong",
  },
  {
    value: "Aizawl",
    label: "Aizawl",
  },
  {
    value: "Gangtok",
    label: "Gangtok",
  },
  {
    value: "Mangan",
    label: "Mangan",
  },
  {
    value: "Namchi",
    label: "Namchi",
  },
  {
    value: "Agartala",
    label: "Agartala",
  },
  {
    value: "Dharmanagar",
    label: "Dharmanagar",
  },
  {
    value: "Kohima",
    label: "Kohima",
  },
  {
    value: "Balangir",
    label: "Balangir",
  },
  {
    value: "Balasore",
    label: "Balasore",
  },
  {
    value: "Barbil",
    label: "Barbil",
  },
  {
    value: "Berhampur",
    label: "Berhampur",
  },
  {
    value: "Bhadrak",
    label: "Bhadrak",
  },
  {
    value: "Bhawanipatna",
    label: "Bhawanipatna",
  },
  {
    value: "Burla",
    label: "Burla",
  },
  {
    value: "Cuttack",
    label: "Cuttack",
  },
  {
    value: "Dhenkanal",
    label: "Dhenkanal",
  },
  {
    value: "Jeypore",
    label: "Jeypore",
  },
  {
    value: "Jharsuguda",
    label: "Jharsuguda",
  },
  {
    value: "Joda",
    label: "Joda",
  },
  {
    value: "Kalahandi",
    label: "Kalahandi",
  },
  {
    value: "Puri",
    label: "Puri",
  },
  {
    value: "Rourkela",
    label: "Rourkela",
  },
  {
    value: "Sambalpur",
    label: "Sambalpur",
  },
  {
    value: "Talcher",
    label: "Talcher",
  },
  {
    value: "Port Blair",
    label: "Port Blair",
  },
  {
    value: "Anantnag",
    label: "Anantnag",
  },
  {
    value: "Baramulla",
    label: "Baramulla",
  },
  {
    value: "Gulmarg",
    label: "Gulmarg",
  },
  {
    value: "Pahalgam",
    label: "Pahalgam",
  },
  {
    value: "Sonamarg",
    label: "Sonamarg",
  },
  {
    value: "Srinagar",
    label: "Srinagar",
  },
  {
    value: "Leh",
    label: "Leh",
  },
  {
    value: "Kavaratti",
    label: "Kavaratti",
  },
  {
    value: "Pondicherry",
    label: "Pondicherry",
  },
  {
    value: "Adambakkam",
    label: "Adambakkam",
  },
  {
    value: "Alandur",
    label: "Alandur",
  },
  {
    value: "Alapakkam",
    label: "Alapakkam",
  },
  {
    value: "Aminjikarai",
    label: "Aminjikarai",
  },
  {
    value: "Arumbakkam",
    label: "Arumbakkam",
  },
  {
    value: "Ashok Nagar",
    label: "Ashok Nagar",
  },
  {
    value: "Avadi",
    label: "Avadi",
  },
  {
    value: "Basin Bridge",
    label: "Basin Bridge",
  },
  {
    value: "Chetput",
    label: "Chetput",
  },
  {
    value: "Chintadripet",
    label: "Chintadripet",
  },
  {
    value: "Chitlapakkam",
    label: "Chitlapakkam",
  },
  {
    value: "Egmore",
    label: "Egmore",
  },
  {
    value: "Ekkaduthangal",
    label: "Ekkaduthangal",
  },
  {
    value: "Ennore",
    label: "Ennore",
  },
  {
    value: "George Town",
    label: "George Town",
  },
  {
    value: "Guindy",
    label: "Guindy",
  },
  {
    value: "Gerugambakkam",
    label: "Gerugambakkam",
  },
  {
    value: "K K Nagar",
    label: "K K Nagar",
  },
  {
    value: "Keelkattalai",
    label: "Keelkattalai",
  },
  {
    value: "Kilpauk",
    label: "Kilpauk",
  },
  {
    value: "Kodungaiyur",
    label: "Kodungaiyur",
  },
  {
    value: "Korattur",
    label: "Korattur",
  },
  {
    value: "Kottivakkam",
    label: "Kottivakkam",
  },
  {
    value: "Kotturpuram",
    label: "Kotturpuram",
  },
  {
    value: "Kottur",
    label: "Kottur",
  },
  {
    value: "Kundrathur",
    label: "Kundrathur",
  },
  {
    value: "Madambakkam",
    label: "Madambakkam",
  },
  {
    value: "Maduravoyal",
    label: "Maduravoyal",
  },
  {
    value: "Mangadu",
    label: "Mangadu",
  },
  {
    value: "Medavakkam",
    label: "Medavakkam",
  },
  {
    value: "MGR Nagar",
    label: "MGR Nagar",
  },
  {
    value: "Moolakadai",
    label: "Moolakadai",
  },
  {
    value: "Mugalivakkam",
    label: "Mugalivakkam",
  },
  {
    value: "Mudichur",
    label: "Mudichur",
  },
  {
    value: "Mylapore",
    label: "Mylapore",
  },
  {
    value: "Nandanam",
    label: "Nandanam",
  },
  {
    value: "Nesapakkam",
    label: "Nesapakkam",
  },
  {
    value: "Otteri",
    label: "Otteri",
  },
  {
    value: "Pakkam",
    label: "Pakkam",
  },
  {
    value: "Pallavaram",
    label: "Pallavaram",
  },
  {
    value: "Pallikaranai",
    label: "Pallikaranai",
  },
  {
    value: "Park Town",
    label: "Park Town",
  },
  {
    value: "Pattabiram",
    label: "Pattabiram",
  },
  {
    value: "Perambur",
    label: "Perambur",
  },
  {
    value: "Perumbakkam",
    label: "Perumbakkam",
  },
  {
    value: "Perungudi",
    label: "Perungudi",
  },
  {
    value: "Poonamallee",
    label: "Poonamallee",
  },
  {
    value: "Red Hills",
    label: "Red Hills",
  },
  {
    value: "Royapuram",
    label: "Royapuram",
  },
  {
    value: "Saidapet",
    label: "Saidapet",
  },
  {
    value: "Saligramam",
    label: "Saligramam",
  },
  {
    value: "Selaiyur",
    label: "Selaiyur",
  },
  {
    value: "Sholinganallur",
    label: "Sholinganallur",
  },
  {
    value: "Sowcarpet",
    label: "Sowcarpet",
  },
  {
    value: "Taramani",
    label: "Taramani",
  },
  {
    value: "Thirumangalam",
    label: "Thirumangalam",
  },
  {
    value: "Thirumullaivoyal",
    label: "Thirumullaivoyal",
  },
  {
    value: "Tiruvottiyur",
    label: "Tiruvottiyur",
  },
  {
    value: "Thoraipakkam",
    label: "Thoraipakkam",
  },
  {
    value: "Tondiarpet",
    label: "Tondiarpet",
  },
  {
    value: "Vandalur",
    label: "Vandalur",
  },
  {
    value: "Villivakkam",
    label: "Villivakkam",
  },
  {
    value: "Virugambakkam",
    label: "Virugambakkam",
  },
  {
    value: "Vyasarpadi",
    label: "Vyasarpadi",
  },
  {
    value: "Washermanpet",
    label: "Washermanpet",
  },
  {
    value: "West Mambalam",
    label: "West Mambalam",
  },
  {
    value: "Domlur",
    label: "Domlur",
  },
  {
    value: "Rajajinagar",
    label: "Rajajinagar",
  },
  {
    value: "Malleswaram",
    label: "Malleswaram",
  },
  {
    value: "Sadashivanagar",
    label: "Sadashivanagar",
  },
  {
    value: "Seshadripuram",
    label: "Seshadripuram",
  },
  {
    value: "Shivajinagar",
    label: "Shivajinagar",
  },
  {
    value: "Ulsoor",
    label: "Ulsoor",
  },
  {
    value: "Vasanth Nagar",
    label: "Vasanth Nagar",
  },
  {
    value: "Bellandur",
    label: "Bellandur",
  },
  {
    value: "KR Puram",
    label: "KR Puram",
  },
  {
    value: "Mahadevapura",
    label: "Mahadevapura",
  },
  {
    value: "Marathahalli",
    label: "Marathahalli",
  },
  {
    value: "Banaswadi",
    label: "Banaswadi",
  },
  {
    value: "Horamavu",
    label: "Horamavu",
  },
  {
    value: "Kalyan Nagar",
    label: "Kalyan Nagar",
  },
  {
    value: "Kammanahalli",
    label: "Kammanahalli",
  },
  {
    value: "Lingarajapuram",
    label: "Lingarajapuram",
  },
  {
    value: "Ramamurthy Nagar",
    label: "Ramamurthy Nagar",
  },
  {
    value: "Hebbal",
    label: "Hebbal",
  },
  {
    value: "Jalahalli",
    label: "Jalahalli",
  },
  {
    value: "Mathikere",
    label: "Mathikere",
  },
  {
    value: "Peenya",
    label: "Peenya",
  },
  {
    value: "RT Nagar",
    label: "RT Nagar",
  },
  {
    value: "Vidyaranyapura",
    label: "Vidyaranyapura",
  },
  {
    value: "Yelahanka",
    label: "Yelahanka",
  },
  {
    value: "Yeshwanthpur",
    label: "Yeshwanthpur",
  },
  {
    value: "Bommanahalli",
    label: "Bommanahalli",
  },
  {
    value: "Bommasandra",
    label: "Bommasandra",
  },
  {
    value: "BTM Layout",
    label: "BTM Layout",
  },
  {
    value: "Electronic City",
    label: "Electronic City",
  },
  {
    value: "HSR",
    label: "HSR",
  },
  {
    value: "Madiwala",
    label: "Madiwala",
  },
  {
    value: "Banashankari",
    label: "Banashankari",
  },
  {
    value: "Basavanagudi",
    label: "Basavanagudi",
  },
  {
    value: "Girinagar",
    label: "Girinagar",
  },
  {
    value: "Kumaraswamy Layout",
    label: "Kumaraswamy Layout",
  },
  {
    value: "Uttarahalli",
    label: "Uttarahalli",
  },
  {
    value: "Arekere",
    label: "Arekere",
  },
  {
    value: "Gottigere",
    label: "Gottigere",
  },
  {
    value: "Hulimavu",
    label: "Hulimavu",
  },
  {
    value: "Basaveshwara Nagar",
    label: "Basaveshwara Nagar",
  },
  {
    value: "Kamakshipalya",
    label: "Kamakshipalya",
  },
  {
    value: "Kengeri",
    label: "Kengeri",
  },
  {
    value: "Nagarbhavi",
    label: "Nagarbhavi",
  },
  {
    value: "Nandini Layout",
    label: "Nandini Layout",
  },
  {
    value: "Nayandahalli",
    label: "Nayandahalli",
  },
  {
    value: "Rajarajeshwari Nagar",
    label: "Rajarajeshwari Nagar",
  },
  {
    value: "Vijayanagar",
    label: "Vijayanagar",
  },
  {
    value: "Bibvewadi",
    label: "Bibvewadi",
  },
  {
    value: "Pirangut",
    label: "Pirangut",
  },
  {
    value: "Shivane",
    label: "Shivane",
  },
  {
    value: "Warje",
    label: "Warje",
  },
  {
    value: "Bhosari",
    label: "Bhosari",
  },
  {
    value: "Chakan",
    label: "Chakan",
  },
  {
    value: "Chikhli",
    label: "Chikhli",
  },
  {
    value: "Dehu Road",
    label: "Dehu Road",
  },
  {
    value: "Dighi",
    label: "Dighi",
  },
  {
    value: "Saudagar",
    label: "Saudagar",
  },
  {
    value: "Mira Bhayandar",
    label: "Mira Bhayandar",
  },
  {
    value: "Kandivali",
    label: "Kandivali",
  },
  {
    value: "Parel",
    label: "Parel",
  },
  {
    value: "Amboli",
    label: "Amboli",
  },
  {
    value: "Chakala",
    label: "Chakala",
  },
  {
    value: "Lokhandwala",
    label: "Lokhandwala",
  },
  {
    value: "Dharavi",
    label: "Dharavi",
  },
  {
    value: "Khairatabad",
    label: "Khairatabad",
  },
  {
    value: "Amberpet",
    label: "Amberpet",
  },
  {
    value: "Nampally",
    label: "Nampally",
  },
  {
    value: "Patancheru",
    label: "Patancheru",
  },
  {
    value: "Quthbullapur",
    label: "Quthbullapur",
  },
  {
    value: "Kompally",
    label: "Kompally",
  },
  {
    value: "Alwal",
    label: "Alwal",
  },
  {
    value: "Malkajgiri",
    label: "Malkajgiri",
  },
  {
    value: "Kapra",
    label: "Kapra",
  },
  {
    value: "Uppal Kalan",
    label: "Uppal Kalan",
  },
  {
    value: "Ghatkesar",
    label: "Ghatkesar",
  },
  {
    value: "LB Nagar",
    label: "LB Nagar",
  },
  {
    value: "Saroornagar",
    label: "Saroornagar",
  },
  {
    value: "Hayathnagar",
    label: "Hayathnagar",
  },
  {
    value: "Shamshabad",
    label: "Shamshabad",
  },
  {
    value: "Baranagar",
    label: "Baranagar",
  },
  {
    value: "Bhatpara",
    label: "Bhatpara",
  },
  {
    value: "Halisahar",
    label: "Halisahar",
  },
  {
    value: "Kamarhati",
    label: "Kamarhati",
  },
  {
    value: "Kanchrapara",
    label: "Kanchrapara",
  },
  {
    value: "Madhyamgram",
    label: "Madhyamgram",
  },
  {
    value: "Naihati",
    label: "Naihati",
  },
  {
    value: "Titagarh",
    label: "Titagarh",
  },
  {
    value: "Kalyani",
    label: "Kalyani",
  },
  {
    value: "Uluberia",
    label: "Uluberia",
  },
  {
    value: "Baidyabati",
    label: "Baidyabati",
  },
  {
    value: "Bhadreswar",
    label: "Bhadreswar",
  },
  {
    value: "Bansberia",
    label: "Bansberia",
  },
  {
    value: "Champdani",
    label: "Champdani",
  },
  {
    value: "Konnagar",
    label: "Konnagar",
  },
  {
    value: "Rishra",
    label: "Rishra",
  },
  {
    value: "Uttarpara",
    label: "Uttarpara",
  },
  {
    value: "Bareja",
    label: "Bareja",
  },
  {
    value: "Sanand",
    label: "Sanand",
  },
  {
    value: "Sarkhej",
    label: "Sarkhej",
  },
  {
    value: "Shahpur",
    label: "Shahpur",
  },
  {
    value: "Vastrapur",
    label: "Vastrapur",
  },
  {
    value: "Viramgam",
    label: "Viramgam",
  },
  {
    value: "Bardoli",
    label: "Bardoli",
  },
  {
    value: "Kamrej",
    label: "Kamrej",
  },
  {
    value: "Amroli",
    label: "Amroli",
  },
  {
    value: "Kosamba",
    label: "Kosamba",
  },
  {
    value: "Salabatpura",
    label: "Salabatpura",
  },
  {
    value: "Rander",
    label: "Rander",
  },
  {
    value: "Utran",
    label: "Utran",
  },
  {
    value: "Airoli",
    label: "Airoli",
  },
  {
    value: "Mandvi",
    label: "Mandvi",
  },
  {
    value: "Ballard Estate",
    label: "Ballard Estate",
  },
  {
    value: "Belapurpada",
    label: "Belapurpada",
  },
  {
    value: "Cumballa Hill",
    label: "Cumballa Hill",
  },
  {
    value: "Ghodapdeo",
    label: "Ghodapdeo",
  },
  {
    value: "Girgaum",
    label: "Girgaum",
  },
  {
    value: "Kalba Devi",
    label: "Kalba Devi",
  },
  {
    value: "Kalva",
    label: "Kalva",
  },
  {
    value: "Khetwadi",
    label: "Khetwadi",
  },
  {
    value: "Kolshet",
    label: "Kolshet",
  },
  {
    value: "Kopar Khairane",
    label: "Kopar Khairane",
  },
  {
    value: "Madh",
    label: "Madh",
  },
  {
    value: "Mahalakshmi",
    label: "Mahalakshmi",
  },
  {
    value: "Mira Road",
    label: "Mira Road",
  },
  {
    value: "Vashi",
    label: "Vashi",
  },
  {
    value: "Yashodham",
    label: "Yashodham",
  },
  {
    value: "Bani Park",
    label: "Bani Park",
  },
  {
    value: "Sanganer",
    label: "Sanganer",
  },
  {
    value: "Batwa",
    label: "Batwa",
  },
  {
    value: "Sabarmati",
    label: "Sabarmati",
  },
  {
    value: "Naroda",
    label: "Naroda",
  },
  {
    value: "Dholka",
    label: "Dholka",
  },
  {
    value: "Kotharia",
    label: "Kotharia",
  },
  {
    value: "Gorwa",
    label: "Gorwa",
  },
  {
    value: "Navin New Sama",
    label: "Navin New Sama",
  },
  {
    value: "Anantapura",
    label: "Anantapura",
  },
  {
    value: "Chandapura",
    label: "Chandapura",
  },
  {
    value: "Cox Town",
    label: "Cox Town",
  },
  {
    value: "Ejipura",
    label: "Ejipura",
  },
  {
    value: "Hoysala Nagar",
    label: "Hoysala Nagar",
  },
  {
    value: "Indira Nagar",
    label: "Indira Nagar",
  },
  {
    value: "Jarganahalli",
    label: "Jarganahalli",
  },
  {
    value: "Jayadeva",
    label: "Jayadeva",
  },
  {
    value: "Kalkere",
    label: "Kalkere",
  },
  {
    value: "Kasturba Road",
    label: "Kasturba Road",
  },
  {
    value: "Madivala",
    label: "Madivala",
  },
  {
    value: "Mamulpet",
    label: "Mamulpet",
  },
  {
    value: "Mariyappanapalya",
    label: "Mariyappanapalya",
  },
  {
    value: "Richmond Town",
    label: "Richmond Town",
  },
  {
    value: "Sultan Palya",
    label: "Sultan Palya",
  },
  {
    value: "Vijay Nagar",
    label: "Vijay Nagar",
  },
  {
    value: "Wilson Garden",
    label: "Wilson Garden",
  },
  {
    value: "Indirapuram",
    label: "Indirapuram",
  },
];
const state = [
  {
    slug: "all-regions",
    name: "All Regions",
  },
  {
    slug: "delhi-region",
    name: "Delhi",
  },
  {
    slug: "andhra-pradesh",
    name: "Andhra Pradesh",
  },
  {
    slug: "assam",
    name: "Assam",
  },
  {
    slug: "bihar",
    name: "Bihar",
  },
  {
    slug: "chandigarh-region",
    name: "Chandigarh",
  },
  {
    slug: "chhattisgarh",
    name: "Chhattisgarh",
  },
  {
    slug: "dadra-nagar-haveli",
    name: "Dadra and Nagar Haveli",
  },
  {
    slug: "gujarat",
    name: "Gujarat",
  },
  {
    slug: "haryana",
    name: "Haryana",
  },
  {
    slug: "jharkhand",
    name: "Jharkhand",
  },
  {
    slug: "karnataka",
    name: "Karnataka",
  },
  {
    slug: "kerala-region",
    name: "Kerala",
  },
  {
    slug: "madhya-pradesh",
    name: "Madhya Pradesh",
  },
  {
    slug: "maharashtra",
    name: "Maharashtra",
  },
  {
    slug: "nagaland",
    name: "Nagaland",
  },
  {
    slug: "odisha",
    name: "Odisha",
  },
  {
    slug: "punjab",
    name: "Punjab",
  },
  {
    slug: "rajasthan",
    name: "Rajasthan",
  },
  {
    slug: "tamil-nadu",
    name: "Tamil Nadu",
  },
  {
    slug: "telangana",
    name: "Telangana",
  },
  {
    slug: "uttar-pradesh",
    name: "Uttar Pradesh",
  },
  {
    slug: "uttarakhand",
    name: "Uttarakhand",
  },
  {
    slug: "west-bengal",
    name: "West Bengal",
  },
  {
    slug: "goa-region",
    name: "Goa",
  },
  {
    slug: "jammu-kashmir",
    name: "Jammu and Kashmir",
  },
  {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
  },
  {
    slug: "arunachal-pradesh",
    name: "Arunachal Pradesh",
  },
  {
    slug: "manipur",
    name: "Manipur",
  },
  {
    slug: "meghalaya",
    name: "Meghalaya",
  },
  {
    slug: "mizoram",
    name: "Mizoram",
  },
  {
    slug: "sikkim",
    name: "Sikkim",
  },
  {
    slug: "tripura",
    name: "Tripura",
  },
  {
    slug: "andaman-and-nicobar-islands",
    name: "Andaman and Nicobar Islands",
  },
  {
    slug: "ladakh",
    name: "Ladakh",
  },
  {
    slug: "lakshadweep",
    name: "Lakshadweep",
  },
  {
    slug: "pondicherry-region",
    name: "Pondicherry",
  },
];

const settings = {
  city: city,
  state: state,
};
module.exports = settings;
