const alojamientos = [
    {
        noche: 1,
        ciudad: 'Nagasaki',
        hotel: 'APA Hotel Nagasaki',
        precio: '53 €',
        web: 'https://www3.apahotel.com/es/hotel/kyushu-okinawa/nagasaki/nagasaki-ekimae'
    },
    {
        noche: 2,
        ciudad: 'Kumamoto',
        hotel: 'New Gaea Ekimae',
        precio: '48 €',
        web: 'https://www.hotelnewgaea.com/nishikumamotoekimae/en/'
    },
    {
        noche: 3,
        ciudad: 'Kagoshima',
        hotel: 'Hotel Livemax',
        precio: '66 €',
        web: 'https://en.hotel-livemax.com/kagoshima/kagoshima/',
        detalle: 'La reserva incluye la noche 3, custodia de maletas la noche 4 y la noche 5.'
    },
    {
        noche: 4,
        ciudad: 'Yakushima',
        hotel: 'Daichan House',
        precio: '48 €',
        web: 'https://www.agoda.com/en-sg/daichan-house/hotel/yakushima-jp.html'
    },
    {
        noche: 5,
        ciudad: 'Kagoshima',
        hotel: 'Hotel Livemax',
        precio: 'Ya pagado',
        web: 'https://en.hotel-livemax.com/kagoshima/kagoshima/'
    },
    {
        noche: 6,
        ciudad: 'Beppu',
        hotel: 'Onsenyado Hamayu',
        precio: '37 €',
        web: 'https://www.agoda.com/cabosu-house-beppu-hamayu/hotel/beppu-jp.html'
    },
    {
        noche: 7,
        ciudad: 'Hofu',
        hotel: 'APA Yamaguchi Hofu',
        precio: '45 €',
        web: 'https://www3.apahotel.com/hotel/chushikoku/yamaguchi/yamaguchi-hofu/'
    },
    {
        noche: 8,
        ciudad: 'Matsuyama',
        hotel: 'Fujiya',
        precio: '36 €',
        web: 'https://www.agoda.com/en-sg/fujiya/hotel/matsuyama-jp.html'
    },
    {
        noche: 9,
        ciudad: 'Kochi',
        hotel: 'APA Kochi',
        precio: '48 €',
        web: 'https://www3.apahotel.com/es/hotel/chushikoku/kochi/kochi'
    },
    {
        noche: 10,
        ciudad: 'Tokushima',
        hotel: 'AWA Hotel Business & Budget',
        precio: '57 €',
        web: 'https://www.booking.com/hotel/jp/awa-business-and-budget.es.html'
    },
    {
        noche: 11,
        ciudad: 'Tokushima',
        hotel: 'Business Hotel Minshuku Minato',
        precio: '47 €',
        web: 'https://www.booking.com/hotel/jp/business-minshuku-minato.es.html'
    },
    {
        noche: 12,
        ciudad: 'Kioto',
        hotel: 'Ebisu Ryokan',
        precio: '52 €',
        web: 'https://www.booking.com/hotel/jp/ebis-ryokan.es.html'
    },
    {
        noche: 13,
        ciudad: 'Maizuru',
        hotel: 'Gateway Maizuru',
        precio: '45 €',
        web: 'https://www.agoda.com/gateway-maizuru/hotel/maizuru-jp.html'
    },
    {
        noche: 14,
        ciudad: 'Toyooka',
        hotel: 'Hotel Livemax Toyooka',
        precio: '27 €',
        web: 'https://en.hotel-livemax.com/hyogo/toyooka/'
    },
    {
        noche: 15,
        ciudad: 'Matsue',
        hotel: 'Matsue Universal Hotel',
        precio: '39 €',
        web: 'https://www.ikyu.com/en-us/00910463/'
    },
    {
        noche: 16,
        ciudad: 'Kitakyushu',
        hotel: 'Hotel Livemax Kokura Ekimae',
        precio: '31 €',
        web: 'https://en.hotel-livemax.com/fukuoka/kokurast/'
    },
    {
        noche: 17,
        ciudad: 'Fukuoka',
        hotel: 'Hotel New Gaea Yakuin',
        precio: '50 €',
        web: 'https://www.hotelnewgaea.com/yakuin/en/'
    },
    {
        noche: 18,
        ciudad: 'Fukuoka',
        hotel: 'Hotel New Gaea Yakuin',
        precio: '50 €',
        web: 'https://www.hotelnewgaea.com/yakuin/en/'
    },
    {
        noche: 19,
        ciudad: 'Nagasaki',
        hotel: 'APA Hotel Nagasaki Dejima',
        precio: '50 €',
        web: 'https://www3.apahotel.com/hotel/kyushu-okinawa/nagasaki/nagasaki-dejima/'
    },
    {
        noche: 20,
        ciudad: 'Nagasaki',
        hotel: 'APA Hotel Nagasaki Dejima',
        precio: '50 €',
        web: 'https://www3.apahotel.com/hotel/kyushu-okinawa/nagasaki/nagasaki-dejima/'
    }
];

