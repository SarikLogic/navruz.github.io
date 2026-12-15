const PORTFOLIO_ITEMS = [
	{
		file: 'photo_2026-12-15_04-16-55.jpg',
		category: 'wedding',
		categoryLabel: 'To‘y sahnasi',
		title: 'Oltin halqa va suv bo‘yidagi sahna',
		subtitle: 'Ochiq osmon ostidagi nikoh marosimi',
		materials: 'Oltin metall halqa, yengil organza drapaj, oq atirgul va gortenziya kompozitsiyasi, shaffof podium.',
		pos: 'center 42%'
	},
	{
		file: 'photo_2026-12-15_04-17-00 (2).jpg',
		category: 'wedding',
		categoryLabel: 'To‘y sahnasi',
		title: 'Relyefli arka va iliq yoritish',
		subtitle: 'Kechki bog‘ va restoran hovlisi uchun',
		materials: 'Kanelür (relyef) panellar, kontur LED yoritish, oq atirgullar va shisha shamdonlar.',
		pos: 'center 35%'
	},
	{
		file: 'photo_2026-12-15_04-17-06.jpg',
		category: 'proposal',
		categoryLabel: 'Unashtirish',
		title: '«Sözümüz Söz» unashtirish burchagi',
		subtitle: 'Uy va kameral zallar uchun ixcham bezak',
		materials: 'Yoritilgan qanot panellar, neon yozuv, oq gul ustunlari va baxmal o‘rindiqlar.',
		pos: 'center 45%'
	},
	{
		file: 'photo_2026-12-15_04-16-59.jpg',
		category: 'wedding',
		categoryLabel: 'To‘y sahnasi',
		title: 'Oq yelpig‘ichli marosim sahnasi',
		subtitle: 'Zamonaviy haykaltaroshlik uslubi',
		materials: 'Shaffof yelpig‘ich arkalar, oq yo‘lak gilami, shaffof Kiavari stullar va oq gullar.',
		pos: 'center 40%'
	},
	{
		file: 'photo_2026-12-15_04-17-05.jpg',
		category: 'proposal',
		categoryLabel: 'Taklif & Fotozona',
		title: 'Oq va qizil atirgulli yurak arka',
		subtitle: 'Kechki romantik uchrashuv va fotomaydon',
		materials: 'Relyefli yurak paneli, shifon mato, bordo va oq atirgullar, suvli sham silindrlari.',
		pos: 'center 45%'
	},
	{
		file: 'photo_2026-12-15_04-16-54 (2).jpg',
		category: 'kids',
		categoryLabel: 'Bolalar bayrami',
		title: 'Havo sharlari va pastel bog‘ bayrami',
		subtitle: 'Ochiq havodagi tug‘ilgan kun bezagi',
		materials: 'Shift bo‘ylab pastel sharlar, dekorativ havo sharlari, arkali fotozona va bolalar stoli.',
		pos: 'center 40%'
	},
	{
		file: 'photo_2026-12-15_04-17-00.jpg',
		category: 'wedding',
		categoryLabel: 'Zal dekoratsiyasi',
		title: 'Zal yo‘lagi va yoritilgan ustunlar',
		subtitle: 'To‘yxona kirish yo‘lagi va prezidium',
		materials: 'Yorug‘lik taratuvchi egri ustunlar, oq-krem gulli pastki kompozitsiyalar va shift floristikasi.',
		pos: 'center 48%'
	},
	{
		file: 'photo_2026-12-15_04-16-52.jpg',
		category: 'proposal',
		categoryLabel: 'Turmush taklifi',
		title: 'Terrasadagi oq atirgul arkasi',
		subtitle: 'Quyosh botishi va ochiq ayvon uchun',
		materials: 'Yurak shaklidagi zich atirgul arkasi, oltin shamdonlar, matoli tumbalar va gul yaproqlari.',
		pos: 'center 48%'
	},
	{
		file: 'photo_2026-12-15_04-16-58.jpg',
		category: 'kids',
		categoryLabel: 'Gender Party',
		title: 'Moviy va pushti banket dasturxoni',
		subtitle: 'Jinsni aniqlash (Gender Reveal) marosimi',
		materials: 'Moviy gipsofila va pushti gortenziya kompozitsiyasi, osma gul bulutlari va rangli shisha idishlar.',
		pos: 'center 50%'
	},
	{
		file: 'photo_2026-12-15_04-17-00 (3).jpg',
		category: 'wedding',
		categoryLabel: 'To‘y sahnasi',
		title: 'Tungi bog‘ arkasi va shoyi parda',
		subtitle: 'Bog‘ restoranlarda kechki nikoh uchun',
		materials: 'Yashil bargli karkas, krem rangli parda drapaji, yoritilgan ikki tomonlama bezak va shamlar.',
		pos: 'center 48%'
	},
	{
		file: 'photo_2026-12-15_04-16-53 (2).jpg',
		category: 'wedding',
		categoryLabel: 'Banket & Yo‘lak',
		title: 'Hovli banketi va markaziy yo‘lak',
		subtitle: 'Mehmon stollari va sahna uyg‘unligi',
		materials: 'Dumaloq mehmon stollari, oltin stullar, yoritilgan daraxtlar va simmetrik oq yo‘lak.',
		pos: 'center 45%'
	},
	{
		file: 'photo_2026-12-15_04-16-46.jpg',
		category: 'proposal',
		categoryLabel: 'Turmush taklifi',
		title: 'Sohilda romantik taklif dasturxoni',
		subtitle: 'Ikki kishilik kechki ovqat va arka',
		materials: 'Oq atirgulli yurak arka, klassik o‘rindiqlar, uzun shamlar va gul vazalari.',
		pos: 'center 45%'
	},
	{
		file: 'photo_2026-12-15_04-16-57.jpg',
		category: 'kids',
		categoryLabel: 'Baby Shower',
		title: '«Oh Baby» chaqaloq kutish fotozonasi',
		subtitle: 'Zal uchun to‘liq shirinlik va rasm burchagi',
		materials: 'Moviy-oq shar arkasi, yoritilgan yarim oy, havo shari maketi va shirinlik stoli.',
		pos: 'center 48%'
	},
	{
		file: 'photo_2026-12-15_04-16-53.jpg',
		category: 'wedding',
		categoryLabel: 'To‘y sahnasi',
		title: 'Cheksizlik shaklidagi gul sahnasi',
		subtitle: 'Kelin-kuyov o‘rindiqlari va yashil devor',
		materials: 'Yoritilgan cheksizlik arkasi, yashil fon devori, oq divan, fonuslar va shaxsiy monogramma.',
		pos: 'center 50%'
	},
	{
		file: 'photo_2026-12-15_04-16-50.jpg',
		category: 'proposal',
		categoryLabel: 'Turmush taklifi',
		title: 'Qizil atirgul va oltin shamdonlar yo‘lagi',
		subtitle: 'Restoran va yopiq zallar uchun',
		materials: 'Qizil atirgulli yurak arka, qizil gilam, baland oltin shamdonlar va gul barglari.',
		pos: 'center 45%'
	},
	{
		file: 'photo_2026-12-15_04-16-52 (2).jpg',
		category: 'wedding',
		categoryLabel: 'Shift dekoratsiyasi',
		title: 'Shaffof sharlar va chiroqlar soyaboni',
		subtitle: 'Ochiq terassadagi kechki ziyofat',
		materials: 'Geliy sharlar, osma chiroq iplari, oq stol floristikasi va shaffof stullar.',
		pos: 'center 42%'
	},
	{
		file: 'photo_2026-12-15_04-16-55 (3).jpg',
		category: 'kids',
		categoryLabel: 'Bolalar bayrami',
		title: 'Oq sharlar va ayiqchali fotozona',
		subtitle: '1 yosh va oilaviy bog‘ tadbirlari',
		materials: 'Oq va shaffof sharlardan arka, relyefli podiumlar, yumshoq o‘yinchoqlar va gul savatlari.',
		pos: 'center 48%'
	},
	{
		file: 'photo_2026-12-15_04-16-53 (3).jpg',
		category: 'proposal',
		categoryLabel: 'Turmush taklifi',
		title: 'Qizil gulli kirish arkasi va yo‘lak',
		subtitle: 'Terrasa va tom usti maydonlari uchun',
		materials: 'Ikki qavatli qizil gul arkasi, yoritilgan yurak plitalari va shisha shamdonlar.',
		pos: 'center 45%'
	},
	{
		file: 'photo_2026-12-15_04-16-51 (2).jpg',
		category: 'wedding',
		categoryLabel: 'Bog‘ dekoratsiyasi',
		title: 'Fonuslar va boho uslubidagi maydon',
		subtitle: 'Samimiy hovli va dala-hovli kechalari',
		materials: 'Osma qog‘oz fonuslar, retro chiroqlar, makrame bezaklar, gilamlar va oq gul arkasi.',
		pos: 'center 48%'
	},
	{
		file: 'photo_2026-12-15_04-16-49 (2).jpg',
		category: 'proposal',
		categoryLabel: 'Turmush taklifi',
		title: 'Terrasada yoritilgan yurak yo‘lagi',
		subtitle: 'Shahar manzarali kechki taklif',
		materials: 'Plisseli yurak devori, LED pol yuraklari, shaffof akril tumbalar va lampochkali girlyanda.',
		pos: 'center 48%'
	},
	{
		file: 'photo_2026-12-15_04-16-58 (2).jpg',
		category: 'kids',
		categoryLabel: 'Banket bezagi',
		title: 'Moviy shoyi soyabonli bolalar stoli',
		subtitle: 'O‘g‘il bola chaqaloq va tug‘ilgan kun ziyofati',
		materials: 'Shift bo‘ylab moviy gullar, shoyi ustun pardalari, yumshoq stullar va tematik stol bezagi.',
		pos: 'center 45%'
	},
	{
		file: 'photo_2026-12-15_04-16-47.jpg',
		category: 'proposal',
		categoryLabel: 'Turmush taklifi',
		title: 'Ko‘l bo‘yidagi oq gul kompozitsiyasi',
		subtitle: 'Tabiat qo‘ynida sokin marosim',
		materials: 'Oq atirgul va gipsofila yuragi, baland metall vazalar, oq yo‘lak va ustun shamlar.',
		pos: 'center 45%'
	},
	{
		file: 'photo_2026-12-15_04-16-50 (2).jpg',
		category: 'proposal',
		categoryLabel: 'Turmush taklifi',
		title: 'Oq hovlida sakura va kapalakli bezak',
		subtitle: 'Klassik ustunli ayvonlar uchun',
		materials: 'Pushti sakura shoxlari, yoritilgan kapalak figuralari, yurak arka va gul yaproqli yo‘lak.',
		pos: 'center 52%'
	},
	{
		file: 'photo_2026-12-15_04-16-54.jpg',
		category: 'proposal',
		categoryLabel: 'Turmush taklifi',
		title: 'Oltin shafaq ostidagi yurak arka',
		subtitle: 'Ochiq qirg‘oq va suv bo‘yi suratlari',
		materials: 'Krem rangli atirgul arkasi, neon yozuv, shisha vazalar va iliq sham yoritishi.',
		pos: 'center 32%'
	},
	{
		file: 'photo_2026-12-15_04-16-48.jpg',
		category: 'proposal',
		categoryLabel: 'Turmush taklifi',
		title: 'Tungi sohil va to‘lin oy arkasi',
		subtitle: 'Kechki dengiz bo‘yi ssenariysi',
		materials: 'Yorug‘ oy installyatsiyasi, gul chambaragi, fonarlar va iliq mikrochiroqlar.',
		pos: 'center 35%'
	},
	{
		file: 'photo_2026-12-15_04-08-48.jpg',
		category: 'proposal',
		categoryLabel: 'Romantik kecha',
		title: 'Gul yaproqlari va shamli kechki stol',
		subtitle: 'Yubiley va maxsus uchrashuvlar uchun',
		materials: 'Qum ustiga chizilgan gul yaproq naqshlari, mash’ala chiroqlar va ikki kishilik stol.',
		pos: 'center 52%'
	}
];

