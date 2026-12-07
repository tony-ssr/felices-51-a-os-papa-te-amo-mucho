import type { PhotoCategory, PhotoItem } from '../types';

export interface CategoryMeta {
  id: 'destacadas' | PhotoCategory | 'todas';
  label: string;
}

export const PHOTO_CATEGORIES: CategoryMeta[] = [
  { id: 'destacadas', label: 'Destacadas' },
  { id: 'cumpleanos-50', label: 'Cumpleaños 50' },
  { id: 'vacaciones-atacames', label: 'Atacames 2026' },
  { id: 'graduacion-y-logros', label: 'Grados y Logros' },
  { id: 'campo-y-naturaleza', label: 'Campo y Raíces' },
  { id: 'celebraciones-especiales', label: 'Celebraciones' },
  { id: 'familia-y-hogar', label: 'Familia y Hogar' },
  { id: 'retratos-de-papa', label: 'Retratos Tuyos' },
  { id: 'todas', label: 'Todas (97)' },
];

export const PEOPLE_FILTERS = [
  'Todos',
  'Tú, papá',
  'Mi mamá Maricel',
  'Sara Sofía',
  'Yo (Antony Jr.)',
  'Mi abuela Elba',
  'Blue',
  'Rafa',
];

export const PHOTOS: PhotoItem[] = [
  {
    "id": "photo-01",
    "slug": "01-papa-joven-chaqueta-cuero",
    "thumb": "media/fotos/thumbs/01-papa-joven-chaqueta-cuero.webp",
    "full": "media/fotos/full/01-papa-joven-chaqueta-cuero.webp",
    "width": 1002,
    "height": 1600,
    "title": "Cuando eras joven con tu chaqueta de cuero",
    "dateLabel": "Años 90",
    "year": 1996,
    "category": "retratos-de-papa",
    "people": [
      "Tú, papá"
    ],
    "featured": true,
    "message": "Miro esta foto tuya de muchacho y ya se te notaba la mirada firme y tranquila. Desde joven empezaste a labrar con tus propias manos el camino que hoy nos sostiene."
  },
  {
    "id": "photo-02",
    "slug": "02-cumpleanos-13-sara-en-familia",
    "thumb": "media/fotos/thumbs/02-cumpleanos-13-sara-en-familia.webp",
    "full": "media/fotos/full/02-cumpleanos-13-sara-en-familia.webp",
    "width": 1600,
    "height": 1200,
    "title": "Los 13 años de mi hermana Sara",
    "dateLabel": "31 de julio de 2022",
    "year": 2022,
    "category": "celebraciones-especiales",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía"
    ],
    "featured": false,
    "message": "Aquí abrazas a mi mamá detrás de la torta de chocolate de Sara. Siempre encuentras la manera de volver alegre cualquier noche en nuestra casa."
  },
  {
    "id": "photo-03",
    "slug": "03-reconocimiento-universidad-mariana-antony-jr",
    "thumb": "media/fotos/thumbs/03-reconocimiento-universidad-mariana-antony-jr.webp",
    "full": "media/fotos/full/03-reconocimiento-universidad-mariana-antony-jr.webp",
    "width": 871,
    "height": 1090,
    "title": "Mi reconocimiento en la Universidad Mariana",
    "dateLabel": "2025",
    "year": 2025,
    "category": "graduacion-y-logros",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": true,
    "message": "Cada placa y cada logro que alcanzo en la universidad llevan tu esfuerzo detrás. Tenerlos a mi mamá, a Sara y a ti ahí conmigo vale más que cualquier premio."
  },
  {
    "id": "photo-04",
    "slug": "04-primera-comunion-sara-sofia",
    "thumb": "media/fotos/thumbs/04-primera-comunion-sara-sofia.webp",
    "full": "media/fotos/full/04-primera-comunion-sara-sofia.webp",
    "width": 720,
    "height": 726,
    "title": "Primera Comunión de mi hermana Sara",
    "dateLabel": "2018",
    "year": 2018,
    "category": "celebraciones-especiales",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": true,
    "message": "Qué elegantes nos pusimos los cuatro para acompañar a mi hermana en su Primera Comunión. Un día hermoso de fe y unión en nuestra familia."
  },
  {
    "id": "photo-05",
    "slug": "05-papa-y-mama-abrazados-banca",
    "thumb": "media/fotos/thumbs/05-papa-y-mama-abrazados-banca.webp",
    "full": "media/fotos/full/05-papa-y-mama-abrazados-banca.webp",
    "width": 720,
    "height": 732,
    "title": "Mi mamá y tú abrazados en la banca",
    "dateLabel": "2017",
    "year": 2017,
    "category": "familia-y-hogar",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel"
    ],
    "featured": true,
    "message": "Verte abrazando así a mi mamá con tanta calma me ha enseñado lo que significa querer, respetar y cuidar de verdad a la pareja."
  },
  {
    "id": "photo-06",
    "slug": "06-selfie-familiar-abuela-elba-arboles",
    "thumb": "media/fotos/thumbs/06-selfie-familiar-abuela-elba-arboles.webp",
    "full": "media/fotos/full/06-selfie-familiar-abuela-elba-arboles.webp",
    "width": 720,
    "height": 720,
    "title": "Tarde bajo los árboles con mi abuela Elba",
    "dateLabel": "2015",
    "year": 2015,
    "category": "campo-y-naturaleza",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)",
      "Mi abuela Elba"
    ],
    "featured": false,
    "message": "Sara y yo estábamos bien pequeños aquí, pero ya nos encantaba salir al campo contigo y con mi abuela Elba a respirar aire limpio."
  },
  {
    "id": "photo-07",
    "slug": "07-papa-y-antony-jr-nino-descansando",
    "thumb": "media/fotos/thumbs/07-papa-y-antony-jr-nino-descansando.webp",
    "full": "media/fotos/full/07-papa-y-antony-jr-nino-descansando.webp",
    "width": 960,
    "height": 720,
    "title": "Nosotros dos descansando cabeza con cabeza",
    "dateLabel": "2014",
    "year": 2014,
    "category": "familia-y-hogar",
    "people": [
      "Tú, papá",
      "Yo (Antony Jr.)"
    ],
    "featured": true,
    "message": "De niño me encantaba recostarme contigo y reírme a tu lado. Qué orgullo haber crecido sabiendo que mi papá también era mi mejor amigo."
  },
  {
    "id": "photo-08",
    "slug": "08-selfie-hogar-papa-abuela-elba",
    "thumb": "media/fotos/thumbs/08-selfie-hogar-papa-abuela-elba.webp",
    "full": "media/fotos/full/08-selfie-hogar-papa-abuela-elba.webp",
    "width": 720,
    "height": 564,
    "title": "En casa con mi abuela Elba",
    "dateLabel": "2016",
    "year": 2016,
    "category": "familia-y-hogar",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Yo (Antony Jr.)",
      "Mi abuela Elba"
    ],
    "featured": false,
    "message": "La ternura y el respeto con los que siempre cuidas a mi abuela Elba me enseñaron el verdadero valor de nuestras raíces."
  },
  {
    "id": "photo-09",
    "slug": "09-familia-alrededor-torta-infancia",
    "thumb": "media/fotos/thumbs/09-familia-alrededor-torta-infancia.webp",
    "full": "media/fotos/full/09-familia-alrededor-torta-infancia.webp",
    "width": 539,
    "height": 960,
    "title": "Los cuatro juntos frente a la torta",
    "dateLabel": "2015",
    "year": 2015,
    "category": "celebraciones-especiales",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Aquí nos rodeas a mi mamá, a Sara y a mí como si nos protegieras del mundo entero. Me da mucha nostalgia ver esta mesa de hace años."
  },
  {
    "id": "photo-10",
    "slug": "10-cena-fiesta-papa-mama-sara",
    "thumb": "media/fotos/thumbs/10-cena-fiesta-papa-mama-sara.webp",
    "full": "media/fotos/full/10-cena-fiesta-papa-mama-sara.webp",
    "width": 960,
    "height": 1280,
    "title": "Cena de fiesta con mi mamá y Sara",
    "dateLabel": "19 de mayo de 2019",
    "year": 2019,
    "category": "celebraciones-especiales",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía"
    ],
    "featured": false,
    "message": "Una cena bonita entre globos blancos y rosados. Contigo hasta los momentos sencillos alrededor de la mesa se quedan grabados."
  },
  {
    "id": "photo-11",
    "slug": "11-papa-en-el-pasto-con-perros",
    "thumb": "media/fotos/thumbs/11-papa-en-el-pasto-con-perros.webp",
    "full": "media/fotos/full/11-papa-en-el-pasto-con-perros.webp",
    "width": 1600,
    "height": 900,
    "title": "En el pasto consintiendo a nuestros perros",
    "dateLabel": "11 de octubre de 2023",
    "year": 2023,
    "category": "campo-y-naturaleza",
    "people": [
      "Tú, papá",
      "Rafa",
      "Luna"
    ],
    "featured": true,
    "message": "Sentado en el pasto bajo el sol acariciando a nuestros peluditos. Los animales siempre reconocen de una quién tiene buen corazón."
  },
  {
    "id": "photo-12",
    "slug": "12-familia-extendida-altar-iglesia-navidad",
    "thumb": "media/fotos/thumbs/12-familia-extendida-altar-iglesia-navidad.webp",
    "full": "media/fotos/full/12-familia-extendida-altar-iglesia-navidad.webp",
    "width": 1280,
    "height": 960,
    "title": "Navidad en el altar con tíos y abuelos",
    "dateLabel": "Diciembre de 2012",
    "year": 2012,
    "category": "celebraciones-especiales",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Familiares"
    ],
    "featured": false,
    "message": "Sara estaba chiquitita en brazos de mi mamá y ya estábamos reunidos con tíos y mayores dando gracias frente al altar navideño."
  },
  {
    "id": "photo-13",
    "slug": "13-desayuno-en-mesa-papa-hijos",
    "thumb": "media/fotos/thumbs/13-desayuno-en-mesa-papa-hijos.webp",
    "full": "media/fotos/full/13-desayuno-en-mesa-papa-hijos.webp",
    "width": 966,
    "height": 1288,
    "title": "Desayunando contigo y Sara en el campo",
    "dateLabel": "2020",
    "year": 2020,
    "category": "familia-y-hogar",
    "people": [
      "Tú, papá",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": true,
    "message": "Pocillos calientes de tinto, mesa sencilla de madera y nosotros tres sonriendo temprano. Ese desayuno contigo no lo cambio por nada."
  },
  {
    "id": "photo-14",
    "slug": "14-noche-luces-navidad-familia-corredor",
    "thumb": "media/fotos/thumbs/14-noche-luces-navidad-familia-corredor.webp",
    "full": "media/fotos/full/14-noche-luces-navidad-familia-corredor.webp",
    "width": 966,
    "height": 1288,
    "title": "Noche de luces navideñas en el corredor",
    "dateLabel": "Diciembre de 2022",
    "year": 2022,
    "category": "celebraciones-especiales",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Debajo de las guirnaldas de luces cálidas y la guadua del corredor, cerrando el año los cuatro juntos como tiene que ser."
  },
  {
    "id": "photo-15",
    "slug": "15-familia-alrededor-torta-infancia-alt",
    "thumb": "media/fotos/thumbs/15-familia-alrededor-torta-infancia-alt.webp",
    "full": "media/fotos/full/15-familia-alrededor-torta-infancia-alt.webp",
    "width": 728,
    "height": 1296,
    "title": "Otro disparo alegre de esa tarde",
    "dateLabel": "2015",
    "year": 2015,
    "category": "celebraciones-especiales",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Esas fotos rápidas donde nadie posa perfecto pero la alegría de estar los cuatro juntos se nos nota en toda la cara."
  },
  {
    "id": "photo-16",
    "slug": "16-paseo-finca-familia-abuela-elba",
    "thumb": "media/fotos/thumbs/16-paseo-finca-familia-abuela-elba.webp",
    "full": "media/fotos/full/16-paseo-finca-familia-abuela-elba.webp",
    "width": 1599,
    "height": 1200,
    "title": "Caminando por la finca con mi abuela Elba",
    "dateLabel": "5 de enero de 2025",
    "year": 2025,
    "category": "campo-y-naturaleza",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)",
      "Mi abuela Elba"
    ],
    "featured": true,
    "message": "Botas pantaneras, árboles altos y mi abuela Elba caminando con nosotros. En el campo es donde más te brilla la sonrisa, papá."
  },
  {
    "id": "photo-17",
    "slug": "17-carnaval-familia-y-tios-2025",
    "thumb": "media/fotos/thumbs/17-carnaval-familia-y-tios-2025.webp",
    "full": "media/fotos/full/17-carnaval-familia-y-tios-2025.webp",
    "width": 1599,
    "height": 1200,
    "title": "Seis de enero en el Carnaval",
    "dateLabel": "6 de enero de 2025",
    "year": 2025,
    "category": "celebraciones-especiales",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Familiares"
    ],
    "featured": false,
    "message": "Gozándonos el Carnaval de Negros y Blancos con tíos y familia, con poncho y alegría pura de nuestra tierra."
  },
  {
    "id": "photo-18",
    "slug": "18-papa-y-mama-carnaval-carroza-2025",
    "thumb": "media/fotos/thumbs/18-papa-y-mama-carnaval-carroza-2025.webp",
    "full": "media/fotos/full/18-papa-y-mama-carnaval-carroza-2025.webp",
    "width": 1599,
    "height": 1200,
    "title": "Mi mamá y tú frente a la carroza",
    "dateLabel": "6 de enero de 2025",
    "year": 2025,
    "category": "celebraciones-especiales",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel"
    ],
    "featured": true,
    "message": "Con la carroza del jaguar atrás y la espuma del carnaval en la cara de mi mamá. Me encanta verlos disfrutar así juntos."
  },
  {
    "id": "photo-19",
    "slug": "19-selfie-papa-y-antony-jr-camionetas",
    "thumb": "media/fotos/thumbs/19-selfie-papa-y-antony-jr-camionetas.webp",
    "full": "media/fotos/full/19-selfie-papa-y-antony-jr-camionetas.webp",
    "width": 1599,
    "height": 1200,
    "title": "Caminando los dos bajo el sol",
    "dateLabel": "23 de enero de 2025",
    "year": 2025,
    "category": "familia-y-hogar",
    "people": [
      "Tú, papá",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Otra foto de nosotros dos al aire libre. Cada vez que salgo contigo me siento respaldado por el mejor amigo que Dios me puso en la vida."
  },
  {
    "id": "photo-20",
    "slug": "20-quinceanos-sara-brindis-familia",
    "thumb": "media/fotos/thumbs/20-quinceanos-sara-brindis-familia.webp",
    "full": "media/fotos/full/20-quinceanos-sara-brindis-familia.webp",
    "width": 1600,
    "height": 1067,
    "title": "Brindando en los 15 años de mi hermana",
    "dateLabel": "Agosto de 2024",
    "year": 2024,
    "category": "celebraciones-especiales",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": true,
    "message": "Qué elegancia la de esa noche alzando la copa por los quince años de Sara. Te luciste de traje y corbata rosada acompañando a tu niña."
  },
  {
    "id": "photo-21",
    "slug": "21-quinceanos-sara-retrato-con-abuela-elba",
    "thumb": "media/fotos/thumbs/21-quinceanos-sara-retrato-con-abuela-elba.webp",
    "full": "media/fotos/full/21-quinceanos-sara-retrato-con-abuela-elba.webp",
    "width": 1600,
    "height": 1067,
    "title": "Los 15 años de Sara con mi abuela Elba",
    "dateLabel": "Agosto de 2024",
    "year": 2024,
    "category": "celebraciones-especiales",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)",
      "Mi abuela Elba"
    ],
    "featured": false,
    "message": "Con el arco de rosas, la torta de tres pisos y mi abuela Elba a nuestro lado celebrando una noche que jamás olvidaremos."
  },
  {
    "id": "photo-22",
    "slug": "22-papa-y-mama-abrazados-roca-campo",
    "thumb": "media/fotos/thumbs/22-papa-y-mama-abrazados-roca-campo.webp",
    "full": "media/fotos/full/22-papa-y-mama-abrazados-roca-campo.webp",
    "width": 722,
    "height": 1600,
    "title": "Abrazando a mi mamá entre la montaña",
    "dateLabel": "17 de octubre de 2026",
    "year": 2026,
    "category": "campo-y-naturaleza",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel"
    ],
    "featured": true,
    "message": "Rodeados del verde de nuestras lomas, abrazando a mi mamá sobre esa roca llena de musgo. Ustedes dos son mi mejor ejemplo de hogar."
  },
  {
    "id": "photo-23",
    "slug": "23-papa-descansando-con-gato-blue",
    "thumb": "media/fotos/thumbs/23-papa-descansando-con-gato-blue.webp",
    "full": "media/fotos/full/23-papa-descansando-con-gato-blue.webp",
    "width": 900,
    "height": 1600,
    "title": "Siesta tranquila con nuestro Blue",
    "dateLabel": "17 de noviembre de 2026",
    "year": 2026,
    "category": "familia-y-hogar",
    "people": [
      "Tú, papá",
      "Blue"
    ],
    "featured": true,
    "message": "Mira a nuestro viejo Blue dormido tan a gusto encima de tu pecho. Hasta los gatos sienten la paz tan bonita que transmites."
  },
  {
    "id": "photo-24",
    "slug": "24-papa-y-gato-blue-siesta-horizontal",
    "thumb": "media/fotos/thumbs/24-papa-y-gato-blue-siesta-horizontal.webp",
    "full": "media/fotos/full/24-papa-y-gato-blue-siesta-horizontal.webp",
    "width": 1600,
    "height": 900,
    "title": "Blue estirado dormido contigo",
    "dateLabel": "17 de noviembre de 2026",
    "year": 2026,
    "category": "familia-y-hogar",
    "people": [
      "Tú, papá",
      "Blue"
    ],
    "featured": false,
    "message": "Blue bien acurrucado debajo de tu mentón echando siesta. Seguro de él sacó mi gatita Aurora lo amarilla y consentida."
  },
  {
    "id": "photo-25",
    "slug": "25-abrazo-papa-y-abuela-en-el-campo-2019",
    "thumb": "media/fotos/thumbs/25-abrazo-papa-y-abuela-en-el-campo-2019.webp",
    "full": "media/fotos/full/25-abrazo-papa-y-abuela-en-el-campo-2019.webp",
    "width": 1200,
    "height": 1600,
    "title": "Tu abrazo a mi abuela en Año Nuevo",
    "dateLabel": "1 de enero de 2019",
    "year": 2019,
    "category": "familia-y-hogar",
    "people": [
      "Tú, papá",
      "Mi abuela Elba"
    ],
    "featured": false,
    "message": "Arrancando el 2019 con un abrazo lleno de cariño en el patio del campo. Esa nobleza de hijo que tienes con mi abuela me inspira mucho."
  },
  {
    "id": "photo-26",
    "slug": "26-papa-en-moto-honda-camino-rural-2019",
    "thumb": "media/fotos/thumbs/26-papa-en-moto-honda-camino-rural-2019.webp",
    "full": "media/fotos/full/26-papa-en-moto-honda-camino-rural-2019.webp",
    "width": 1600,
    "height": 1200,
    "title": "En tu moto Honda por las trochas del campo",
    "dateLabel": "1 de enero de 2019",
    "year": 2019,
    "category": "retratos-de-papa",
    "people": [
      "Tú, papá"
    ],
    "featured": true,
    "message": "Entre los maizales y las lomas verdes sobre tu moto Honda. Esta foto tuya muestra lo trabajador, libre y echado para adelante que eres."
  },
  {
    "id": "photo-27",
    "slug": "27-papa-y-mama-jardin-con-lirios-2019",
    "thumb": "media/fotos/thumbs/27-papa-y-mama-jardin-con-lirios-2019.webp",
    "full": "media/fotos/full/27-papa-y-mama-jardin-con-lirios-2019.webp",
    "width": 1200,
    "height": 1600,
    "title": "Entre lirios blancos y neblina andina",
    "dateLabel": "2 de junio de 2019",
    "year": 2019,
    "category": "campo-y-naturaleza",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel"
    ],
    "featured": false,
    "message": "Con la neblina bajando por la montaña y los lirios blancos florecidos a tu lado junto a mi mamá. Qué estampa tan bonita de nuestra tierra."
  },
  {
    "id": "photo-28",
    "slug": "28-papa-mama-y-sara-en-el-rio-2019",
    "thumb": "media/fotos/thumbs/28-papa-mama-y-sara-en-el-rio-2019.webp",
    "full": "media/fotos/full/28-papa-mama-y-sara-en-el-rio-2019.webp",
    "width": 1600,
    "height": 1200,
    "title": "Tarde de río con mi mamá y Sara",
    "dateLabel": "27 de junio de 2019",
    "year": 2019,
    "category": "campo-y-naturaleza",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía"
    ],
    "featured": false,
    "message": "Paseo de río entre los cerros rocosos con Sara pequeña alzando los brazos en el agua y mi mamá sonriendo atrás."
  },
  {
    "id": "photo-29",
    "slug": "29-familia-selfie-orilla-del-rio-2019",
    "thumb": "media/fotos/thumbs/29-familia-selfie-orilla-del-rio-2019.webp",
    "full": "media/fotos/full/29-familia-selfie-orilla-del-rio-2019.webp",
    "width": 1600,
    "height": 1200,
    "title": "En la orilla del río todos mojados",
    "dateLabel": "27 de junio de 2019",
    "year": 2019,
    "category": "campo-y-naturaleza",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Sol picante, peñascos detrás y nosotros recién salidos del agua. Esos paseos al río contigo son oro puro en mi memoria."
  },
  {
    "id": "photo-30",
    "slug": "30-papa-y-antony-jr-mirador-montanas-2019",
    "thumb": "media/fotos/thumbs/30-papa-y-antony-jr-mirador-montanas-2019.webp",
    "full": "media/fotos/full/30-papa-y-antony-jr-mirador-montanas-2019.webp",
    "width": 1200,
    "height": 1600,
    "title": "Nosotros dos frente a las montañas",
    "dateLabel": "1 de septiembre de 2019",
    "year": 2019,
    "category": "campo-y-naturaleza",
    "people": [
      "Tú, papá",
      "Yo (Antony Jr.)"
    ],
    "featured": true,
    "message": "Con el valle verde y el pueblo abajo en el horizonte. Siempre me enseñaste a mirar lejos sin olvidar jamás de dónde vengo."
  },
  {
    "id": "photo-31",
    "slug": "31-papa-y-sara-graduacion-escolar-2019",
    "thumb": "media/fotos/thumbs/31-papa-y-sara-graduacion-escolar-2019.webp",
    "full": "media/fotos/full/31-papa-y-sara-graduacion-escolar-2019.webp",
    "width": 1200,
    "height": 1600,
    "title": "El primer grado de mi hermana Sara",
    "dateLabel": "29 de noviembre de 2019",
    "year": 2019,
    "category": "graduacion-y-logros",
    "people": [
      "Tú, papá",
      "Sara Sofía"
    ],
    "featured": false,
    "message": "Qué porte el tuyo de traje negro abrazando a Sara con su toga azul. Desde pequeños nos hiciste sentir que estudiar valía cada madrugón."
  },
  {
    "id": "photo-32",
    "slug": "32-papa-en-cascada-del-bosque-2020",
    "thumb": "media/fotos/thumbs/32-papa-en-cascada-del-bosque-2020.webp",
    "full": "media/fotos/full/32-papa-en-cascada-del-bosque-2020.webp",
    "width": 1200,
    "height": 1600,
    "title": "En medio de la cascada del bosque",
    "dateLabel": "8 de enero de 2020",
    "year": 2020,
    "category": "campo-y-naturaleza",
    "people": [
      "Tú, papá"
    ],
    "featured": false,
    "message": "Con tus botas embarradas, bastón de madera y el agua cayendo por la piedra negra. Tú naciste para caminar montes y querer la naturaleza."
  },
  {
    "id": "photo-33",
    "slug": "33-papa-asando-carne-dia-madre-2020",
    "thumb": "media/fotos/thumbs/33-papa-asando-carne-dia-madre-2020.webp",
    "full": "media/fotos/full/33-papa-asando-carne-dia-madre-2020.webp",
    "width": 1200,
    "height": 1600,
    "title": "Asando la carne en el Día de la Madre",
    "dateLabel": "10 de mayo de 2020",
    "year": 2020,
    "category": "retratos-de-papa",
    "people": [
      "Tú, papá"
    ],
    "featured": false,
    "message": "Pendiente de la parrilla en el corredor para consentir a mi mamá y a nosotros con un buen asado. Siempre pendiente de que nada nos falte."
  },
  {
    "id": "photo-34",
    "slug": "34-selfie-familiar-dia-de-la-madre-2020",
    "thumb": "media/fotos/thumbs/34-selfie-familiar-dia-de-la-madre-2020.webp",
    "full": "media/fotos/full/34-selfie-familiar-dia-de-la-madre-2020.webp",
    "width": 1200,
    "height": 1600,
    "title": "Selfie en casa el Día de la Madre",
    "dateLabel": "10 de mayo de 2020",
    "year": 2020,
    "category": "familia-y-hogar",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Reunidos los cuatro en el corredor mientras hacías el asado. Incluso en los días de encierro de 2020 contigo nunca nos faltó alegría."
  },
  {
    "id": "photo-35",
    "slug": "35-papa-en-el-asador-junio-2020",
    "thumb": "media/fotos/thumbs/35-papa-en-el-asador-junio-2020.webp",
    "full": "media/fotos/full/35-papa-en-el-asador-junio-2020.webp",
    "width": 1200,
    "height": 1600,
    "title": "Nuestro maestro de la parrilla",
    "dateLabel": "22 de junio de 2020",
    "year": 2020,
    "category": "retratos-de-papa",
    "people": [
      "Tú, papá"
    ],
    "featured": false,
    "message": "Al día siguiente del Día del Padre y tú mismo consintiéndonos al pie del carbón. Así de generoso has sido toda tu vida, papá."
  },
  {
    "id": "photo-36",
    "slug": "36-reunion-familiar-cerveza-y-rafa-oscura-2020",
    "thumb": "media/fotos/thumbs/36-reunion-familiar-cerveza-y-rafa-oscura-2020.webp",
    "full": "media/fotos/full/36-reunion-familiar-cerveza-y-rafa-oscura-2020.webp",
    "width": 1600,
    "height": 1200,
    "title": "Charla al atardecer con los tíos y Rafa",
    "dateLabel": "28 de julio de 2020",
    "year": 2020,
    "category": "familia-y-hogar",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Rafa",
      "Familiares"
    ],
    "featured": false,
    "message": "Al caer la tarde junto al muro de piedra y el asador, conversando tranquilo con nuestros tíos mientras Rafa se acercaba a saludar."
  },
  {
    "id": "photo-37",
    "slug": "37-reunion-familiar-cerveza-y-rafa-2020",
    "thumb": "media/fotos/thumbs/37-reunion-familiar-cerveza-y-rafa-2020.webp",
    "full": "media/fotos/full/37-reunion-familiar-cerveza-y-rafa-2020.webp",
    "width": 1600,
    "height": 1200,
    "title": "Rafa moviendo la cola entre ustedes",
    "dateLabel": "28 de julio de 2020",
    "year": 2020,
    "category": "familia-y-hogar",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Rafa",
      "Familiares"
    ],
    "featured": false,
    "message": "Risas en el patio con tíos y nuestro perro Rafa siempre pegado a ti y a mi mamá."
  },
  {
    "id": "photo-38",
    "slug": "38-cumpleanos-11-sara-familia-y-rafa-2020",
    "thumb": "media/fotos/thumbs/38-cumpleanos-11-sara-familia-y-rafa-2020.webp",
    "full": "media/fotos/full/38-cumpleanos-11-sara-familia-y-rafa-2020.webp",
    "width": 1600,
    "height": 1200,
    "title": "Los 11 años de Sara con Rafa en brazos",
    "dateLabel": "28 de julio de 2020",
    "year": 2020,
    "category": "celebraciones-especiales",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)",
      "Rafa"
    ],
    "featured": true,
    "message": "Los cuatro celebrando a Sara en la sala mientras yo cargaba a nuestro perro Rafa como un bebé. En nuestra casa hasta los animales salen en la foto."
  },
  {
    "id": "photo-39",
    "slug": "39-selfie-papa-cumpleanos-sara-y-rafa-en-silla-2020",
    "thumb": "media/fotos/thumbs/39-selfie-papa-cumpleanos-sara-y-rafa-en-silla-2020.webp",
    "full": "media/fotos/full/39-selfie-papa-cumpleanos-sara-y-rafa-en-silla-2020.webp",
    "width": 1600,
    "height": 1200,
    "title": "Cuando Rafa se sentó en su propia silla",
    "dateLabel": "28 de julio de 2020",
    "year": 2020,
    "category": "celebraciones-especiales",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)",
      "Rafa"
    ],
    "featured": false,
    "message": "De las fotos más chistosas que tomaste: nuestro Rafa sentado bien formal en su silla en medio de mi mamá y yo."
  },
  {
    "id": "photo-40",
    "slug": "40-cena-familiar-cumpleanos-sara-2020",
    "thumb": "media/fotos/thumbs/40-cena-familiar-cumpleanos-sara-2020.webp",
    "full": "media/fotos/full/40-cena-familiar-cumpleanos-sara-2020.webp",
    "width": 1600,
    "height": 1200,
    "title": "Cena compartida en el cumpleaños de Sara",
    "dateLabel": "28 de julio de 2020",
    "year": 2020,
    "category": "celebraciones-especiales",
    "people": [
      "Tú, papá",
      "Sara Sofía",
      "Yo (Antony Jr.)",
      "Familiares"
    ],
    "featured": false,
    "message": "Patacones, carne, gaseosa y buenas charlas en la mesa. Nunca nos faltó un plato caliente gracias a todo lo que trabajas."
  },
  {
    "id": "photo-41",
    "slug": "41-antony-jr-y-papa-en-la-capilla-2020",
    "thumb": "media/fotos/thumbs/41-antony-jr-y-papa-en-la-capilla-2020.webp",
    "full": "media/fotos/full/41-antony-jr-y-papa-en-la-capilla-2020.webp",
    "width": 1600,
    "height": 1200,
    "title": "Tú y yo en la capilla",
    "dateLabel": "2 de agosto de 2020",
    "year": 2020,
    "category": "familia-y-hogar",
    "people": [
      "Tú, papá",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "En época de tapabocas, entrando juntos a agradecer por la salud y el bienestar de nuestra casa."
  },
  {
    "id": "photo-42",
    "slug": "42-cumpleanos-familiar-globo-azul-2021",
    "thumb": "media/fotos/thumbs/42-cumpleanos-familiar-globo-azul-2021.webp",
    "full": "media/fotos/full/42-cumpleanos-familiar-globo-azul-2021.webp",
    "width": 1600,
    "height": 1200,
    "title": "Festejando con los más pequeños de la familia",
    "dateLabel": "3 de abril de 2021",
    "year": 2021,
    "category": "celebraciones-especiales",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Familiares"
    ],
    "featured": false,
    "message": "Siempre listo para acompañar y alegrar los cumpleaños de los primos y sobrinos en familia."
  },
  {
    "id": "photo-43",
    "slug": "43-familia-trajes-tipicos-en-el-espejo-2021",
    "thumb": "media/fotos/thumbs/43-familia-trajes-tipicos-en-el-espejo-2021.webp",
    "full": "media/fotos/full/43-familia-trajes-tipicos-en-el-espejo-2021.webp",
    "width": 1200,
    "height": 1600,
    "title": "Con sombreros y trajes típicos frente al espejo",
    "dateLabel": "11 de septiembre de 2021",
    "year": 2021,
    "category": "familia-y-hogar",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": true,
    "message": "Qué alegría ver a los cuatro con camisas coloridas, trenzas y sombreros en el espejo. Orgullosos de nuestras costumbres del sur."
  },
  {
    "id": "photo-44",
    "slug": "44-piramide-humana-familiar-divertida-2021",
    "thumb": "media/fotos/thumbs/44-piramide-humana-familiar-divertida-2021.webp",
    "full": "media/fotos/full/44-piramide-humana-familiar-divertida-2021.webp",
    "width": 1200,
    "height": 1600,
    "title": "Nuestra pirámide humana en la sala",
    "dateLabel": "11 de septiembre de 2021",
    "year": 2021,
    "category": "familia-y-hogar",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": true,
    "message": "Tú y yo haciendo la base abajo mientras mi mamá y Sara se montaban encima entre carcajadas. Así eres tú: el soporte firme de toda nuestra casa."
  },
  {
    "id": "photo-45",
    "slug": "45-familia-cocinando-juntos-en-casa-2021",
    "thumb": "media/fotos/thumbs/45-familia-cocinando-juntos-en-casa-2021.webp",
    "full": "media/fotos/full/45-familia-cocinando-juntos-en-casa-2021.webp",
    "width": 1600,
    "height": 1200,
    "title": "Cocinando hombro a hombro contigo",
    "dateLabel": "11 de septiembre de 2021",
    "year": 2021,
    "category": "familia-y-hogar",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Los cuatro metidos en la cocina preparando la comida en equipo. Tú y yo pegados a la estufa como buenos cómplices."
  },
  {
    "id": "photo-46",
    "slug": "46-selfie-familiar-noche-en-la-sala-2021",
    "thumb": "media/fotos/thumbs/46-selfie-familiar-noche-en-la-sala-2021.webp",
    "full": "media/fotos/full/46-selfie-familiar-noche-en-la-sala-2021.webp",
    "width": 1600,
    "height": 1200,
    "title": "Noche tranquila en el sofá de casa",
    "dateLabel": "12 de septiembre de 2021",
    "year": 2021,
    "category": "familia-y-hogar",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Descansando juntos en la sala después de un fin de semana en familia. Cuando estamos los cuatro no hace falta nada más."
  },
  {
    "id": "photo-47",
    "slug": "47-cumpleanos-nocturno-jardin-familia",
    "thumb": "media/fotos/thumbs/47-cumpleanos-nocturno-jardin-familia.webp",
    "full": "media/fotos/full/47-cumpleanos-nocturno-jardin-familia.webp",
    "width": 1600,
    "height": 1200,
    "title": "Cumpleaños en el jardín bajo las luces",
    "dateLabel": "27 de julio de 2025",
    "year": 2025,
    "category": "celebraciones-especiales",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Luces cálidas colgadas entre los árboles y torta en el jardín para celebrar otra vuelta al sol de mi hermana Sara."
  },
  {
    "id": "photo-48",
    "slug": "48-selfie-atardecer-valle-papa-mama-hijo",
    "thumb": "media/fotos/thumbs/48-selfie-atardecer-valle-papa-mama-hijo.webp",
    "full": "media/fotos/full/48-selfie-atardecer-valle-papa-mama-hijo.webp",
    "width": 1600,
    "height": 1200,
    "title": "Atardecer dorado contigo y mi mamá",
    "dateLabel": "13 de agosto de 2025",
    "year": 2025,
    "category": "campo-y-naturaleza",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "El valle verde detrás, el cielo pintado de tarde y nosotros tres juntos en calma. De las tardes más bonitas del 2025."
  },
  {
    "id": "photo-49",
    "slug": "49-visita-familiar-cocina-abuela-elba",
    "thumb": "media/fotos/thumbs/49-visita-familiar-cocina-abuela-elba.webp",
    "full": "media/fotos/full/49-visita-familiar-cocina-abuela-elba.webp",
    "width": 1600,
    "height": 1200,
    "title": "En la cocina de mi abuela Elba",
    "dateLabel": "20 de septiembre de 2025",
    "year": 2025,
    "category": "familia-y-hogar",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)",
      "Mi abuela Elba"
    ],
    "featured": true,
    "message": "Paredes de barro, ollas colgadas y la sonrisa dulce de mi abuela Elba abrazada con nosotros. Aquí están nuestras raíces."
  },
  {
    "id": "photo-50",
    "slug": "50-graduacion-sara-alfombra-roja-padres",
    "thumb": "media/fotos/thumbs/50-graduacion-sara-alfombra-roja-padres.webp",
    "full": "media/fotos/full/50-graduacion-sara-alfombra-roja-padres.webp",
    "width": 750,
    "height": 938,
    "title": "El grado de bachiller de mi hermana Sara",
    "dateLabel": "29 de noviembre de 2025",
    "year": 2025,
    "category": "graduacion-y-logros",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía"
    ],
    "featured": true,
    "message": "Qué orgullo verte de traje oscuro caminando por la alfombra roja con Sara tomada de tu brazo y el de mi mamá."
  },
  {
    "id": "photo-51",
    "slug": "51-celebracion-torta-grado-sara-2025",
    "thumb": "media/fotos/thumbs/51-celebracion-torta-grado-sara-2025.webp",
    "full": "media/fotos/full/51-celebracion-torta-grado-sara-2025.webp",
    "width": 1600,
    "height": 1200,
    "title": "Celebrando en casa el grado de Sara",
    "dateLabel": "29 de noviembre de 2025",
    "year": 2025,
    "category": "graduacion-y-logros",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Con la torta de fresas y el birrete de Sara en la mesa, abrazados y felices por verla cumplir su meta."
  },
  {
    "id": "photo-52",
    "slug": "52-dia-velitas-familia-luces-navidad-1",
    "thumb": "media/fotos/thumbs/52-dia-velitas-familia-luces-navidad-1.webp",
    "full": "media/fotos/full/52-dia-velitas-familia-luces-navidad-1.webp",
    "width": 1600,
    "height": 1200,
    "title": "Prendiendo las velitas de diciembre",
    "dateLabel": "7 de diciembre de 2025",
    "year": 2025,
    "category": "celebraciones-especiales",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Primer intento de nuestra selfie con las velitas encendidas en el corredor lleno de luces navideñas."
  },
  {
    "id": "photo-53",
    "slug": "53-dia-velitas-familia-luces-navidad-2",
    "thumb": "media/fotos/thumbs/53-dia-velitas-familia-luces-navidad-2.webp",
    "full": "media/fotos/full/53-dia-velitas-familia-luces-navidad-2.webp",
    "width": 1600,
    "height": 1200,
    "title": "Noche de Velitas todos juntos",
    "dateLabel": "7 de diciembre de 2025",
    "year": 2025,
    "category": "celebraciones-especiales",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Pidiendo por tu salud y la de toda la familia días antes de celebrar tu cumpleaños número 50."
  },
  {
    "id": "photo-54",
    "slug": "54-cumpleanos-50-papa-sentado-con-maricel",
    "thumb": "media/fotos/thumbs/54-cumpleanos-50-papa-sentado-con-maricel.webp",
    "full": "media/fotos/full/54-cumpleanos-50-papa-sentado-con-maricel.webp",
    "width": 1200,
    "height": 1600,
    "title": "Tus 50 años abrazado a mi mamá",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel"
    ],
    "featured": false,
    "message": "Sentado frente a tu torta de fresas mientras mi mamá apoya su cabeza en ti con todo el cariño de los años vividos."
  },
  {
    "id": "photo-55",
    "slug": "55-cumpleanos-50-familia-completa-mesa",
    "thumb": "media/fotos/thumbs/55-cumpleanos-50-familia-completa-mesa.webp",
    "full": "media/fotos/full/55-cumpleanos-50-familia-completa-mesa.webp",
    "width": 1600,
    "height": 1200,
    "title": "La mesa de tu cumpleaños número 50",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Brindando los cuatro en casa por tu medio siglo de vida, entre globos y torta de fresas."
  },
  {
    "id": "photo-56",
    "slug": "56-cumpleanos-50-abrazo-papa-y-sara",
    "thumb": "media/fotos/thumbs/56-cumpleanos-50-abrazo-papa-y-sara.webp",
    "full": "media/fotos/full/56-cumpleanos-50-abrazo-papa-y-sara.webp",
    "width": 1200,
    "height": 1600,
    "title": "El abrazo de Sara en tus 50",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Tú, papá",
      "Sara Sofía"
    ],
    "featured": true,
    "message": "Mi hermana abrazándote con esa sonrisa tan tierna que siempre le sale cuando está pegadita a su papá."
  },
  {
    "id": "photo-57",
    "slug": "57-cumpleanos-50-papa-y-antony-junior",
    "thumb": "media/fotos/thumbs/57-cumpleanos-50-papa-y-antony-junior.webp",
    "full": "media/fotos/full/57-cumpleanos-50-papa-y-antony-junior.webp",
    "width": 1200,
    "height": 1600,
    "title": "Tú y yo hombro con hombro en tus 50",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Tú, papá",
      "Yo (Antony Jr.)"
    ],
    "featured": true,
    "message": "Esta foto nuestra la guardo como un tesoro, viejo. Padre e hijo sonriendo tranquilos la noche de tus 50 años."
  },
  {
    "id": "photo-58",
    "slug": "58-cumpleanos-50-papa-y-maricel-de-pie",
    "thumb": "media/fotos/thumbs/58-cumpleanos-50-papa-y-maricel-de-pie.webp",
    "full": "media/fotos/full/58-cumpleanos-50-papa-y-maricel-de-pie.webp",
    "width": 1200,
    "height": 1600,
    "title": "Mi mamá y tú frente a tu torta",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel"
    ],
    "featured": false,
    "message": "Rodeando a mi mamá con tu brazo igual que siempre, disfrutando la noche de tu cumpleaños."
  },
  {
    "id": "photo-59",
    "slug": "59-cumpleanos-50-beso-maricel-a-papa",
    "thumb": "media/fotos/thumbs/59-cumpleanos-50-beso-maricel-a-papa.webp",
    "full": "media/fotos/full/59-cumpleanos-50-beso-maricel-a-papa.webp",
    "width": 1200,
    "height": 1600,
    "title": "El beso de mi mamá en tus 50 años",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel"
    ],
    "featured": true,
    "message": "Cerraste los ojos con esa sonrisa tímida y feliz cuando mi mamá te dio un beso en la mejilla. Qué foto tan llena de amor."
  },
  {
    "id": "photo-60",
    "slug": "60-cumpleanos-50-papa-sonrisa-con-familiar",
    "thumb": "media/fotos/thumbs/60-cumpleanos-50-papa-sonrisa-con-familiar.webp",
    "full": "media/fotos/full/60-cumpleanos-50-papa-sonrisa-con-familiar.webp",
    "width": 1200,
    "height": 1600,
    "title": "La carcajada más grande de tus 50",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Tú, papá",
      "Familiares"
    ],
    "featured": false,
    "message": "Qué alegría tan contagiosa en tu cara esa noche rodeado de familia que te quiere mucho."
  },
  {
    "id": "photo-61",
    "slug": "61-cumpleanos-50-papa-maricel-y-familiar-1",
    "thumb": "media/fotos/thumbs/61-cumpleanos-50-papa-maricel-y-familiar-1.webp",
    "full": "media/fotos/full/61-cumpleanos-50-papa-maricel-y-familiar-1.webp",
    "width": 1200,
    "height": 1600,
    "title": "Acomodándonos para la foto en tus 50",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Familiares"
    ],
    "featured": false,
    "message": "Un segundito antes de mirar a la cámara, entre globos dorados y charla alegre en casa."
  },
  {
    "id": "photo-62",
    "slug": "62-cumpleanos-50-papa-maricel-y-familiar-2",
    "thumb": "media/fotos/thumbs/62-cumpleanos-50-papa-maricel-y-familiar-2.webp",
    "full": "media/fotos/full/62-cumpleanos-50-papa-maricel-y-familiar-2.webp",
    "width": 1200,
    "height": 1600,
    "title": "Celebrando en casa tus 50 años",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Familiares"
    ],
    "featured": false,
    "message": "Abrazado a mi mamá y a nuestra familiar querida mientras festejábamos tu día especial."
  },
  {
    "id": "photo-63",
    "slug": "63-cumpleanos-50-selfie-grupal-familia",
    "thumb": "media/fotos/thumbs/63-cumpleanos-50-selfie-grupal-familia.webp",
    "full": "media/fotos/full/63-cumpleanos-50-selfie-grupal-familia.webp",
    "width": 1600,
    "height": 1200,
    "title": "Selfie grupal alrededor de tu torta",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)",
      "Familiares"
    ],
    "featured": false,
    "message": "Apretaditos para salir todos en mi cámara delante de la torta y los globos. Así son las mejores celebraciones, en casa y sin poses."
  },
  {
    "id": "photo-64",
    "slug": "64-cumpleanos-50-papa-partiendo-torta-mirando",
    "thumb": "media/fotos/thumbs/64-cumpleanos-50-papa-partiendo-torta-mirando.webp",
    "full": "media/fotos/full/64-cumpleanos-50-papa-partiendo-torta-mirando.webp",
    "width": 1200,
    "height": 1600,
    "title": "Partiendo la torta de tus 50 años",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Tú, papá"
    ],
    "featured": true,
    "message": "Aquí te veo mirándome justo antes de partir la primera tajada de tus 50 años. Hoy celebramos los 51 con las mismas ganas."
  },
  {
    "id": "photo-65",
    "slug": "65-cumpleanos-50-papa-cortando-torta-fresas",
    "thumb": "media/fotos/thumbs/65-cumpleanos-50-papa-cortando-torta-fresas.webp",
    "full": "media/fotos/full/65-cumpleanos-50-papa-cortando-torta-fresas.webp",
    "width": 900,
    "height": 1600,
    "title": "Cortando el primer pedazo de tus 50",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Tú, papá"
    ],
    "featured": false,
    "message": "Bien concentrado partiendo tu torta de fresas mientras todos te cantábamos y te aplaudíamos."
  },
  {
    "id": "photo-66",
    "slug": "66-papa-en-hamaca-con-perrito-y-celular",
    "thumb": "media/fotos/thumbs/66-papa-en-hamaca-con-perrito-y-celular.webp",
    "full": "media/fotos/full/66-papa-en-hamaca-con-perrito-y-celular.webp",
    "width": 1200,
    "height": 1600,
    "title": "Descansando en la hamaca con compañía",
    "dateLabel": "3 de enero de 2026",
    "year": 2026,
    "category": "familia-y-hogar",
    "people": [
      "Tú, papá",
      "Luna"
    ],
    "featured": false,
    "message": "Tempranito en tu hamaca verde oliva mirando el celular mientras el perrito descansa acurrucado encima de tus piernas."
  },
  {
    "id": "photo-67",
    "slug": "67-papa-en-carretilla-con-abuela-elba-en-el-campo",
    "thumb": "media/fotos/thumbs/67-papa-en-carretilla-con-abuela-elba-en-el-campo.webp",
    "full": "media/fotos/full/67-papa-en-carretilla-con-abuela-elba-en-el-campo.webp",
    "width": 1200,
    "height": 1600,
    "title": "Tinto en carretilla con mi abuela Elba",
    "dateLabel": "3 de enero de 2026",
    "year": 2026,
    "category": "campo-y-naturaleza",
    "people": [
      "Tú, papá",
      "Mi abuela Elba"
    ],
    "featured": true,
    "message": "Sentado en la carretilla con tu sombrero vueltiao en la rodilla y el pocillo de café en la mano conversando con mi abuela Elba. Esta foto es pura esencia tuya."
  },
  {
    "id": "photo-68",
    "slug": "68-papa-y-abuela-elba-descanso-en-el-campo-2",
    "thumb": "media/fotos/thumbs/68-papa-y-abuela-elba-descanso-en-el-campo-2.webp",
    "full": "media/fotos/full/68-papa-y-abuela-elba-descanso-en-el-campo-2.webp",
    "width": 1200,
    "height": 1600,
    "title": "Pausa en la trocha con mi abuela Elba",
    "dateLabel": "3 de enero de 2026",
    "year": 2026,
    "category": "campo-y-naturaleza",
    "people": [
      "Tú, papá",
      "Mi abuela Elba"
    ],
    "featured": false,
    "message": "Otro instante de esa tarde de trabajo en el campo descansando con mi abuela Elba y el perro echado al lado."
  },
  {
    "id": "photo-69",
    "slug": "69-papa-y-antony-jr-balcon-hotel-atacames-horizontal",
    "thumb": "media/fotos/thumbs/69-papa-y-antony-jr-balcon-hotel-atacames-horizontal.webp",
    "full": "media/fotos/full/69-papa-y-antony-jr-balcon-hotel-atacames-horizontal.webp",
    "width": 1600,
    "height": 1200,
    "title": "Amanecer contigo en el balcón de Atacames",
    "dateLabel": "17 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Tú, papá",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Recién levantados en el balcón frente al mar de Ecuador. Qué emoción arrancar esas vacaciones juntos."
  },
  {
    "id": "photo-70",
    "slug": "70-papa-y-antony-jr-balcon-piscina-atacames",
    "thumb": "media/fotos/thumbs/70-papa-y-antony-jr-balcon-piscina-atacames.webp",
    "full": "media/fotos/full/70-papa-y-antony-jr-balcon-piscina-atacames.webp",
    "width": 1200,
    "height": 1600,
    "title": "Nosotros dos con las palmeras de Atacames",
    "dateLabel": "17 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Tú, papá",
      "Yo (Antony Jr.)"
    ],
    "featured": true,
    "message": "En el balcón del hotel con la piscina abajo y el mar brillante detrás. Qué gusto verte disfrutar ese viaje tan merecido."
  },
  {
    "id": "photo-71",
    "slug": "71-papa-caminando-hacia-el-mar-atacames",
    "thumb": "media/fotos/thumbs/71-papa-caminando-hacia-el-mar-atacames.webp",
    "full": "media/fotos/full/71-papa-caminando-hacia-el-mar-atacames.webp",
    "width": 1200,
    "height": 1600,
    "title": "Caminando descalzo hacia el mar",
    "dateLabel": "17 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Tú, papá"
    ],
    "featured": true,
    "message": "Caminando tranquilo sobre la arena húmeda mirando el mar inmenso de Atacames. Te merecías mil veces este respiro, papá."
  },
  {
    "id": "photo-72",
    "slug": "72-papa-y-mama-mirador-costa-atacames",
    "thumb": "media/fotos/thumbs/72-papa-y-mama-mirador-costa-atacames.webp",
    "full": "media/fotos/full/72-papa-y-mama-mirador-costa-atacames.webp",
    "width": 1200,
    "height": 1600,
    "title": "Mi mamá y tú en el mirador de Atacames",
    "dateLabel": "17 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel"
    ],
    "featured": true,
    "message": "Toda la bahía turquesa detrás y ustedes dos abrazados arriba en la loma. Me llena el corazón verte tan feliz con mi mamá."
  },
  {
    "id": "photo-73",
    "slug": "73-familia-completa-selfie-mirador-atacames",
    "thumb": "media/fotos/thumbs/73-familia-completa-selfie-mirador-atacames.webp",
    "full": "media/fotos/full/73-familia-completa-selfie-mirador-atacames.webp",
    "width": 1600,
    "height": 1200,
    "title": "Los cuatro en lo alto frente al mar",
    "dateLabel": "17 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Sol brillante, brisa de playa y nosotros cuatro mirando el Pacífico desde lo alto."
  },
  {
    "id": "photo-74",
    "slug": "74-papa-sonriendo-y-antony-jr-orilla-playa-atacames",
    "thumb": "media/fotos/thumbs/74-papa-sonriendo-y-antony-jr-orilla-playa-atacames.webp",
    "full": "media/fotos/full/74-papa-sonriendo-y-antony-jr-orilla-playa-atacames.webp",
    "width": 1600,
    "height": 1200,
    "title": "Tu sonrisa enorme en la orilla del mar",
    "dateLabel": "17 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Tú, papá",
      "Yo (Antony Jr.)",
      "Sara Sofía"
    ],
    "featured": true,
    "message": "Verte reír así de abierto conmigo mientras las olas rompen atrás y Sara camina por la orilla es de mis recuerdos favoritos del 2026."
  },
  {
    "id": "photo-75",
    "slug": "75-papa-y-antony-jr-parque-dinosaurios-atacames",
    "thumb": "media/fotos/thumbs/75-papa-y-antony-jr-parque-dinosaurios-atacames.webp",
    "full": "media/fotos/full/75-papa-y-antony-jr-parque-dinosaurios-atacames.webp",
    "width": 1600,
    "height": 1200,
    "title": "Paseando entre dinosaurios en Atacames",
    "dateLabel": "18 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Tú, papá",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Levantando el pulgar detrás tuyo entre palmeras y esculturas gigantes en nuestro segundo día de paseo."
  },
  {
    "id": "photo-76",
    "slug": "76-papa-retrato-piscina-elefante-parque-acuatico",
    "thumb": "media/fotos/thumbs/76-papa-retrato-piscina-elefante-parque-acuatico.webp",
    "full": "media/fotos/full/76-papa-retrato-piscina-elefante-parque-acuatico.webp",
    "width": 1200,
    "height": 1600,
    "title": "Pulgar arriba junto a la piscina",
    "dateLabel": "18 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Tú, papá"
    ],
    "featured": true,
    "message": "Con ese pulgar arriba que siempre haces cuando la estás pasando bien sin complicarte por nada."
  },
  {
    "id": "photo-77",
    "slug": "77-papa-y-mama-abrazados-piscina-elefante",
    "thumb": "media/fotos/thumbs/77-papa-y-mama-abrazados-piscina-elefante.webp",
    "full": "media/fotos/full/77-papa-y-mama-abrazados-piscina-elefante.webp",
    "width": 1200,
    "height": 1600,
    "title": "Abrazado a mi mamá junto a la cascada",
    "dateLabel": "18 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel"
    ],
    "featured": false,
    "message": "Mi mamá recostada en tu hombro junto a la piscina azul. Qué bien se sentía verlos descansar después de tanto trabajo."
  },
  {
    "id": "photo-78",
    "slug": "78-papa-y-mama-piscina-elefante-toma-2",
    "thumb": "media/fotos/thumbs/78-papa-y-mama-piscina-elefante-toma-2.webp",
    "full": "media/fotos/full/78-papa-y-mama-piscina-elefante-toma-2.webp",
    "width": 1200,
    "height": 1600,
    "title": "Postal de ustedes dos bajo las palmeras",
    "dateLabel": "18 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel"
    ],
    "featured": false,
    "message": "Con el puente de madera detrás y esa sonrisa serena que los acompaña siempre en los paseos."
  },
  {
    "id": "photo-79",
    "slug": "79-familia-completa-selfie-gorila-dinosaurio-parque",
    "thumb": "media/fotos/thumbs/79-familia-completa-selfie-gorila-dinosaurio-parque.webp",
    "full": "media/fotos/full/79-familia-completa-selfie-gorila-dinosaurio-parque.webp",
    "width": 1600,
    "height": 1200,
    "title": "Riendo los cuatro frente al gorila",
    "dateLabel": "18 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Gozando como niños frente a la estatua gigante de King Kong y el dinosaurio. Contigo todo paseo es diversión."
  },
  {
    "id": "photo-80",
    "slug": "80-papa-y-mama-frente-a-king-kong-puno-arriba",
    "thumb": "media/fotos/thumbs/80-papa-y-mama-frente-a-king-kong-puno-arriba.webp",
    "full": "media/fotos/full/80-papa-y-mama-frente-a-king-kong-puno-arriba.webp",
    "width": 1200,
    "height": 1600,
    "title": "Puño en alto frente a King Kong",
    "dateLabel": "18 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel"
    ],
    "featured": false,
    "message": "Levantando el puño con toda la energía mientras mi mamá te abraza. Qué espíritu tan joven tienes, papá."
  },
  {
    "id": "photo-81",
    "slug": "81-papa-y-mama-frente-a-king-kong-pulgar-arriba",
    "thumb": "media/fotos/thumbs/81-papa-y-mama-frente-a-king-kong-pulgar-arriba.webp",
    "full": "media/fotos/full/81-papa-y-mama-frente-a-king-kong-pulgar-arriba.webp",
    "width": 1200,
    "height": 1600,
    "title": "Sonriendo en el jardín tropical",
    "dateLabel": "18 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel"
    ],
    "featured": false,
    "message": "Otra foto bonita de ustedes dos antes de seguir caminando por el parque acuático."
  },
  {
    "id": "photo-82",
    "slug": "82-familia-y-familiares-restaurante-atacames",
    "thumb": "media/fotos/thumbs/82-familia-y-familiares-restaurante-atacames.webp",
    "full": "media/fotos/full/82-familia-y-familiares-restaurante-atacames.webp",
    "width": 1600,
    "height": 1200,
    "title": "Esperando el desayuno costeño en Atacames",
    "dateLabel": "19 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)",
      "Familiares"
    ],
    "featured": false,
    "message": "Afuera del restaurante en familia esperando el desayuno esmeraldeño antes de bajar otra vez a la playa."
  },
  {
    "id": "photo-83",
    "slug": "83-familia-frente-hotel-el-marques-atacames",
    "thumb": "media/fotos/thumbs/83-familia-frente-hotel-el-marques-atacames.webp",
    "full": "media/fotos/full/83-familia-frente-hotel-el-marques-atacames.webp",
    "width": 1600,
    "height": 1200,
    "title": "Afuera del Hotel El Marqués",
    "dateLabel": "19 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)",
      "Familiares"
    ],
    "featured": false,
    "message": "Despidiendo el último día frente al hotel con la maleta al hombro y el corazón lleno de buenos momentos."
  },
  {
    "id": "photo-84",
    "slug": "84-familia-en-letras-atacames-playa",
    "thumb": "media/fotos/thumbs/84-familia-en-letras-atacames-playa.webp",
    "full": "media/fotos/full/84-familia-en-letras-atacames-playa.webp",
    "width": 1600,
    "height": 1200,
    "title": "En las letras de I love Atacames",
    "dateLabel": "19 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)",
      "Familiares"
    ],
    "featured": true,
    "message": "La foto clásica frente a las letras de colores sobre la arena de Atacames. Enero de 2026 nos regaló un viaje inolvidable."
  },
  {
    "id": "photo-85",
    "slug": "85-graduacion-antony-jr-con-papa-y-abuela-elba",
    "thumb": "media/fotos/thumbs/85-graduacion-antony-jr-con-papa-y-abuela-elba.webp",
    "full": "media/fotos/full/85-graduacion-antony-jr-con-papa-y-abuela-elba.webp",
    "width": 1200,
    "height": 1600,
    "title": "Mi graduación contigo y mi abuela Elba",
    "dateLabel": "9 de mayo de 2026",
    "year": 2026,
    "category": "graduacion-y-logros",
    "people": [
      "Tú, papá",
      "Yo (Antony Jr.)",
      "Mi abuela Elba"
    ],
    "featured": true,
    "message": "Con mi diploma de Ingeniero de Sistemas de la Universidad Mariana entre tú y mi abuela Elba. Tú solo pudiste hacer la primaria, pero nos diste alas para llegar a la universidad."
  },
  {
    "id": "photo-86",
    "slug": "86-graduacion-antony-jr-con-papa-y-mama",
    "thumb": "media/fotos/thumbs/86-graduacion-antony-jr-con-papa-y-mama.webp",
    "full": "media/fotos/full/86-graduacion-antony-jr-con-papa-y-mama.webp",
    "width": 1200,
    "height": 1600,
    "title": "Los papás del nuevo ingeniero",
    "dateLabel": "9 de mayo de 2026",
    "year": 2026,
    "category": "graduacion-y-logros",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Yo (Antony Jr.)"
    ],
    "featured": true,
    "message": "Este título profesional es más tuyo y de mi mamá que mío. Cada sacrificio tuyo se volvió realidad en este abrazo."
  },
  {
    "id": "photo-87",
    "slug": "87-graduacion-antony-jr-familia-completa",
    "thumb": "media/fotos/thumbs/87-graduacion-antony-jr-familia-completa.webp",
    "full": "media/fotos/full/87-graduacion-antony-jr-familia-completa.webp",
    "width": 1200,
    "height": 1600,
    "title": "Los cuatro celebrando mi graduación",
    "dateLabel": "9 de mayo de 2026",
    "year": 2026,
    "category": "graduacion-y-logros",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": true,
    "message": "Frente al arco de globos dorados y negros con mi diploma en la mesa. Qué orgullo tan grande sentirte tan feliz por mí."
  },
  {
    "id": "photo-88",
    "slug": "88-graduacion-antony-jr-familia-completa-2",
    "thumb": "media/fotos/thumbs/88-graduacion-antony-jr-familia-completa-2.webp",
    "full": "media/fotos/full/88-graduacion-antony-jr-familia-completa-2.webp",
    "width": 1200,
    "height": 1600,
    "title": "Con el pastel de mi grado en casa",
    "dateLabel": "9 de mayo de 2026",
    "year": 2026,
    "category": "graduacion-y-logros",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Con la torta del birrete y el koala graduado, rodeado de las tres personas por las que vale luchar todos los días."
  },
  {
    "id": "photo-89",
    "slug": "89-papa-cargando-a-antony-jr-graduado",
    "thumb": "media/fotos/thumbs/89-papa-cargando-a-antony-jr-graduado.webp",
    "full": "media/fotos/full/89-papa-cargando-a-antony-jr-graduado.webp",
    "width": 1200,
    "height": 1600,
    "title": "Cuando me cargaste en brazos ya graduado",
    "dateLabel": "9 de mayo de 2026",
    "year": 2026,
    "category": "graduacion-y-logros",
    "people": [
      "Tú, papá",
      "Yo (Antony Jr.)"
    ],
    "featured": true,
    "message": "Ya con traje, corbata y diploma universitario, y todavía tienes la fuerza y la alegría para cargarme como cuando era chiquito. Mi foto favorita del mundo."
  },
  {
    "id": "photo-90",
    "slug": "90-papa-abuela-elba-y-antony-jr-en-el-campo",
    "thumb": "media/fotos/thumbs/90-papa-abuela-elba-y-antony-jr-en-el-campo.webp",
    "full": "media/fotos/full/90-papa-abuela-elba-y-antony-jr-en-el-campo.webp",
    "width": 1600,
    "height": 1200,
    "title": "Al día siguiente del grado en el campo",
    "dateLabel": "10 de mayo de 2026",
    "year": 2026,
    "category": "campo-y-naturaleza",
    "people": [
      "Tú, papá",
      "Yo (Antony Jr.)",
      "Mi abuela Elba"
    ],
    "featured": true,
    "message": "Apenas un día después de graduarme volvimos donde mi abuela Elba entre flores rojas y casa de barro. Nunca olvidamos nuestra tierra."
  },
  {
    "id": "photo-91",
    "slug": "91-reunion-familiar-nocturna-con-regalos",
    "thumb": "media/fotos/thumbs/91-reunion-familiar-nocturna-con-regalos.webp",
    "full": "media/fotos/full/91-reunion-familiar-nocturna-con-regalos.webp",
    "width": 1600,
    "height": 1200,
    "title": "Compartiendo detalles en familia",
    "dateLabel": "24 de mayo de 2026",
    "year": 2026,
    "category": "celebraciones-especiales",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Yo (Antony Jr.)",
      "Familiares"
    ],
    "featured": false,
    "message": "Noche de regalos y flores en casa. Tú siempre ahí acompañando cada encuentro que une a nuestra gente."
  },
  {
    "id": "photo-92",
    "slug": "92-almuerzo-familiar-restaurante-2019",
    "thumb": "media/fotos/thumbs/92-almuerzo-familiar-restaurante-2019.webp",
    "full": "media/fotos/full/92-almuerzo-familiar-restaurante-2019.webp",
    "width": 1600,
    "height": 1200,
    "title": "Almuerzo familiar de mayo de 2019",
    "dateLabel": "12 de mayo de 2019",
    "year": 2019,
    "category": "familia-y-hogar",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Tu pulgar arriba mientras almorzábamos los cuatro en aquel Día de la Madre de 2019. Qué rápido pasa el tiempo."
  },
  {
    "id": "photo-93",
    "slug": "93-papa-y-antony-jr-bajo-los-arboles-2019",
    "thumb": "media/fotos/thumbs/93-papa-y-antony-jr-bajo-los-arboles-2019.webp",
    "full": "media/fotos/full/93-papa-y-antony-jr-bajo-los-arboles-2019.webp",
    "width": 1600,
    "height": 1200,
    "title": "Abrazándote bajo los árboles en 2019",
    "dateLabel": "27 de junio de 2019",
    "year": 2019,
    "category": "campo-y-naturaleza",
    "people": [
      "Tú, papá",
      "Yo (Antony Jr.)"
    ],
    "featured": false,
    "message": "Yo todavía en el colegio abrazándote fuerte bajo la sombra. Desde siempre has sido mi respaldo y mi amigo."
  },
  {
    "id": "photo-94",
    "slug": "94-papa-selfie-piscina-y-montanas-2019",
    "thumb": "media/fotos/thumbs/94-papa-selfie-piscina-y-montanas-2019.webp",
    "full": "media/fotos/full/94-papa-selfie-piscina-y-montanas-2019.webp",
    "width": 1600,
    "height": 1200,
    "title": "Tu selfie entre palmeras y montañas",
    "dateLabel": "27 de junio de 2019",
    "year": 2019,
    "category": "retratos-de-papa",
    "people": [
      "Tú, papá"
    ],
    "featured": false,
    "message": "Una foto tuya en aquel paseo soleado de mitad de año entre cerros altos y palmeras."
  },
  {
    "id": "photo-95",
    "slug": "95-papa-y-mama-junto-al-rio-y-acantilados-2019",
    "thumb": "media/fotos/thumbs/95-papa-y-mama-junto-al-rio-y-acantilados-2019.webp",
    "full": "media/fotos/full/95-papa-y-mama-junto-al-rio-y-acantilados-2019.webp",
    "width": 1200,
    "height": 1600,
    "title": "Mi mamá y tú frente a los peñascos del río",
    "dateLabel": "27 de junio de 2019",
    "year": 2019,
    "category": "campo-y-naturaleza",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel"
    ],
    "featured": true,
    "message": "Qué fotografía tan limpia de mi mamá y tú junto al río y las rocas gigantes. Puro aire libre y cariño verdadero."
  },
  {
    "id": "photo-96",
    "slug": "96-papa-y-mama-junto-al-rio-y-acantilados-2019-2",
    "thumb": "media/fotos/thumbs/96-papa-y-mama-junto-al-rio-y-acantilados-2019-2.webp",
    "full": "media/fotos/full/96-papa-y-mama-junto-al-rio-y-acantilados-2019-2.webp",
    "width": 1200,
    "height": 1600,
    "title": "Otro abrazo frente al cañón del río",
    "dateLabel": "27 de junio de 2019",
    "year": 2019,
    "category": "campo-y-naturaleza",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel"
    ],
    "featured": false,
    "message": "Segundos después en la misma orilla del río guardando otro recuerdo lindo de ustedes dos."
  },
  {
    "id": "photo-97",
    "slug": "97-cumpleanos-50-papa-familia-completa",
    "thumb": "media/fotos/thumbs/97-cumpleanos-50-papa-familia-completa.webp",
    "full": "media/fotos/full/97-cumpleanos-50-papa-familia-completa.webp",
    "width": 1600,
    "height": 1200,
    "title": "Nuestra foto favorita de tus 50 años",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Tú, papá",
      "Mi mamá Maricel",
      "Sara Sofía",
      "Yo (Antony Jr.)"
    ],
    "featured": true,
    "message": "Nuestra foto insignia en casa: tú con tu chaqueta verde oliva abrazando a mi mamá, a Sara y a mí frente a tu torta de 50. Ahora vamos por tus 51."
  }
];