function createStayRow(alojamiento) {
    const row = document.createElement('article');
    row.className = 'budget-stay-row';

    const night = document.createElement('span');
    night.className = 'budget-stay-day';
    night.textContent = `Noche ${String(alojamiento.noche).padStart(2, '0')}`;

    const hotelInfo = document.createElement('div');
    hotelInfo.className = 'budget-stay-info';

    const hotel = document.createElement('span');
    hotel.className = 'budget-stay-name';
    hotel.textContent = alojamiento.hotel;

    const city = document.createElement('span');
    city.className = 'budget-stay-location';
    city.textContent = alojamiento.ciudad;
    hotelInfo.append(hotel, city);

    const price = document.createElement('strong');
    price.className = 'budget-stay-price';
    price.textContent = alojamiento.precio;

    const link = document.createElement('a');
    link.className = 'budget-stay-link';
    link.href = alojamiento.web;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Ver hotel ↗';

    row.append(night, hotelInfo, price, link);

    if (alojamiento.detalle) {
        const detail = document.createElement('p');
        detail.className = 'budget-stay-detail';
        detail.textContent = alojamiento.detalle;
        row.appendChild(detail);
    }

    return row;
}

document.querySelectorAll('.budget-stay-list[data-stay-start][data-stay-end]').forEach(group => {
    const start = Number(group.dataset.stayStart);
    const end = Number(group.dataset.stayEnd);
    const groupStays = alojamientos.filter(alojamiento =>
        alojamiento.noche >= start && alojamiento.noche <= end
    );

    group.replaceChildren(...groupStays.map(createStayRow));
});

const actividadesPagadas = [
    { grupo: 'Días 1 y 19 · Nagasaki', orden: 1, nombre: 'Glover Garden', yen: '¥620', euro: '~3,80 €' },
    { grupo: 'Días 1 y 19 · Nagasaki', orden: 1, nombre: 'Dejima (isla histórica)', yen: '¥520', euro: '~3,20 €' },
    { grupo: 'Días 1 y 19 · Nagasaki', orden: 1, nombre: 'Teleférico del monte Inasa (ida y vuelta)', yen: '¥1.250', euro: '~7,70 €' },
    { grupo: 'Día 2 · Kumamoto', orden: 2, nombre: 'Castillo de Kumamoto', yen: '¥800', euro: '~4,90 €' },
    { grupo: 'Día 3 · Kagoshima', orden: 3, nombre: 'Jardín Sengan-en y Museo Shoko Shuseikan', yen: '¥1.600', euro: '~9,85 €' },
    { grupo: 'Día 4 · Kagoshima', orden: 4, nombre: 'Museo al Aire Libre de Kirishima', yen: '¥320–¥500', euro: '~2,00–3,00 €' },
    {
        grupo: 'Día 5 · Yakushima',
        orden: 5,
        nombre: 'Ferry Kagoshima–Yakushima (ida y vuelta)',
        nota: 'Son alternativas: elige el ferry rápido o el lento; no sumes ambos precios.',
        opciones: [
            { nombre: 'Rápido Toppy/Rocket', yen: '~¥24.500', euro: '~150 €' },
            { nombre: 'Lento Ferry Yakushima 2 (solo pasajero)', yen: '~¥12.400', euro: '~76 €' }
        ]
    },
    { grupo: 'Día 5 · Yakushima', orden: 5, nombre: 'Shiratani Unsuikyo', yen: '¥500–¥1.000', euro: '~3,00–6,00 €' },
    { grupo: 'Día 6 · Beppu', orden: 6, nombre: 'Teleférico de Beppu (ida y vuelta)', yen: '¥1.800', euro: '~11,10 €' },
    { grupo: 'Día 7 · Beppu', orden: 7, nombre: 'Pase combinado de los siete infiernos (Jigoku Meguri)', yen: '¥2.200–¥2.400', euro: '~14,00–15,00 €' },
    { grupo: 'Día 8 · Matsuyama', orden: 8, nombre: 'Baño en Dogo Onsen Honkan', yen: '¥700–¥1.500', euro: '~4,30–9,20 €' },
    { grupo: 'Día 8 · Matsuyama', orden: 8, nombre: 'Castillo de Matsuyama (torre principal)', yen: '¥520', euro: '~3,20 €' },
    { grupo: 'Día 8 · Matsuyama', orden: 8, nombre: 'Teleférico o telesilla del castillo (ida y vuelta)', yen: '¥520', euro: '~3,20 €' },
    { grupo: 'Día 9 · Kochi', orden: 9, nombre: 'Castillo de Kochi', yen: '¥500', euro: '~3,10 €' },
    { grupo: 'Día 10 · Tokushima', orden: 10, nombre: 'Museo Awa Odori', yen: '¥500', euro: '~3,10 €' },
    { grupo: 'Día 11 · Valle de Iya', orden: 11, nombre: 'Puente de lianas Kazurabashi', yen: '¥550', euro: '~3,40 €' },
    { grupo: 'Día 12 · Kioto', orden: 12, nombre: 'Mirador de la Torre de Kioto', yen: '¥900', euro: '~5,55 €' },
    { grupo: 'Día 13 · Kioto', orden: 13, nombre: 'Templo Kiyomizudera', yen: '¥500', euro: '~3,10 €' },
    { grupo: 'Día 14 · Nagoya', orden: 14, nombre: 'Castillo de Nagoya', yen: '¥1.000', euro: '~6,15 €' },
    { grupo: 'Día 15 · Tottori', orden: 15, nombre: 'Museo de la Arena (Sand Museum)', yen: '¥800', euro: '~4,90 €' },
    { grupo: 'Día 16 · Kitakyushu', orden: 16, nombre: 'Castillo de Kokura (tarifa para visitantes no residentes)', yen: '¥500', euro: '~3,10 €' },
    { grupo: 'Día 17 · Fukuoka', orden: 17, nombre: 'Mirador de la Torre de Fukuoka', yen: '¥1.000', euro: '~6,15 €' },
    { grupo: 'Día 18 · Fukuoka', orden: 18, nombre: 'Galería Asia del Museo de Arte Asiático de Fukuoka', yen: '¥200', euro: '~1,25 €' },
    { grupo: 'Día 20 · Nagasaki (opcional, si hay tiempo)', orden: 20, nombre: 'Museo de la Bomba Atómica de Nagasaki', yen: '¥200', euro: '~1,25 €' }
];

