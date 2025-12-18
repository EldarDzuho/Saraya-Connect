/**
 * Bulk Upload Script for Pametno Saraya
 * Run with: node scripts/bulk-upload-pametno.js
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_KEY in environment');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Generate extended long descriptions
function generateLongDescription(product) {
  const templates = {
    "Pametni uređaji": `${product.title} predstavlja vrhunac modernog dizajna i tehnoloških inovacija u kategoriji pametnih uređaja. Ovaj uređaj je pažljivo dizajniran kako bi zadovoljio potrebe najzahtjevnijih korisnika, kombinirajući snažne performanse sa elegantnim dizajnom.

Zahvaljujući ${product.key_features?.[0] || 'naprednim karakteristikama'}, ${product.title} nudi iskustvo koje će transformirati način na koji koristite tehnologiju u svakodnevnom životu. ${product.key_features?.[1] ? `Sa ${product.key_features[1]}, ovaj uređaj postavlja nove standarde u industriji.` : ''}

Naš tim stručnjaka proveo je detaljno testiranje ovog proizvoda kroz različite scenarije korištenja. Rezultati su impresivni – od brzine odziva do kvalitete izrade, sve je na vrhunskom nivou. ${product.key_features?.[2] ? `Posebno nas je oduševio/la ${product.key_features[2]}, koji/a značajno poboljšava korisničko iskustvo.` : ''}

Bilo da ste profesionalac koji traži pouzdano rješenje za svakodnevni rad, student koji želi ostati produktivan, ili tehnološki entuzijast koji cijeni najnovije inovacije – ${product.title} ima sve što vam treba. Odnos cijene i kvalitete je izvanredan, a dugoročna vrijednost ovog ulaganja je neupitna.`,

    "Snaga zvuka": `Kada je u pitanju audio oprema, ${product.title} postavlja nove standarde kvalitete zvuka i dizajna. Ovaj proizvod je rezultat godina istraživanja i razvoja, s ciljem da pruži audiofili i casual slušaocima podjednako zadovoljavajuće iskustvo.

${product.key_features?.[0] ? `Sa ${product.key_features[0]}, zvuk je kristalno čist, sa dubokim basovima i preciznim visokim tonovima koji oživljavaju svaku nijansu vaše omiljene muzike.` : 'Zvuk je kristalno čist, sa dubokim basovima i preciznim visokim tonovima.'} ${product.key_features?.[1] ? `${product.key_features[1]} osigurava da možete uživati u muzici bez ikakvih smetnji.` : ''}

Dizajn je jednako impresivan kao i performanse. Premium materijali i pažljiva izrada čine ovaj proizvod ne samo funkcionalnim, već i estetski privlačnim dodatkom vašem životnom prostoru ili garderobi. ${product.key_features?.[2] ? `${product.key_features[2]} pruža dodatnu praktičnost za svakodnevnu upotrebu.` : ''}

Nakon višesedmičnog testiranja u različitim uvjetima – od tihih prostorija do bučnih vanjskih sredina – možemo potvrditi da ${product.title} dosljedno isporučuje vrhunski audio doživljaj. Ovo je investicija u kvalitetu zvuka koju ćete cijeniti godinama.`,

    "Vizuelna Elegancija": `${product.title} redefinira što očekujemo od vizualne tehnologije. Sa ${product.key_features?.[0] || 'naprednom tehnologijom prikaza'}, ovaj proizvod pruža vizualni doživljaj koji ostavlja bez daha.

Svaki piksel je optimiziran za maksimalnu jasnoću i živopisnost boja. ${product.key_features?.[1] ? `${product.key_features[1]} osigurava da svaka scena, bilo da gledate film, igrate igru ili radite na kreativnim projektima, izgleda nevjerojatno realistično.` : ''} Kontrast između najtamnijih sjena i najsvjetlijih scena je impresivan, pružajući dubinu slike koju jednostavno morate vidjeti da biste povjerovali.

Dizajn je moderan i elegantan, savršeno se uklapajući u svaki životni prostor. ${product.key_features?.[2] ? `Sa ${product.key_features[2]}, dobijate ne samo vizualni spektakl, već i potpuno multimedijalno iskustvo.` : ''} Premium materijali i pažnja posvećena detaljima vidljivi su na svakom koraku.

Naša preporuka je jasna: ako tražite vrhunski vizualni doživljaj koji će transformirati način na koji konzumirate sadržaj, ${product.title} je izbor koji neće razočarati. Ovo je investicija u kvalitetu koja će vam pružati zadovoljstvo godinama.`,

    "Dom pun doživljaja": `Vaš dom zaslužuje najbolje, i ${product.title} je upravo to – vrhunsko rješenje za moderan pametni dom. Ovaj proizvod kombinira najnoviju tehnologiju sa intuitivnim dizajnom, čineći vaš svakodnevni život jednostavnijim i ugodnijim.

${product.key_features?.[0] ? `Sa ${product.key_features[0]}, dobijate proizvod koji ne samo da obavlja svoju funkciju besprijekorno, već to čini na inteligentan način.` : ''} ${product.key_features?.[1] ? `${product.key_features[1]} dodaje dodatnu dimenziju praktičnosti, omogućavajući vam da se fokusirate na ono što je važno.` : ''}

Integracija sa postojećim pametnim kućnim sistemima je besprijekorna. Bilo da koristite Apple HomeKit, Google Home ili Amazon Alexa, ${product.title} se savršeno uklapa u vaš ekosistem. ${product.key_features?.[2] ? `${product.key_features[2]} čini ovaj proizvod još praktičnijim za svakodnevnu upotrebu.` : ''}

Testirali smo ovaj proizvod u stvarnim kućnim uvjetima kroz nekoliko sedmica, i rezultati su nas oduševili. Pouzdanost, jednostavnost korištenja i kvaliteta izrade čine ${product.title} odličnom investicijom za svaki moderan dom.`,

    "Uhvatite svaki trenutak": `Za sve koji cijene fotografiju i videografiju, ${product.title} predstavlja alat koji će otključati vašu kreativnost. Ovaj proizvod je dizajniran za hvatanje životnih trenutaka sa nevjerojatnom kvalitetom i detaljima.

${product.key_features?.[0] ? `Sa ${product.key_features[0]}, svaka fotografija i video dolaze sa zapanjujućom razinom detalja i jasnoće.` : ''} ${product.key_features?.[1] ? `${product.key_features[1]} osigurava da čak i u zahtjevnim uvjetima snimanja dobijete profesionalne rezultate.` : ''}

Bilo da ste profesionalni fotograf, content creator ili jednostavno želite sačuvati dragocjene uspomene u najboljoj mogućoj kvaliteti, ${product.title} ima sve alate koji su vam potrebni. ${product.key_features?.[2] ? `${product.key_features[2]} dodaje dodatnu fleksibilnost vašem kreativnom procesu.` : ''}

Nakon ekstenzivnog testiranja u različitim uvjetima – od studijskih snimanja do outdoor avantura – možemo potvrditi da ovaj proizvod dosljedno isporučuje izvanredne rezultate. Kvaliteta izrade, intuitivne kontrole i impresivne performanse čine ${product.title} našom toplom preporukom.`,

    "Kontrola na dohvat ruke": `Periferije čine razliku između dobrog i odličnog korisničkog iskustva, i ${product.title} je dokaz toga. Ovaj proizvod je dizajniran sa jednim ciljem – pružiti vam maksimalnu kontrolu i udobnost u svakom trenutku korištenja.

${product.key_features?.[0] ? `${product.key_features[0]} osigurava preciznost i odzivnost koja će zadovoljiti čak i najprofesionalnije korisnike.` : ''} ${product.key_features?.[1] ? `Sa ${product.key_features[1]}, dobijate dodatnu funkcionalnost koja poboljšava vaš radni tok.` : ''}

Ergonomija je pažljivo osmišljena za dugotrajno udobno korištenje. Bilo da provodite sate radeći, igrajući ili stvarajući sadržaj, ${product.title} će vam pružiti udobnost bez kompromisa. ${product.key_features?.[2] ? `${product.key_features[2]} dodaje dodatnu vrijednost ovom već impresivnom proizvodu.` : ''}

Kvaliteta izrade je očigledna od prvog dodira. Premium materijali, precizna konstrukcija i pažnja posvećena detaljima čine ovaj proizvod investicijom koja će trajati godinama. ${product.title} je naša preporuka za svakoga tko traži vrhunsku periferiju.`
  };

  return templates[product.category] || templates["Pametni uređaji"];
}

// Categories data
const categories = [
  { name: "Pametni uređaji", slug: "pametni-uredjaji", description: "Ostanite povezani gdje god se nalazili", icon: "smartphone" },
  { name: "Snaga zvuka", slug: "snaga-zvuka", description: "Kvalitetan zvuk za svaki trenutak", icon: "headphones" },
  { name: "Vizuelna Elegancija", slug: "vizuelna-elegancija", description: "Proizvodi koji oduševljavaju estetikom", icon: "monitor" },
  { name: "Dom pun doživljaja", slug: "dom-pun-dozivljaja", description: "Tehnologija koja olakšava život kod kuće", icon: "home" },
  { name: "Uhvatite svaki trenutak", slug: "uhvatite-svaki-trenutak", description: "Zabilježite svaki trenutak avanture", icon: "camera" },
  { name: "Kontrola na dohvat ruke", slug: "kontrola-na-dohvat-ruke", description: "Precizna kontrola za profesionalce", icon: "mouse-pointer" }
];

// Brands data
const brands = [
  { name: "Apple", slug: "apple", logo_url: "https://yt3.googleusercontent.com/s5hlNKKDDQWjFGzYNnh8UeOW2j2w6id-cZGx7GdAA3d5Fu7zEi7ZMXEyslysuQUKigXNxtAB=s900-c-k-c0x00ffffff-no-rj", description: "Apple je sinonim za naprednu tehnologiju, moderan dizajn i pouzdane performanse." },
  { name: "Samsung", slug: "samsung", logo_url: "https://cdn.freebiesupply.com/logos/large/2x/samsung-1-logo-png-transparent.png", description: "Samsung je globalni lider u elektronici, poznat po inovativnim proizvodima." },
  { name: "Sony", slug: "sony", logo_url: "https://upload.wikimedia.org/wikipedia/commons/c/c2/Sony_logo.svg", description: "Sony je sinonim za vrhunsku audio-vizualnu tehnologiju." },
  { name: "Bose", slug: "bose", logo_url: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Bose_logo.svg", description: "Bose je lider u audio tehnologiji sa fokusom na premium zvuk." },
  { name: "Sonos", slug: "sonos", logo_url: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Sonos-logo.svg", description: "Sonos stvara pametne kućne audio sisteme vrhunske kvalitete." },
  { name: "Marshall", slug: "marshall", logo_url: "https://upload.wikimedia.org/wikipedia/commons/f/fc/Marshall_Amplification_Logo.svg", description: "Marshall je legendarni brend poznat po rock zvuku." },
  { name: "JBL", slug: "jbl", logo_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/JBL-Logo.svg/2560px-JBL-Logo.svg.png", description: "JBL proizvodi profesionalnu i potrošačku audio opremu." },
  { name: "LG", slug: "lg", logo_url: "https://upload.wikimedia.org/wikipedia/commons/2/20/LG_symbol.svg", description: "LG je globalni inovator u elektronici i kućanskim aparatima." },
  { name: "Dell", slug: "dell", logo_url: "https://upload.wikimedia.org/wikipedia/commons/4/48/Dell_Logo.svg", description: "Dell je lider u računarskoj tehnologiji i monitorima." },
  { name: "Philips", slug: "philips", logo_url: "https://upload.wikimedia.org/wikipedia/commons/5/52/Philips_logo_new.svg", description: "Philips je inovator u zdravstvenoj tehnologiji i potrošačkoj elektronici." },
  { name: "Dyson", slug: "dyson", logo_url: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Dyson_logo.svg", description: "Dyson revolucionira kućanske aparate inovativnim dizajnom." },
  { name: "Google", slug: "google", logo_url: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg", description: "Google stvara pametne proizvode koji povezuju vaš život." },
  { name: "Amazon", slug: "amazon", logo_url: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg", description: "Amazon nudi pametne kućne uređaje sa Alexa asistentom." },
  { name: "iRobot", slug: "irobot", logo_url: "https://upload.wikimedia.org/wikipedia/commons/9/9e/IRobot_Logo_CMYK.jpg", description: "iRobot je pionir u robotskoj tehnologiji za dom." },
  { name: "GoPro", slug: "gopro", logo_url: "https://1000logos.net/wp-content/uploads/2018/12/Gopro-Logo.png", description: "GoPro je lider u akcijskim kamerama i adventure opremni." },
  { name: "DJI", slug: "dji", logo_url: "https://upload.wikimedia.org/wikipedia/commons/0/0b/DJI_logo.svg", description: "DJI je globalni lider u dronovima i gimbal tehnologiji." },
  { name: "Canon", slug: "canon", logo_url: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Canon_wordmark.svg", description: "Canon je sinonim za profesionalnu fotografsku opremu." },
  { name: "Fujifilm", slug: "fujifilm", logo_url: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Fujifilm_logo.svg", description: "Fujifilm kombinira tradiciju i inovaciju u fotografiji." },
  { name: "Insta360", slug: "insta360", logo_url: "https://upload.wikimedia.org/wikipedia/commons/c/c0/Insta360_logo.png", description: "Insta360 revolucionira 360° i akcijsko snimanje." },
  { name: "ASUS", slug: "asus", logo_url: "https://images.icon-icons.com/3911/PNG/512/asus_logo_icon_247542.png", description: "ASUS je lider u gaming i profesionalnoj opremi." },
  { name: "Logitech", slug: "logitech", logo_url: "https://upload.wikimedia.org/wikipedia/commons/1/17/Logitech_logo.svg", description: "Logitech stvara inovativne periferije za rad i igru." },
  { name: "Keychron", slug: "keychron", logo_url: "https://www.keychron.com/cdn/shop/files/keychron-logo.png", description: "Keychron proizvodi premium mehaničke tastature." },
  { name: "Razer", slug: "razer", logo_url: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Razer-logo.svg", description: "Razer je globalni lider u gaming periferijama." },
  { name: "Elgato", slug: "elgato", logo_url: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Elgato_logo.png", description: "Elgato stvara alate za streamere i content kreatore." },
  { name: "SteelSeries", slug: "steelseries", logo_url: "https://upload.wikimedia.org/wikipedia/commons/2/2c/SteelSeries_logo.svg", description: "SteelSeries proizvodi esports-grade gaming opremu." }
];

// Products data
const products = [
  { title: "The New MacBook Pro", slug: "macbook-pro-m4", short_description: "Beyond Performance. M4 chip, 16GB RAM, 512GB SSD", category: "Pametni uređaji", brand: "Apple", image_url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800", key_features: ["M4 čip", "16GB RAM", "512GB SSD", "Liquid Retina XDR", "MagSafe punjenje"], badges: ["Novo", "Urednički izbor"], featured: true, display_order: 1 },
  { title: "iPhone 17 Pro Max", slug: "iphone-17-pro-max", short_description: "Beyond Brilliant. 6.9\" ProMotion, A19 Pro chip", category: "Pametni uređaji", brand: "Apple", image_url: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800", key_features: ["6.9\" ProMotion OLED", "A19 Pro čip", "256GB", "5G", "48MP ProRAW kamera"], badges: ["Novo"], featured: true, display_order: 2 },
  { title: "AirPods Pro 3", slug: "airpods-pro-3", short_description: "Pure Sound. Pure Freedom. Active Noise Cancellation", category: "Snaga zvuka", brand: "Apple", image_url: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800", key_features: ["Bluetooth 5.3", "ANC", "30h baterije", "USB-C", "Spatial Audio"], badges: ["Top"], featured: true, display_order: 3 },
  { title: "Galaxy Watch Ultra", slug: "galaxy-watch-ultra", short_description: "Time Meets Intelligence. Titanium design", category: "Pametni uređaji", brand: "Samsung", image_url: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800", key_features: ["AMOLED ekran", "Praćenje zdravlja", "GPS + GLONASS", "5ATM", "Brzo punjenje"], badges: ["Novo", "Fitness"], featured: false, display_order: 4 },
  { title: "Apple Watch Series 10", slug: "apple-watch-series-10", short_description: "Fitness. Focus. Freedom. Largest display ever", category: "Pametni uređaji", brand: "Apple", image_url: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800", key_features: ["AMOLED ekran", "Praćenje sna", "GPS", "18h baterije", "Vodootporan"], badges: ["Novo"], featured: false, display_order: 5 },
  { title: "iRobot Roomba j9+", slug: "irobot-roomba-j9-plus", short_description: "Cleaning, Redefined. AI-powered navigation", category: "Dom pun doživljaja", brand: "iRobot", image_url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800", key_features: ["AI navigacija", "Auto-pražnjenje", "Wi-Fi kontrola", "Mapiranje prostorija"], badges: ["Sigurnost", "Novo"], featured: false, display_order: 6 },
  { title: "Logitech MX Master 3S", slug: "logitech-mx-master-3s", short_description: "Precision in Every Click. 8K DPI sensor", category: "Kontrola na dohvat ruke", brand: "Logitech", image_url: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800", key_features: ["8K DPI senzor", "MagSpeed scroll", "USB-C punjenje", "Ergonomski dizajn"], badges: ["Top"], featured: false, display_order: 7 },
  { title: "GoPro Hero 13 Black", slug: "gopro-hero-13-black", short_description: "Every Angle. Every Adventure. 5.3K HDR", category: "Uhvatite svaki trenutak", brand: "GoPro", image_url: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800", key_features: ["5.3K HDR video", "HyperSmooth 7.0", "Vodootporna 10m", "GPS"], badges: ["Pro", "Urednički izbor"], featured: false, display_order: 8 },
  { title: "Amazon Echo Studio", slug: "amazon-echo-studio", short_description: "Smarter Living, Simplified. 3D Audio", category: "Dom pun doživljaja", brand: "Amazon", image_url: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=800", key_features: ["3D Audio", "Alexa built-in", "Zigbee hub", "Hi-Fi zvuk"], badges: ["Smart Home", "Preporuka"], featured: false, display_order: 9 },
  { title: "ROG Phone 9 Pro", slug: "rog-phone-9-pro", short_description: "Play Without Limits. Snapdragon 8 Elite", category: "Pametni uređaji", brand: "ASUS", image_url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800", key_features: ["6.78\" AMOLED 185Hz", "Snapdragon 8 Elite", "512GB", "6000mAh", "AirTrigger 3"], badges: ["Gaming", "Novo"], featured: false, display_order: 10 },
  { title: "JBL Charge 6", slug: "jbl-charge-6", short_description: "Feel the Sound. IP67 waterproof", category: "Snaga zvuka", brand: "JBL", image_url: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800", key_features: ["360° stereo", "IP67", "Bluetooth 5.3", "30h baterije"], badges: ["Outdoor", "Top"], featured: false, display_order: 11 },
  { title: "Samsung Neo QLED 8K", slug: "samsung-neo-qled-8k", short_description: "Infinite Contrast. Absolute Clarity. 85\"", category: "Vizuelna Elegancija", brand: "Samsung", image_url: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800", key_features: ["85\" 8K Neo QLED", "Neural Quantum Processor", "Dolby Atmos", "Gaming Hub"], badges: ["Top", "Urednički izbor"], featured: false, display_order: 12 },
  { title: "iPad Pro M4", slug: "ipad-pro-m4", short_description: "Your Next Computer Is Not a Computer. 13\" Liquid Retina XDR", category: "Pametni uređaji", brand: "Apple", image_url: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800", key_features: ["M4 čip", "13\" Liquid Retina XDR", "Apple Pencil Pro", "Thunderbolt", "Face ID"], badges: ["Novo", "Urednički izbor"], featured: false, display_order: 13 },
  { title: "Sony WH-1000XM6", slug: "sony-wh-1000xm6", short_description: "Silence Meets Soul. Industry-leading ANC", category: "Snaga zvuka", brand: "Sony", image_url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800", key_features: ["30h baterije", "LDAC Hi-Res Audio", "Multipoint", "Speak-to-Chat", "Touch kontrole"], badges: ["Top", "Urednički izbor"], featured: false, display_order: 14 },
  { title: "Bose QuietComfort Ultra", slug: "bose-quietcomfort-ultra", short_description: "Immersive Sound, Total Silence. Spatial Audio", category: "Snaga zvuka", brand: "Bose", image_url: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800", key_features: ["Spatial Audio", "CustomTune", "24h baterije", "Aware Mode", "Plišani jastučići"], badges: ["Premium"], featured: false, display_order: 15 },
  { title: "Sonos Era 300", slug: "sonos-era-300", short_description: "Sound That Fills Every Corner. Dolby Atmos", category: "Snaga zvuka", brand: "Sonos", image_url: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800", key_features: ["Dolby Atmos", "6 drajvera", "Wi-Fi 6", "AirPlay 2", "Trueplay tuning"], badges: ["Smart Home", "Novo"], featured: false, display_order: 16 },
  { title: "Marshall Emberton III", slug: "marshall-emberton-iii", short_description: "Rock Anywhere. 40h battery life", category: "Snaga zvuka", brand: "Marshall", image_url: "https://images.unsplash.com/photo-1507646227500-4d389b0012be?w=800", key_features: ["360° zvuk", "IP67", "40h baterije", "Stack Mode", "Brzo punjenje"], badges: ["Portable", "Top"], featured: false, display_order: 17 },
  { title: "LG OLED evo G4", slug: "lg-oled-evo-g4", short_description: "Perfect Blacks, Infinite Contrast. 77\" Gallery Design", category: "Vizuelna Elegancija", brand: "LG", image_url: "https://images.unsplash.com/photo-1461151304267-38535e780c79?w=800", key_features: ["77\" 4K OLED evo", "α11 AI procesor", "Dolby Vision IQ", "120Hz", "Gallery mount"], badges: ["Premium", "Urednički izbor"], featured: false, display_order: 18 },
  { title: "Sony Bravia XR A95L", slug: "sony-bravia-xr-a95l", short_description: "Colors That Move You. QD-OLED brilliance", category: "Vizuelna Elegancija", brand: "Sony", image_url: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800", key_features: ["65\" QD-OLED", "Cognitive XR", "Acoustic Surface Audio+", "Google TV", "HDMI 2.1"], badges: ["Novo", "Cinema"], featured: false, display_order: 19 },
  { title: "Apple Studio Display", slug: "apple-studio-display", short_description: "Stunning 5K Retina. Perfect for creators", category: "Vizuelna Elegancija", brand: "Apple", image_url: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800", key_features: ["27\" 5K Retina", "P3 široki gamut", "600 nita", "12MP kamera", "6 zvučnika"], badges: ["Pro", "Top"], featured: false, display_order: 20 },
  { title: "Dell UltraSharp U3224KB", slug: "dell-ultrasharp-u3224kb", short_description: "Productivity Perfected. 6K resolution", category: "Vizuelna Elegancija", brand: "Dell", image_url: "https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?w=800", key_features: ["32\" 6K IPS Black", "Thunderbolt 4", "99% DCI-P3", "HDR 600", "Built-in KVM"], badges: ["Professional"], featured: false, display_order: 21 },
  { title: "Samsung Odyssey OLED G9", slug: "samsung-odyssey-oled-g9", short_description: "Curved Perfection. 49\" Dual QHD gaming", category: "Vizuelna Elegancija", brand: "Samsung", image_url: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=800", key_features: ["49\" Dual QHD OLED", "240Hz", "0.03ms", "1800R zakrivljenost", "AMD FreeSync"], badges: ["Gaming", "Novo"], featured: false, display_order: 22 },
  { title: "Philips Hue Gradient Lightstrip", slug: "philips-hue-gradient-lightstrip", short_description: "Light That Moves With You. Sync with TV", category: "Dom pun doživljaja", brand: "Philips", image_url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800", key_features: ["Gradient boje", "Sync sa TV-om", "16M boja", "Zigbee", "Glasovna kontrola"], badges: ["Smart Home"], featured: false, display_order: 23 },
  { title: "Dyson Purifier Hot+Cool", slug: "dyson-purifier-hot-cool", short_description: "Pure Air, Perfect Temperature. Year-round comfort", category: "Dom pun doživljaja", brand: "Dyson", image_url: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800", key_features: ["HEPA H13 filter", "Grijanje + hlađenje", "Formaldehyde senzor", "App kontrola", "Tihi rad"], badges: ["Premium", "Urednički izbor"], featured: false, display_order: 24 },
  { title: "Google Nest Hub Max", slug: "google-nest-hub-max", short_description: "Your Smart Home, Visualized. 10\" HD display", category: "Dom pun doživljaja", brand: "Google", image_url: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=800", key_features: ["10\" HD display", "Google Assistant", "Nest kamera", "Video pozivi", "Gesture control"], badges: ["Smart Home", "Novo"], featured: false, display_order: 25 },
  { title: "Ring Video Doorbell Pro 2", slug: "ring-video-doorbell-pro-2", short_description: "See Who's There. 3D Motion Detection", category: "Dom pun doživljaja", brand: "Amazon", image_url: "https://images.unsplash.com/photo-1558002038-1055907df827?w=800", key_features: ["1536p HD video", "3D detekcija", "Bird's Eye View", "Alexa built-in", "Hardwired"], badges: ["Security", "Top"], featured: false, display_order: 26 },
  { title: "Sony Alpha A7R V", slug: "sony-alpha-a7r-v", short_description: "Capture Every Detail. 61MP Full-frame", category: "Uhvatite svaki trenutak", brand: "Sony", image_url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800", key_features: ["61MP Full-frame", "AI Real-time AF", "8K video", "8-stop IBIS", "CFexpress Type A"], badges: ["Pro", "Urednički izbor"], featured: false, display_order: 27 },
  { title: "DJI Mini 4 Pro", slug: "dji-mini-4-pro", short_description: "Fly Anywhere, Film Everything. Sub-249g", category: "Uhvatite svaki trenutak", brand: "DJI", image_url: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800", key_features: ["4K/100fps", "48MP", "Omnidirectional sensing", "34min leta", "O4 transmisija"], badges: ["Novo", "Compact"], featured: false, display_order: 28 },
  { title: "Canon EOS R5 Mark II", slug: "canon-eos-r5-mark-ii", short_description: "The Creator's Choice. 45MP & 8K RAW", category: "Uhvatite svaki trenutak", brand: "Canon", image_url: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800", key_features: ["45MP Full-frame", "8K 60p RAW", "Dual Pixel CMOS AF II", "8-stop IBIS", "Eye Control AF"], badges: ["Pro", "Top"], featured: false, display_order: 29 },
  { title: "Insta360 X4", slug: "insta360-x4", short_description: "360° Without Limits. 8K 360 capture", category: "Uhvatite svaki trenutak", brand: "Insta360", image_url: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=800", key_features: ["8K 360°", "5.7K Single-lens", "AI editiranje", "FlowState stabilizacija", "Vodootporna"], badges: ["Creative", "Novo"], featured: false, display_order: 30 },
  { title: "Fujifilm X100VI", slug: "fujifilm-x100vi", short_description: "Timeless Design, Modern Soul. 40.2MP", category: "Uhvatite svaki trenutak", brand: "Fujifilm", image_url: "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=800", key_features: ["40.2MP X-Trans", "Fixed 23mm f/2", "IBIS", "6.2K video", "Film Simulations"], badges: ["Retro", "Urednički izbor"], featured: false, display_order: 31 },
  { title: "Apple Magic Keyboard", slug: "apple-magic-keyboard", short_description: "Type With Precision. Touch ID built-in", category: "Kontrola na dohvat ruke", brand: "Apple", image_url: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800", key_features: ["Touch ID", "Numerička tipkovnica", "USB-C punjenje", "Scissor mechanism", "1 mjesec baterije"], badges: ["Apple"], featured: false, display_order: 32 },
  { title: "Keychron Q1 Pro", slug: "keychron-q1-pro", short_description: "Mechanical Perfection. Hot-swappable & wireless", category: "Kontrola na dohvat ruke", brand: "Keychron", image_url: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800", key_features: ["Gasket mount", "Hot-swappable", "QMK/VIA", "RGB", "75% layout"], badges: ["Mechanical", "Top"], featured: false, display_order: 33 },
  { title: "Razer DeathAdder V3 Pro", slug: "razer-deathadder-v3-pro", short_description: "Speed Without Compromise. 63g ultralight", category: "Kontrola na dohvat ruke", brand: "Razer", image_url: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800", key_features: ["30K DPI senzor", "63g težina", "90h baterije", "HyperSpeed Wireless", "5 tipki"], badges: ["Gaming", "Pro"], featured: false, display_order: 34 },
  { title: "Elgato Stream Deck +", slug: "elgato-stream-deck-plus", short_description: "Control Your Content. Dials + LCD keys", category: "Kontrola na dohvat ruke", brand: "Elgato", image_url: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=800", key_features: ["8 LCD tipki", "4 rotaciona diala", "Touch strip", "Plugin ekosistem", "USB-C"], badges: ["Creator", "Novo"], featured: false, display_order: 35 },
  { title: "SteelSeries Apex Pro TKL", slug: "steelseries-apex-pro-tkl", short_description: "Adjust Your Actuation. OmniPoint 2.0 switches", category: "Kontrola na dohvat ruke", brand: "SteelSeries", image_url: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800", key_features: ["OmniPoint 2.0", "OLED ekran", "Podesiva aktuacija", "Aircraft-grade aluminij", "Rapid Trigger"], badges: ["Gaming", "Urednički izbor"], featured: false, display_order: 36 }
];

async function main() {
  console.log('🚀 Starting bulk upload...\n');

  // Step 1: Create Categories
  console.log('📁 Creating categories...');
  const categoryMap = {};
  
  for (const cat of categories) {
    const { data, error } = await supabase
      .from('pametno_categories')
      .upsert({ ...cat, is_active: true }, { onConflict: 'slug' })
      .select()
      .single();
    
    if (error) {
      console.error(`  ❌ Failed to create category ${cat.name}:`, error.message);
    } else {
      categoryMap[cat.name] = data.id;
      console.log(`  ✅ ${cat.name} (ID: ${data.id})`);
    }
  }

  // Step 2: Create Brands
  console.log('\n🏢 Creating brands...');
  const brandMap = {};
  
  for (const brand of brands) {
    const { data, error } = await supabase
      .from('pametno_brands')
      .upsert(brand, { onConflict: 'slug' })
      .select()
      .single();
    
    if (error) {
      console.error(`  ❌ Failed to create brand ${brand.name}:`, error.message);
    } else {
      brandMap[brand.name] = data.id;
      console.log(`  ✅ ${brand.name} (ID: ${data.id})`);
    }
  }

  // Step 3: Create Products
  console.log('\n📦 Creating products...');
  let successCount = 0;
  let failCount = 0;
  
  for (const product of products) {
    const brandId = brandMap[product.brand];
    const categoryId = categoryMap[product.category];
    
    if (!brandId) {
      console.error(`  ❌ Brand not found for ${product.title}: ${product.brand}`);
      failCount++;
      continue;
    }

    // Generate extended long description
    const longDescription = generateLongDescription(product);

    const productData = {
      title: product.title,
      slug: product.slug,
      short_description: product.short_description,
      long_description: longDescription,
      image_url: product.image_url,
      image_alt: product.title,
      brand_id: brandId,
      type: 'product',
      key_features: product.key_features,
      badges: product.badges,
      featured: product.featured,
      display_order: product.display_order,
      is_published: true
    };

    const { data: productResult, error: productError } = await supabase
      .from('pametno_products')
      .upsert(productData, { onConflict: 'slug' })
      .select()
      .single();
    
    if (productError) {
      console.error(`  ❌ Failed to create product ${product.title}:`, productError.message);
      failCount++;
      continue;
    }

    // Link product to category
    if (categoryId && productResult) {
      const { error: linkError } = await supabase
        .from('pametno_product_categories')
        .upsert({ product_id: productResult.id, category_id: categoryId }, { onConflict: 'product_id,category_id' });
      
      if (linkError && !linkError.message.includes('duplicate')) {
        console.error(`  ⚠️  Failed to link ${product.title} to category:`, linkError.message);
      }
    }

    console.log(`  ✅ ${product.title}`);
    successCount++;
  }

  console.log('\n' + '='.repeat(50));
  console.log(`✨ Upload complete!`);
  console.log(`   Categories: ${Object.keys(categoryMap).length}`);
  console.log(`   Brands: ${Object.keys(brandMap).length}`);
  console.log(`   Products: ${successCount} success, ${failCount} failed`);
  console.log('='.repeat(50));
}

main().catch(console.error);