const grid = document.getElementById('portfolioGrid');
const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
const lightbox = document.getElementById('lightbox');
const lbImage = document.getElementById('lbImage');
const lbCategory = document.getElementById('lbCategory');
const lbTitle = document.getElementById('lbTitle');
const lbSubtitle = document.getElementById('lbSubtitle');
const lbMaterials = document.getElementById('lbMaterials');
const lbBookBtn = document.getElementById('lbBookBtn');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');
const lbClose = document.getElementById('lbClose');

let activeCategory = 'all';
let visibleItems = [...PORTFOLIO_ITEMS];
let currentIndex = 0;

function photoUrl(file) {
	return encodeURI(`foto/${file}`);
}

function renderPortfolio() {
	if (!grid) return;

	grid.innerHTML = '';
	visibleItems = activeCategory === 'all'
		? PORTFOLIO_ITEMS
		: PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

	visibleItems.forEach((item, index) => {
		const figure = document.createElement('figure');
		figure.className = 'work-card';
		figure.tabIndex = 0;
		figure.setAttribute('role', 'button');
		figure.setAttribute('aria-label', `${item.title} — batafsil ko‘rish`);

		const media = document.createElement('div');
		media.className = 'work-media';

		const img = document.createElement('img');
		img.src = photoUrl(item.file);
		img.alt = `${item.title} — ${item.subtitle}`;
		img.loading = index < 6 ? 'eager' : 'lazy';
		if (item.pos) {
			img.style.objectPosition = item.pos;
		}
		media.appendChild(img);

		const meta = document.createElement('figcaption');
		meta.className = 'work-meta';

		const titleEl = document.createElement('span');
		titleEl.className = 'work-title';
		titleEl.textContent = item.title;

		const tagEl = document.createElement('span');
		tagEl.className = 'work-tag';
		tagEl.textContent = item.categoryLabel;

		meta.append(titleEl, tagEl);

		const subEl = document.createElement('p');
		subEl.className = 'work-sub';
		subEl.textContent = item.subtitle;

		figure.append(media, meta, subEl);
		figure.addEventListener('click', () => openLightbox(index));
		figure.addEventListener('keydown', (event) => {
			if (event.key === 'Enter' || event.key === ' ') {
				event.preventDefault();
				openLightbox(index);
			}
		});

		grid.appendChild(figure);
	});
}

