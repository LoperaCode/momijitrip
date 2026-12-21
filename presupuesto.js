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