function createActivityPrice(yen, euro) {
    const price = document.createElement('div');
    price.className = 'budget-activity-price';

    const yenAmount = document.createElement('strong');
    yenAmount.textContent = yen;

    const euroAmount = document.createElement('span');
    euroAmount.textContent = euro;

    price.append(yenAmount, euroAmount);
    return price;
}

function createActivityRow(activity) {
    const row = document.createElement('article');
    row.className = 'budget-activity-row';

    const name = document.createElement('h4');
    name.textContent = activity.nombre;
    row.appendChild(name);

    if (activity.opciones) {
        const options = document.createElement('div');
        options.className = 'budget-activity-options';

        activity.opciones.forEach(option => {
            const optionRow = document.createElement('div');
            optionRow.className = 'budget-activity-option';

            const optionName = document.createElement('span');
            optionName.textContent = option.nombre;

            optionRow.append(optionName, createActivityPrice(option.yen, option.euro));
            options.appendChild(optionRow);
        });

        row.appendChild(options);

        const note = document.createElement('p');
        note.className = 'budget-activity-note';
        note.textContent = activity.nota;
        row.appendChild(note);
        return row;
    }

    row.appendChild(createActivityPrice(activity.yen, activity.euro));
    return row;
}

function renderPaidActivities() {
    const container = document.getElementById('budgetActivityGroups');
    if (!container) return;

    const groups = new Map();
    actividadesPagadas.forEach(activity => {
        if (!groups.has(activity.grupo)) {
            groups.set(activity.grupo, { orden: activity.orden, actividades: [] });
        }
        groups.get(activity.grupo).actividades.push(activity);
    });

    const groupElements = [...groups.entries()]
        .sort(([, first], [, second]) => first.orden - second.orden)
        .map(([title, group]) => {
            const details = document.createElement('details');
            details.className = 'budget-activity-day';

            const summary = document.createElement('summary');
            const label = document.createElement('span');
            label.textContent = title;

            const count = document.createElement('span');
            count.className = 'budget-activity-count';
            count.textContent = `${group.actividades.length} ${group.actividades.length === 1 ? 'actividad' : 'actividades'}`;

            const chevron = document.createElement('span');
            chevron.className = 'budget-chevron';
            chevron.setAttribute('aria-hidden', 'true');
            chevron.textContent = '⌄';
            summary.append(label, count, chevron);

            const list = document.createElement('div');
            list.className = 'budget-activity-list';
            list.append(...group.actividades.map(createActivityRow));

            details.append(summary, list);
            return details;
        });

    container.replaceChildren(...groupElements);
}

renderPaidActivities();
