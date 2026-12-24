const viajeData = [
    {
        id: "nagasaki",
        day: 1,
        title: "Nagasaki: La Puerta al Mundo",
        location: "Nagasaki",
        story: "Tu aventura comienza en Nagasaki: recorre las callejuelas que descienden hacia el puerto, entre barrios históricos e influencias de otros mundos. Al caer la tarde, busca las primeras vistas de la bahía.",
        sleep: "APA Hotel Nagasaki.",
        missions: [
            "Crisol de culturas. Probar el champon, el plato de fideos local nacido de la influencia china en el puerto.",
            "Cruce de caminos. Pasear por el puente de piedra Meganebashi y buscar la piedra con forma de corazón.",
            "Noche en la bahía. Si queda tiempo, subir al mirador del monte Inasa para ver la ciudad iluminada."
        ]
    },
    {
        id: "kumamoto",
        day: 2,
        title: "Rumbo a Kumamoto",
        location: "Nagasaki → Kumamoto",
        story: "Deja Nagasaki y pon rumbo a Kumamoto: hoy la carretera te lleva al corazón de Kyushu. Al llegar, cambia el volante por un paseo entre las murallas del castillo y los sabores locales.",
        sleep: "New Gaea Ekimae.",
        missions: [
            "Titán de piedra. Visitar el castillo de Kumamoto y conocer su historia y restauración.",
            "El oso más famoso. Encontrar una estatua o una referencia a Kumamon por la ciudad.",
            "Dulce local. Probar el Ikinari Dango, preparado con boniato y pasta dulce de judías."
        ]
    },
    {
        id: "kagoshima",
        day: 3,
        title: "Kagoshima: Satsuma y Sakurajima",
        location: "Kumamoto → Kagoshima",
        story: "Sigue hacia el sur hasta Kagoshima, con Sakurajima asomando al otro lado de la bahía. Reserva un momento para Sengan-en y saborea el carácter de la antigua Satsuma.",
        sleep: "Hotel Livemax Kagoshima. La reserva incluye la noche 3, custodia de equipaje durante la noche 4 y la noche 5.",
        missions: [
            "Jardín de los Shimadzu. Recorrer Sengan-en y conocer la historia de la familia que gobernó Satsuma.",
            "Vista volcánica. Contemplar Sakurajima desde un mirador de la ciudad o desde la bahía.",
            "Sabor de Kagoshima. Probar el kurobuta, el cerdo negro característico de la prefectura."
        ]
    },
    {
        id: "yakushima",
        day: 4,
        title: "Yakushima: El Bosque Encantado",
        location: "Yakushima",
        story: "Desde Kagoshima, embarca rumbo a Yakushima: el asfalto da paso a senderos entre cedros gigantes, musgo y niebla. Elige una caminata que encaje con el ferry y las condiciones del día.",
        sleep: "Daichan House.",
        missions: [
            "Espíritus del bosque. Explorar Shiratani Unsuikyo, si el tiempo y las condiciones de la ruta lo permiten.",
            "Gigantes milenarios. Observar los cedros yakusugi y aprender sobre la naturaleza protegida de la isla.",
            "Sabor isleño. Probar el pescado volador (tobiuo) o el shochu local."
        ]
    },
    {
        id: "kagoshima",
        day: 5,
        title: "Regreso a Kagoshima",
        location: "Yakushima → Kagoshima",
        story: "Despídete de los bosques de Yakushima y vuelve en ferry a Kagoshima. Recupera el coche y el equipaje, y deja que el resto de la jornada siga el ritmo de la travesía.",
        sleep: "Hotel Livemax Kagoshima.",
        missions: [
            "Regreso al puerto. Dejar margen para el ferry y recoger el equipaje guardado en Kagoshima.",
            "Paseo tranquilo. Recorrer Tenmonkan o el paseo marítimo si queda tiempo.",
            "Cena local. Probar otra especialidad de la prefectura antes de continuar la ruta."
        ]
    },
    {
        id: "beppu",
        day: 6,
        title: "Beppu: Aguas Termales y Paisajes Volcánicos",
        location: "Kagoshima → Beppu",
        story: "Pon rumbo al norte, de Kagoshima a Beppu, y siente cómo cambia el paisaje mientras atraviesas Kyushu. Al final te esperan las aguas termales y el vapor que envuelve la ciudad.",
        sleep: "Onsenyado Hamayu.",
        missions: [
            "Llegada a Beppu. Pasear por la ciudad y reconocer sus fuentes termales.",
            "Un baño reparador. Disfrutar de un onsen siguiendo las normas locales.",
            "Cocina geotérmica. Probar un plato preparado al vapor de las aguas termales, si está disponible."
        ]
    },
    {
        id: "hofu",
        day: 7,
        title: "De Beppu a Hofu",
        location: "Beppu → Hofu",
        story: "Empieza entre los vapores de Beppu y continúa hasta Hofu, en Yamaguchi: combina una última visita a los jigoku con un nuevo tramo de carretera. Al llegar, descubre Hofu Tenmangu y el ambiente tranquilo de la ciudad.",
        sleep: "APA Yamaguchi Hofu.",
        missions: [
            "Colores de Beppu. Visitar algunos de los estanques termales de Jigoku Meguri.",
            "Santuario de Hofu. Conocer Hofu Tenmangu, uno de los santuarios Tenmangu más antiguos de Japón.",
            "Pausa de carretera. Probar algún producto local de Yamaguchi durante el trayecto."
        ]
    },
    {
        id: "matsuyama",
        day: 8,
        title: "Matsuyama: Castillo y Dogo Onsen",
        location: "Hofu → Matsuyama",
        story: "Deja Hofu y avanza hasta Matsuyama, cruzando hacia Shikoku según la ruta que elijas. Termina el día entre la historia del castillo y las aguas de Dogo Onsen.",
        sleep: "Fujiya.",
        missions: [
            "Castillo original. Subir al castillo de Matsuyama y visitar su torre principal.",
            "Baño histórico. Conocer Dogo Onsen y elegir una modalidad de entrada disponible ese día.",
            "Dulce de la ciudad. Probar un botchan dango, típico de Matsuyama."
        ]
    },
    {
        id: "kochi",
        day: 9,
        title: "Kochi: El Corazón de Shikoku",
        location: "Matsuyama → Kochi",
        story: "Cruza el interior montañoso de Shikoku rumbo a Kochi, donde la costa y la cultura del bonito marcan otro capítulo de la ruta. Al llegar, piérdete entre el castillo y el bullicio del mercado Hirome.",
        sleep: "APA Kochi.",
        missions: [
            "Castillo de Kochi. Recorrer el castillo y sus alrededores.",
            "Fuego y bonito. Probar el katsuo no tataki, bonito sellado tradicionalmente con paja.",
            "Mercado de Hirome. Explorar sus puestos y elegir algo de la gastronomía local."
        ]
    },
    {
        id: "tokushima",
        day: 10,
        title: "Tokushima: La Ciudad del Awa Odori",
        location: "Kochi → Tokushima",
        story: "Pon rumbo al este de Shikoku hasta Tokushima. Tras la carretera, descubre el ritmo del Awa Odori y prueba la cocina local antes de descansar.",
        sleep: "AWA Hotel Business & Budget.",
        missions: [
            "Awa Odori. Descubrir la historia de la danza tradicional en su museo.",
            "Ramen de Tokushima. Probar su caldo oscuro con cerdo y huevo.",
            "Paseo urbano. Recorrer el centro y las orillas del río al final del día."
        ]
    },
    {
        id: "tokushima",
        day: 11,
        title: "Valle de Iya: Puentes y Montañas",
        location: "Excursión desde Tokushima",
        story: "Hoy cambias la ciudad por las montañas del valle de Iya: cruza Kazurabashi y déjate acompañar por ríos y gargantas. Vuelve a dormir a Tokushima, calculando bien el tiempo de la ruta.",
        sleep: "Business Hotel Minshuku Minato.",
        missions: [
            "Puente de lianas. Cruzar Kazurabashi con cuidado y respetar las indicaciones del lugar.",
            "Paisaje de montaña. Disfrutar de los miradores y caminos accesibles según el tiempo disponible.",
            "Regreso a Tokushima. Salir con margen para volver antes del anochecer."
        ]
    },
    {
        id: "kioto",
        day: 12,
        title: "Rumbo a Kioto",
        location: "Tokushima → Kioto",
        story: "Despídete de Shikoku y cruza hacia Kioto, atravesando puentes y paisajes del mar Interior de Seto. Al llegar, deja el coche y estrena la antigua capital con un paseo al atardecer.",
        sleep: "Ebisu Ryokan.",
        missions: [
            "Cruce entre islas. Disfrutar del paisaje durante el trayecto hacia Kioto.",
            "Primer paseo. Recorrer una zona cercana al alojamiento sin sobrecargar el día.",
            "Cena de bienvenida. Probar una especialidad de Kioto o una comida sencilla de temporada."
        ]
    },
    {
        id: "maizuru",
        day: 13,
        title: "Maizuru: Puerto y Memoria",
        location: "Kioto → Maizuru",
        story: "Deja atrás los templos de Kioto y pon rumbo a la costa de Maizuru. Te esperan el aire del mar de Japón, el puerto y los almacenes de ladrillo rojo.",
        sleep: "Gateway Maizuru.",
        missions: [
            "Ladrillo rojo. Visitar el parque de almacenes de Maizuru y sus exposiciones, si están abiertas.",
            "Ciudad portuaria. Pasear por el puerto y conocer su relación con el mar.",
            "Producto local. Probar pescado o marisco de la zona."
        ]
    },
    {
        id: "toyooka",
        day: 14,
        title: "Toyooka y Kinosaki Onsen",
        location: "Maizuru → Toyooka",
        story: "Continúa hasta Toyooka y acércate a Kinosaki Onsen si el horario lo permite. Cambia carretera por calles termales y descubre la naturaleza de esta región.",
        sleep: "Hotel Livemax Toyooka.",
        missions: [
            "Paseo termal. Si encaja en el horario, visitar Kinosaki Onsen y recorrer sus calles.",
            "Cigüeñas de Toyooka. Descubrir los esfuerzos locales para proteger la cigüeña oriental.",
            "Descanso. Reservar tiempo para recuperarse antes de continuar hacia la región de San'in."
        ]
    },
    {
        id: "matsue",
        day: 15,
        title: "Tottori y Matsue",
        location: "Toyooka → Tottori → Matsue",
        story: "En camino a Matsue, haz una parada en Tottori para caminar sobre las dunas frente al mar y visitar el Museo de la Arena. Después, sigue hacia Matsue y la región de San'in.",
        sleep: "Matsue Universal Hotel.",
        missions: [
            "Dunas frente al mar. Pasear por las dunas de Tottori y disfrutar del paisaje costero.",
            "Museo de la Arena. Visitar sus esculturas, si está abierto.",
            "Llegada a Matsue. Dar un primer paseo por la ciudad al terminar el trayecto."
        ]
    },
    {
        id: "kitakyushu",
        day: 16,
        title: "Kitakyushu: Castillo y Puerto",
        location: "Matsue → Kitakyushu",
        story: "Hoy te espera un largo trayecto desde Matsue hasta Kitakyushu: sal con tiempo, elige las pausas con calma y disfruta cómo la ruta te devuelve a Kyushu. Al llegar, explora Kokura o descansa.",
        sleep: "Hotel Livemax Kokura Ekimae.",
        missions: [
            "Kokura. Recorrer el centro de la ciudad y conocer el entorno del castillo.",
            "Mojiko Retro. Si el horario y el trayecto lo permiten, visitar el distrito portuario histórico.",
            "Descanso. Prepararse para las dos noches siguientes en Fukuoka."
        ]
    },
    {
        id: "fukuoka",
        day: 17,
        title: "Fukuoka: Hakata y los Yatai",
        location: "Kitakyushu → Fukuoka",
        story: "Deja Kitakyushu y recorre el tramo hasta Fukuoka. Una vez instalado, sumérgete en Hakata: templos, calles vivas y una cena en los yatai.",
        sleep: "Hotel New Gaea Yakuin.",
        missions: [
            "Hakata ramen. Probar el ramen tonkotsu y, si apetece, pedir una ración extra de fideos.",
            "Templos urbanos. Visitar alguno de los templos del centro, como Tochoji.",
            "Cena en un yatai. Acercarse a los puestos callejeros y probar una especialidad local."
        ]
    },
    {
        id: "fukuoka",
        day: 18,
        title: "Fukuoka: Una Segunda Jornada",
        location: "Fukuoka",
        story: "Tienes un día más en Fukuoka: úsalo para descubrir a tu ritmo sus museos, miradores y barrios, o aventurarte en una excursión cercana. Guarda la noche para despedirte de la cocina local.",
        sleep: "Hotel New Gaea Yakuin.",
        missions: [
            "Vistas de la bahía. Subir a la Torre de Fukuoka si el tiempo acompaña.",
            "Arte y cultura. Visitar una exposición o museo de la ciudad.",
            "Última noche en Fukuoka. Disfrutar de una cena tranquila antes del regreso a Nagasaki."
        ]
    },
    {
        id: "nagasaki",
        day: 19,
        title: "Regreso a Nagasaki",
        location: "Fukuoka → Nagasaki",
        story: "Vuelve desde Fukuoka a Nagasaki y siente cómo el viaje cierra el círculo en la ciudad donde empezó. Al llegar, pasea por el puerto o regresa a un rincón que quieras recordar.",
        sleep: "APA Hotel Nagasaki Dejima.",
        missions: [
            "Dejima. Recorrer la antigua isla comercial y sus edificios históricos.",
            "Sabores de Nagasaki. Probar el castella o el sara udon.",
            "Paseo por el puerto. Disfrutar de una última tarde en la ciudad."
        ]
    },
    {
        id: "nagasaki",
        day: 20,
        title: "Nagasaki: Último Día de Ruta",
        location: "Nagasaki",
        story: "Tu última jornada de ruta te espera en Nagasaki: saborea con calma tus lugares favoritos, busca algún recuerdo y prepara el regreso. Esta noche sigues en la ciudad; revisa el horario del vuelo para organizar el traslado al aeropuerto.",
        sleep: "APA Hotel Nagasaki Dejima.",
        missions: [
            "Jardín Glover. Visitar sus residencias históricas y vistas del puerto, si aún está pendiente.",
            "Compras finales. Buscar recuerdos y preparar las maletas con tiempo.",
            "Cierre del viaje. Elegir una foto y un recuerdo favorito de la ruta por Japón."
        ]
    }
];