function updateLightbox() {
	const item = visibleItems[currentIndex];
	if (!item) return;

	lbImage.src = photoUrl(item.file);
	lbImage.alt = `${item.title} — ${item.subtitle}`;
	lbCategory.textContent = item.categoryLabel;
	lbTitle.textContent = item.title;
	lbSubtitle.textContent = item.subtitle;
	lbMaterials.textContent = `Tarkibi: ${item.materials}`;
}

function openLightbox(index) {
	currentIndex = index;
	updateLightbox();
	lightbox.hidden = false;
	document.body.style.overflow = 'hidden';
	lbClose.focus();
}

function closeLightbox() {
	lightbox.hidden = true;
	document.body.style.overflow = '';
}

function stepLightbox(delta) {
	if (!visibleItems.length) return;
	currentIndex = (currentIndex + delta + visibleItems.length) % visibleItems.length;
	updateLightbox();
}

filterButtons.forEach((button) => {
	button.addEventListener('click', () => {
		activeCategory = button.dataset.filter || 'all';
		filterButtons.forEach((btn) => {
			const isActive = btn === button;
			btn.classList.toggle('is-active', isActive);
			btn.setAttribute('aria-pressed', String(isActive));
		});
		renderPortfolio();
	});
});

if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));
if (lbClose) lbClose.addEventListener('click', closeLightbox);

if (lightbox) {
	lightbox.addEventListener('click', (event) => {
		if (event.target === lightbox) {
			closeLightbox();
		}
	});
}

document.addEventListener('keydown', (event) => {
	if (!lightbox || lightbox.hidden) return;
	if (event.key === 'Escape') closeLightbox();
	if (event.key === 'ArrowLeft') stepLightbox(-1);
	if (event.key === 'ArrowRight') stepLightbox(1);
});

if (lbBookBtn) {
	lbBookBtn.addEventListener('click', () => {
		const item = visibleItems[currentIndex];
		closeLightbox();
		const eventType = document.getElementById('eventType');
		const styleNote = document.getElementById('styleNote');

		if (eventType && item) {
			const map = {
				wedding: 'To‘y marosimi',
				proposal: 'Turmush taklifi / Unashtirish',
				kids: 'Bolalar bayrami / Gender Party'
			};
			if (map[item.category]) {
				eventType.value = map[item.category];
			}
		}

		if (styleNote && item) {
			styleNote.value = `Tanlangan namunaviy ish: «${item.title}» (${item.subtitle}). `;
			styleNote.focus();
		}

		const contactSection = document.getElementById('boglanish');
		if (contactSection) {
			contactSection.scrollIntoView({ behavior: 'smooth' });
		}
	});
}

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
	menuToggle.addEventListener('click', () => {
		const open = mainNav.classList.toggle('is-open');
		menuToggle.setAttribute('aria-expanded', String(open));
	});

	mainNav.querySelectorAll('a').forEach((link) => {
		link.addEventListener('click', () => {
			mainNav.classList.remove('is-open');
			menuToggle.setAttribute('aria-expanded', 'false');
		});
	});
}

// Decorator inquiry form
const inquiryForm = document.getElementById('inquiryForm');
const formNote = document.getElementById('formNote');

if (inquiryForm && formNote) {
	inquiryForm.addEventListener('submit', (event) => {
		event.preventDefault();
		const clientName = document.getElementById('clientName').value.trim();
		const eventType = document.getElementById('eventType').value;
		const eventDate = document.getElementById('eventDate').value;
		const datePart = eventDate ? ` (${eventDate} sanasiga)` : '';

		formNote.textContent = `Rahmat, ${clientName}. «${eventType}» bo‘yicha so‘rovingiz${datePart} tayyorlandi — studiyamiz menejeri tez orada siz bilan bog‘lanadi.`;
		inquiryForm.reset();
	});
}

renderPortfolio();
