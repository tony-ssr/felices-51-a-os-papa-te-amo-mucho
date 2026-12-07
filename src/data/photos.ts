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
  { id: 'retratos-de-papa', label: 'Retratos de Papá' },
  { id: 'todas', label: 'Todas (97)' },
];

export const PEOPLE_FILTERS = [
  'Todos',
  'Papá Antony',
  'Mamá Maricel',
  'Sara Sofía',
  'Antony Jr.',
  'Abuela Elba',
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
    "title": "Papá en su juventud",
    "dateLabel": "Años 90",
    "year": 1996,
    "category": "retratos-de-papa",
    "people": [
      "Papá Antony"
    ],
    "featured": true,
    "message": "Tu mirada serena ya estaba ahí desde muchacho. Con esa chaqueta de cuero y las ganas de salir adelante, empezaste a construir el camino que hoy disfrutamos."
  },
  {
    "id": "photo-02",
    "slug": "02-cumpleanos-13-sara-en-familia",
    "thumb": "media/fotos/thumbs/02-cumpleanos-13-sara-en-familia.webp",
    "full": "media/fotos/full/02-cumpleanos-13-sara-en-familia.webp",
    "width": 1600,
    "height": 1200,
    "title": "Los 13 años de Sara en casa",
    "dateLabel": "31 de julio de 2022",
    "year": 2022,
    "category": "celebraciones-especiales",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía"
    ],
    "featured": false,
    "message": "Abrazando a mamá detrás de la torta de chocolate de Sara. Siempre encuentras la forma de convertir cualquier noche en una fiesta bonita."
  },
  {
    "id": "photo-03",
    "slug": "03-reconocimiento-universidad-mariana-antony-jr",
    "thumb": "media/fotos/thumbs/03-reconocimiento-universidad-mariana-antony-jr.webp",
    "full": "media/fotos/full/03-reconocimiento-universidad-mariana-antony-jr.webp",
    "width": 871,
    "height": 1090,
    "title": "Reconocimiento en la Universidad Mariana",
    "dateLabel": "2025",
    "year": 2025,
    "category": "graduacion-y-logros",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": true,
    "message": "Cada placa y cada diploma que recibo en la Universidad Mariana llevan tu esfuerzo detrás. Verte ahí en primera fila vale más que el mismo premio."
  },
  {
    "id": "photo-04",
    "slug": "04-primera-comunion-sara-sofia",
    "thumb": "media/fotos/thumbs/04-primera-comunion-sara-sofia.webp",
    "full": "media/fotos/full/04-primera-comunion-sara-sofia.webp",
    "width": 720,
    "height": 726,
    "title": "Primera Comunión de Sara Sofía",
    "dateLabel": "2018",
    "year": 2018,
    "category": "celebraciones-especiales",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": true,
    "message": "Vestidos de fiesta para acompañar a mi hermana en su Primera Comunión. Un recuerdo lleno de fe y unión familiar."
  },
  {
    "id": "photo-05",
    "slug": "05-papa-y-mama-abrazados-banca",
    "thumb": "media/fotos/thumbs/05-papa-y-mama-abrazados-banca.webp",
    "full": "media/fotos/full/05-papa-y-mama-abrazados-banca.webp",
    "width": 720,
    "height": 732,
    "title": "Papá y mamá en la banca",
    "dateLabel": "2017",
    "year": 2017,
    "category": "familia-y-hogar",
    "people": [
      "Papá Antony",
      "Mamá Maricel"
    ],
    "featured": true,
    "message": "Verlos así de cerquita y tranquilos me enseña lo que significa cuidarse con respeto y cariño todos los días."
  },
  {
    "id": "photo-06",
    "slug": "06-selfie-familiar-abuela-elba-arboles",
    "thumb": "media/fotos/thumbs/06-selfie-familiar-abuela-elba-arboles.webp",
    "full": "media/fotos/full/06-selfie-familiar-abuela-elba-arboles.webp",
    "width": 720,
    "height": 720,
    "title": "Tarde bajo los árboles con la abuela Elba",
    "dateLabel": "2015",
    "year": 2015,
    "category": "campo-y-naturaleza",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr.",
      "Abuela Elba"
    ],
    "featured": false,
    "message": "Éramos más chiquitos y ya nos gustaba salir al campo contigo y con la abuela Elba a respirar aire limpio."
  },
  {
    "id": "photo-07",
    "slug": "07-papa-y-antony-jr-nino-descansando",
    "thumb": "media/fotos/thumbs/07-papa-y-antony-jr-nino-descansando.webp",
    "full": "media/fotos/full/07-papa-y-antony-jr-nino-descansando.webp",
    "width": 960,
    "height": 720,
    "title": "Descansando cabeza con cabeza",
    "dateLabel": "2014",
    "year": 2014,
    "category": "familia-y-hogar",
    "people": [
      "Papá Antony",
      "Antony Jr."
    ],
    "featured": true,
    "message": "De niño me encantaba recostarme contigo y reírme a tu lado. Qué dicha crecer sabiendo que mi papá también era mi amigo."
  },
  {
    "id": "photo-08",
    "slug": "08-selfie-hogar-papa-abuela-elba",
    "thumb": "media/fotos/thumbs/08-selfie-hogar-papa-abuela-elba.webp",
    "full": "media/fotos/full/08-selfie-hogar-papa-abuela-elba.webp",
    "width": 720,
    "height": 564,
    "title": "Calor de hogar con la abuela Elba",
    "dateLabel": "2016",
    "year": 2016,
    "category": "familia-y-hogar",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Antony Jr.",
      "Abuela Elba"
    ],
    "featured": false,
    "message": "El respeto y la ternura con la que siempre cuidas a la abuela Elba me enseñaron el verdadero valor de la familia."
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
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Abrazándonos a mamá, a Sara y a mí como si quisiéramos parar el reloj. Qué bonito recordar esas mesas de hace años."
  },
  {
    "id": "photo-10",
    "slug": "10-cena-fiesta-papa-mama-sara",
    "thumb": "media/fotos/thumbs/10-cena-fiesta-papa-mama-sara.webp",
    "full": "media/fotos/full/10-cena-fiesta-papa-mama-sara.webp",
    "width": 960,
    "height": 1280,
    "title": "Cena de fiesta en familia",
    "dateLabel": "19 de mayo de 2019",
    "year": 2019,
    "category": "celebraciones-especiales",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía"
    ],
    "featured": false,
    "message": "Una cena elegante bajo globos blancos y rosados. Contigo hasta los momentos sencillos alrededor del plato se sienten especiales."
  },
  {
    "id": "photo-11",
    "slug": "11-papa-en-el-pasto-con-perros",
    "thumb": "media/fotos/thumbs/11-papa-en-el-pasto-con-perros.webp",
    "full": "media/fotos/full/11-papa-en-el-pasto-con-perros.webp",
    "width": 1600,
    "height": 900,
    "title": "Entre el pasto con los perros",
    "dateLabel": "11 de octubre de 2023",
    "year": 2023,
    "category": "campo-y-naturaleza",
    "people": [
      "Papá Antony",
      "Rafa",
      "Luna"
    ],
    "featured": true,
    "message": "Sentado en el pasto bajo el sol consintiendo a nuestros perros. Los animales siempre saben reconocer a la gente de buen corazón."
  },
  {
    "id": "photo-12",
    "slug": "12-familia-extendida-altar-iglesia-navidad",
    "thumb": "media/fotos/thumbs/12-familia-extendida-altar-iglesia-navidad.webp",
    "full": "media/fotos/full/12-familia-extendida-altar-iglesia-navidad.webp",
    "width": 1280,
    "height": 960,
    "title": "Navidad en el altar con toda la familia",
    "dateLabel": "Diciembre de 2012",
    "year": 2012,
    "category": "celebraciones-especiales",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Familiares"
    ],
    "featured": false,
    "message": "Sara apenas empezaba a caminar y ya estábamos reunidos con tíos y mayores dando gracias frente al altar navideño."
  },
  {
    "id": "photo-13",
    "slug": "13-desayuno-en-mesa-papa-hijos",
    "thumb": "media/fotos/thumbs/13-desayuno-en-mesa-papa-hijos.webp",
    "full": "media/fotos/full/13-desayuno-en-mesa-papa-hijos.webp",
    "width": 966,
    "height": 1288,
    "title": "Desayuno con café en la mesa de madera",
    "dateLabel": "2020",
    "year": 2020,
    "category": "familia-y-hogar",
    "people": [
      "Papá Antony",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": true,
    "message": "Pocillos calientes, mesa sencilla de cocina campesina y nosotros tres sonriendo temprano. Ese tinto contigo no lo cambio por nada."
  },
  {
    "id": "photo-14",
    "slug": "14-noche-luces-navidad-familia-corredor",
    "thumb": "media/fotos/thumbs/14-noche-luces-navidad-familia-corredor.webp",
    "full": "media/fotos/full/14-noche-luces-navidad-familia-corredor.webp",
    "width": 966,
    "height": 1288,
    "title": "Noche de luces en el corredor",
    "dateLabel": "Diciembre de 2022",
    "year": 2022,
    "category": "celebraciones-especiales",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Bajo las guirnaldas de luces cálidas y la guadua del corredor, cerrando el año juntos como debe ser."
  },
  {
    "id": "photo-15",
    "slug": "15-familia-alrededor-torta-infancia-alt",
    "thumb": "media/fotos/thumbs/15-familia-alrededor-torta-infancia-alt.webp",
    "full": "media/fotos/full/15-familia-alrededor-torta-infancia-alt.webp",
    "width": 728,
    "height": 1296,
    "title": "Otra sonrisa de aquella tarde",
    "dateLabel": "2015",
    "year": 2015,
    "category": "celebraciones-especiales",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": false,
    "message": "De esos disparos rápidos donde nadie posa perfecto pero la alegría de estar los cuatro juntos se nota en cada cara."
  },
  {
    "id": "photo-16",
    "slug": "16-paseo-finca-familia-abuela-elba",
    "thumb": "media/fotos/thumbs/16-paseo-finca-familia-abuela-elba.webp",
    "full": "media/fotos/full/16-paseo-finca-familia-abuela-elba.webp",
    "width": 1599,
    "height": 1200,
    "title": "Caminata por el sendero de la finca",
    "dateLabel": "5 de enero de 2025",
    "year": 2025,
    "category": "campo-y-naturaleza",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr.",
      "Abuela Elba"
    ],
    "featured": true,
    "message": "Botas pantaneras, árboles altos y la abuela Elba caminando con nosotros. En el campo es donde más brilla tu sonrisa."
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
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Familiares"
    ],
    "featured": false,
    "message": "Disfrutando el Carnaval de Negros y Blancos en familia, con poncho y alegría del sur de Nariño."
  },
  {
    "id": "photo-18",
    "slug": "18-papa-y-mama-carnaval-carroza-2025",
    "thumb": "media/fotos/thumbs/18-papa-y-mama-carnaval-carroza-2025.webp",
    "full": "media/fotos/full/18-papa-y-mama-carnaval-carroza-2025.webp",
    "width": 1599,
    "height": 1200,
    "title": "Papá y mamá frente a la carroza",
    "dateLabel": "6 de enero de 2025",
    "year": 2025,
    "category": "celebraciones-especiales",
    "people": [
      "Papá Antony",
      "Mamá Maricel"
    ],
    "featured": true,
    "message": "Con la carroza del jaguar atrás y la espuma del carnaval en la cara de mamá. Qué buena pareja hacen ustedes dos."
  },
  {
    "id": "photo-19",
    "slug": "19-selfie-papa-y-antony-jr-camionetas",
    "thumb": "media/fotos/thumbs/19-selfie-papa-y-antony-jr-camionetas.webp",
    "full": "media/fotos/full/19-selfie-papa-y-antony-jr-camionetas.webp",
    "width": 1599,
    "height": 1200,
    "title": "Caminando juntos bajo el sol",
    "dateLabel": "23 de enero de 2025",
    "year": 2025,
    "category": "familia-y-hogar",
    "people": [
      "Papá Antony",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Otra foto nuestra al aire libre. Siempre que salimos juntos me siento respaldado por el mejor amigo que la vida me dio."
  },
  {
    "id": "photo-20",
    "slug": "20-quinceanos-sara-brindis-familia",
    "thumb": "media/fotos/thumbs/20-quinceanos-sara-brindis-familia.webp",
    "full": "media/fotos/full/20-quinceanos-sara-brindis-familia.webp",
    "width": 1600,
    "height": 1067,
    "title": "Brindis en los quince años de Sara",
    "dateLabel": "Agosto de 2024",
    "year": 2024,
    "category": "celebraciones-especiales",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": true,
    "message": "Qué elegancia la de esa noche alzando la copa por los quince años de Sara. Te luciste de traje acompañando a tu princesa."
  },
  {
    "id": "photo-21",
    "slug": "21-quinceanos-sara-retrato-con-abuela-elba",
    "thumb": "media/fotos/thumbs/21-quinceanos-sara-retrato-con-abuela-elba.webp",
    "full": "media/fotos/full/21-quinceanos-sara-retrato-con-abuela-elba.webp",
    "width": 1600,
    "height": 1067,
    "title": "Quince años con la abuela Elba",
    "dateLabel": "Agosto de 2024",
    "year": 2024,
    "category": "celebraciones-especiales",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr.",
      "Abuela Elba"
    ],
    "featured": false,
    "message": "La torta rosada, el arco de flores y la abuela Elba junto a todos nosotros celebrando la alegría de ver crecer a Sara."
  },
  {
    "id": "photo-22",
    "slug": "22-papa-y-mama-abrazados-roca-campo",
    "thumb": "media/fotos/thumbs/22-papa-y-mama-abrazados-roca-campo.webp",
    "full": "media/fotos/full/22-papa-y-mama-abrazados-roca-campo.webp",
    "width": 722,
    "height": 1600,
    "title": "Abrazados en la montaña verde",
    "dateLabel": "17 de octubre de 2026",
    "year": 2026,
    "category": "campo-y-naturaleza",
    "people": [
      "Papá Antony",
      "Mamá Maricel"
    ],
    "featured": true,
    "message": "En medio del verde de nuestras lomas, abrazando a mamá sobre esa roca cubierta de musgo. Dos almas que pertenecen a la tierra."
  },
  {
    "id": "photo-23",
    "slug": "23-papa-descansando-con-gato-blue",
    "thumb": "media/fotos/thumbs/23-papa-descansando-con-gato-blue.webp",
    "full": "media/fotos/full/23-papa-descansando-con-gato-blue.webp",
    "width": 900,
    "height": 1600,
    "title": "Siesta con Blue en el pecho",
    "dateLabel": "17 de noviembre de 2026",
    "year": 2026,
    "category": "familia-y-hogar",
    "people": [
      "Papá Antony",
      "Blue"
    ],
    "featured": true,
    "message": "El viejo Blue dormido plácidamente sobre ti como si fuera su cama favorita. Hasta los gatos sienten la paz que transmites."
  },
  {
    "id": "photo-24",
    "slug": "24-papa-y-gato-blue-siesta-horizontal",
    "thumb": "media/fotos/thumbs/24-papa-y-gato-blue-siesta-horizontal.webp",
    "full": "media/fotos/full/24-papa-y-gato-blue-siesta-horizontal.webp",
    "width": 1600,
    "height": 900,
    "title": "Blue acurrucado bajo tu mentón",
    "dateLabel": "17 de noviembre de 2026",
    "year": 2026,
    "category": "familia-y-hogar",
    "people": [
      "Papá Antony",
      "Blue"
    ],
    "featured": false,
    "message": "Blue estirado de largo a largo descansando contigo. Seguro de ahí sacó Aurora lo cariñosa y amarilla."
  },
  {
    "id": "photo-25",
    "slug": "25-abrazo-papa-y-abuela-en-el-campo-2019",
    "thumb": "media/fotos/thumbs/25-abrazo-papa-y-abuela-en-el-campo-2019.webp",
    "full": "media/fotos/full/25-abrazo-papa-y-abuela-en-el-campo-2019.webp",
    "width": 1200,
    "height": 1600,
    "title": "Abrazo con la abuela en Año Nuevo",
    "dateLabel": "1 de enero de 2019",
    "year": 2019,
    "category": "familia-y-hogar",
    "people": [
      "Papá Antony",
      "Abuela Elba"
    ],
    "featured": false,
    "message": "Empezando el 2019 con un abrazo sincero bajo el sol del patio rural. La nobleza de hijo que tienes con la abuela es un ejemplo gigante."
  },
  {
    "id": "photo-26",
    "slug": "26-papa-en-moto-honda-camino-rural-2019",
    "thumb": "media/fotos/thumbs/26-papa-en-moto-honda-camino-rural-2019.webp",
    "full": "media/fotos/full/26-papa-en-moto-honda-camino-rural-2019.webp",
    "width": 1600,
    "height": 1200,
    "title": "En tu Honda por la trocha del campo",
    "dateLabel": "1 de enero de 2019",
    "year": 2019,
    "category": "retratos-de-papa",
    "people": [
      "Papá Antony"
    ],
    "featured": true,
    "message": "Entre maizales y lomas verdes sobre tu moto Honda. Esta foto resume tu espíritu libre, trabajador y firme ante cualquier cuesta."
  },
  {
    "id": "photo-27",
    "slug": "27-papa-y-mama-jardin-con-lirios-2019",
    "thumb": "media/fotos/thumbs/27-papa-y-mama-jardin-con-lirios-2019.webp",
    "full": "media/fotos/full/27-papa-y-mama-jardin-con-lirios-2019.webp",
    "width": 1200,
    "height": 1600,
    "title": "Entre lirios blancos y neblina",
    "dateLabel": "2 de junio de 2019",
    "year": 2019,
    "category": "campo-y-naturaleza",
    "people": [
      "Papá Antony",
      "Mamá Maricel"
    ],
    "featured": false,
    "message": "Con la neblina andina bajando detrás y los lirios blancos florecidos en el jardín. Qué estampa tan bonita de nuestro campo."
  },
  {
    "id": "photo-28",
    "slug": "28-papa-mama-y-sara-en-el-rio-2019",
    "thumb": "media/fotos/thumbs/28-papa-mama-y-sara-en-el-rio-2019.webp",
    "full": "media/fotos/full/28-papa-mama-y-sara-en-el-rio-2019.webp",
    "width": 1600,
    "height": 1200,
    "title": "Chapuzón en el río",
    "dateLabel": "27 de junio de 2019",
    "year": 2019,
    "category": "campo-y-naturaleza",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía"
    ],
    "featured": false,
    "message": "Tarde de río entre cerros rocosos con Sara pequeña alzando los brazos en el agua y mamá sonriendo atrás."
  },
  {
    "id": "photo-29",
    "slug": "29-familia-selfie-orilla-del-rio-2019",
    "thumb": "media/fotos/thumbs/29-familia-selfie-orilla-del-rio-2019.webp",
    "full": "media/fotos/full/29-familia-selfie-orilla-del-rio-2019.webp",
    "width": 1600,
    "height": 1200,
    "title": "Orilla pedregosa del río en familia",
    "dateLabel": "27 de junio de 2019",
    "year": 2019,
    "category": "campo-y-naturaleza",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Sol fuerte, peñascos detrás y todos mojados después de nadar. Esos paseos al río son oro puro en mi memoria."
  },
  {
    "id": "photo-30",
    "slug": "30-papa-y-antony-jr-mirador-montanas-2019",
    "thumb": "media/fotos/thumbs/30-papa-y-antony-jr-mirador-montanas-2019.webp",
    "full": "media/fotos/full/30-papa-y-antony-jr-mirador-montanas-2019.webp",
    "width": 1200,
    "height": 1600,
    "title": "Padre e hijo frente a las montañas",
    "dateLabel": "1 de septiembre de 2019",
    "year": 2019,
    "category": "campo-y-naturaleza",
    "people": [
      "Papá Antony",
      "Antony Jr."
    ],
    "featured": true,
    "message": "Con el valle y el pueblito abajo en el horizonte. Siempre me has enseñado a mirar alto sin olvidar de dónde venimos."
  },
  {
    "id": "photo-31",
    "slug": "31-papa-y-sara-graduacion-escolar-2019",
    "thumb": "media/fotos/thumbs/31-papa-y-sara-graduacion-escolar-2019.webp",
    "full": "media/fotos/full/31-papa-y-sara-graduacion-escolar-2019.webp",
    "width": 1200,
    "height": 1600,
    "title": "Primer grado escolar de Sara",
    "dateLabel": "29 de noviembre de 2019",
    "year": 2019,
    "category": "graduacion-y-logros",
    "people": [
      "Papá Antony",
      "Sara Sofía"
    ],
    "featured": false,
    "message": "Tu porte de traje negro abrazando a Sara con su toga azul. Desde pequeños nos hiciste sentir que estudiar valía cada esfuerzo."
  },
  {
    "id": "photo-32",
    "slug": "32-papa-en-cascada-del-bosque-2020",
    "thumb": "media/fotos/thumbs/32-papa-en-cascada-del-bosque-2020.webp",
    "full": "media/fotos/full/32-papa-en-cascada-del-bosque-2020.webp",
    "width": 1200,
    "height": 1600,
    "title": "Junto a la cascada del bosque",
    "dateLabel": "8 de enero de 2020",
    "year": 2020,
    "category": "campo-y-naturaleza",
    "people": [
      "Papá Antony"
    ],
    "featured": false,
    "message": "Botas con tierra, bastón de madera y el agua cayendo por la piedra negra. Naciste para caminar montes y respetar la naturaleza."
  },
  {
    "id": "photo-33",
    "slug": "33-papa-asando-carne-dia-madre-2020",
    "thumb": "media/fotos/thumbs/33-papa-asando-carne-dia-madre-2020.webp",
    "full": "media/fotos/full/33-papa-asando-carne-dia-madre-2020.webp",
    "width": 1200,
    "height": 1600,
    "title": "Prendiendo el carbón para la familia",
    "dateLabel": "10 de mayo de 2020",
    "year": 2020,
    "category": "retratos-de-papa",
    "people": [
      "Papá Antony"
    ],
    "featured": false,
    "message": "En pleno Día de la Madre atendiendo la parrilla con cariño para que a nadie en la casa le falte un buen bocado."
  },
  {
    "id": "photo-34",
    "slug": "34-selfie-familiar-dia-de-la-madre-2020",
    "thumb": "media/fotos/thumbs/34-selfie-familiar-dia-de-la-madre-2020.webp",
    "full": "media/fotos/full/34-selfie-familiar-dia-de-la-madre-2020.webp",
    "width": 1200,
    "height": 1600,
    "title": "Selfie del Día de la Madre 2020",
    "dateLabel": "10 de mayo de 2020",
    "year": 2020,
    "category": "familia-y-hogar",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Reunidos en el corredor de la casa mientras se cocinaba el asado. Días de encierro en 2020 que juntos supimos sobrellevar."
  },
  {
    "id": "photo-35",
    "slug": "35-papa-en-el-asador-junio-2020",
    "thumb": "media/fotos/thumbs/35-papa-en-el-asador-junio-2020.webp",
    "full": "media/fotos/full/35-papa-en-el-asador-junio-2020.webp",
    "width": 1200,
    "height": 1600,
    "title": "El maestro del asador",
    "dateLabel": "22 de junio de 2020",
    "year": 2020,
    "category": "retratos-de-papa",
    "people": [
      "Papá Antony"
    ],
    "featured": false,
    "message": "Un día después del Día del Padre y tú mismo consintiéndonos con el asado. Así de generoso eres siempre, papá."
  },
  {
    "id": "photo-36",
    "slug": "36-reunion-familiar-cerveza-y-rafa-oscura-2020",
    "thumb": "media/fotos/thumbs/36-reunion-familiar-cerveza-y-rafa-oscura-2020.webp",
    "full": "media/fotos/full/36-reunion-familiar-cerveza-y-rafa-oscura-2020.webp",
    "width": 1600,
    "height": 1200,
    "title": "Charla al atardecer con Rafa",
    "dateLabel": "28 de julio de 2020",
    "year": 2020,
    "category": "familia-y-hogar",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Rafa",
      "Familiares"
    ],
    "featured": false,
    "message": "Al caer la tarde junto al muro de piedra y la parrilla, compartiendo con tíos mientras Rafa se acercaba buscando cariño."
  },
  {
    "id": "photo-37",
    "slug": "37-reunion-familiar-cerveza-y-rafa-2020",
    "thumb": "media/fotos/thumbs/37-reunion-familiar-cerveza-y-rafa-2020.webp",
    "full": "media/fotos/full/37-reunion-familiar-cerveza-y-rafa-2020.webp",
    "width": 1600,
    "height": 1200,
    "title": "Rafa saludando en la reunión",
    "dateLabel": "28 de julio de 2020",
    "year": 2020,
    "category": "familia-y-hogar",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Rafa",
      "Familiares"
    ],
    "featured": false,
    "message": "Risas tranquilas en sillas del patio y Rafa moviendo la cola feliz entre ustedes."
  },
  {
    "id": "photo-38",
    "slug": "38-cumpleanos-11-sara-familia-y-rafa-2020",
    "thumb": "media/fotos/thumbs/38-cumpleanos-11-sara-familia-y-rafa-2020.webp",
    "full": "media/fotos/full/38-cumpleanos-11-sara-familia-y-rafa-2020.webp",
    "width": 1600,
    "height": 1200,
    "title": "Cumpleaños 11 de Sara con Rafa en brazos",
    "dateLabel": "28 de julio de 2020",
    "year": 2020,
    "category": "celebraciones-especiales",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr.",
      "Rafa"
    ],
    "featured": true,
    "message": "Los cuatro en el salón festejando a Sara mientras yo cargaba a Rafa como bebé. En esta casa hasta los animales salen en la foto de familia."
  },
  {
    "id": "photo-39",
    "slug": "39-selfie-papa-cumpleanos-sara-y-rafa-en-silla-2020",
    "thumb": "media/fotos/thumbs/39-selfie-papa-cumpleanos-sara-y-rafa-en-silla-2020.webp",
    "full": "media/fotos/full/39-selfie-papa-cumpleanos-sara-y-rafa-en-silla-2020.webp",
    "width": 1600,
    "height": 1200,
    "title": "Rafa sentado en su propia silla",
    "dateLabel": "28 de julio de 2020",
    "year": 2020,
    "category": "celebraciones-especiales",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr.",
      "Rafa"
    ],
    "featured": false,
    "message": "Uno de los momentos más graciosos: Rafa muy formal sentado en silla propia en medio de nosotros mientras tú tomabas la foto."
  },
  {
    "id": "photo-40",
    "slug": "40-cena-familiar-cumpleanos-sara-2020",
    "thumb": "media/fotos/thumbs/40-cena-familiar-cumpleanos-sara-2020.webp",
    "full": "media/fotos/full/40-cena-familiar-cumpleanos-sara-2020.webp",
    "width": 1600,
    "height": 1200,
    "title": "Mesa servida en el cumpleaños de Sara",
    "dateLabel": "28 de julio de 2020",
    "year": 2020,
    "category": "celebraciones-especiales",
    "people": [
      "Papá Antony",
      "Sara Sofía",
      "Antony Jr.",
      "Familiares"
    ],
    "featured": false,
    "message": "Patacones, carne, gaseosa y buenas conversaciones alrededor de la mesa. Nunca faltó comida caliente gracias a tu trabajo."
  },
  {
    "id": "photo-41",
    "slug": "41-antony-jr-y-papa-en-la-capilla-2020",
    "thumb": "media/fotos/thumbs/41-antony-jr-y-papa-en-la-capilla-2020.webp",
    "full": "media/fotos/full/41-antony-jr-y-papa-en-la-capilla-2020.webp",
    "width": 1600,
    "height": 1200,
    "title": "Juntos en la capilla",
    "dateLabel": "2 de agosto de 2020",
    "year": 2020,
    "category": "familia-y-hogar",
    "people": [
      "Papá Antony",
      "Antony Jr."
    ],
    "featured": false,
    "message": "En tiempos difíciles de tapabocas, buscando paz y agradeciendo por la salud de los nuestros."
  },
  {
    "id": "photo-42",
    "slug": "42-cumpleanos-familiar-globo-azul-2021",
    "thumb": "media/fotos/thumbs/42-cumpleanos-familiar-globo-azul-2021.webp",
    "full": "media/fotos/full/42-cumpleanos-familiar-globo-azul-2021.webp",
    "width": 1600,
    "height": 1200,
    "title": "Festejando en familia",
    "dateLabel": "3 de abril de 2021",
    "year": 2021,
    "category": "celebraciones-especiales",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Familiares"
    ],
    "featured": false,
    "message": "Siempre dispuestos a celebrar la vida de los más pequeños de la familia con torta de fresas y buena compañía."
  },
  {
    "id": "photo-43",
    "slug": "43-familia-trajes-tipicos-en-el-espejo-2021",
    "thumb": "media/fotos/thumbs/43-familia-trajes-tipicos-en-el-espejo-2021.webp",
    "full": "media/fotos/full/43-familia-trajes-tipicos-en-el-espejo-2021.webp",
    "width": 1200,
    "height": 1600,
    "title": "Con sombreros y trajes típicos",
    "dateLabel": "11 de septiembre de 2021",
    "year": 2021,
    "category": "familia-y-hogar",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": true,
    "message": "Qué estampa tan alegre con camisa naranja, sombreros y trenzas frente al espejo. Orgullosos de nuestras raíces del sur."
  },
  {
    "id": "photo-44",
    "slug": "44-piramide-humana-familiar-divertida-2021",
    "thumb": "media/fotos/thumbs/44-piramide-humana-familiar-divertida-2021.webp",
    "full": "media/fotos/full/44-piramide-humana-familiar-divertida-2021.webp",
    "width": 1200,
    "height": 1600,
    "title": "Nuestra pirámide familiar",
    "dateLabel": "11 de septiembre de 2021",
    "year": 2021,
    "category": "familia-y-hogar",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": true,
    "message": "Tú y yo sosteniendo la base mientras mamá y Sara se subían encima entre carcajadas. Así eres en la vida real: el soporte firme de todos."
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
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Los cuatro metidos en la cocina preparando la cena en equipo. Tú y yo en la estufa como buenos cómplices."
  },
  {
    "id": "photo-46",
    "slug": "46-selfie-familiar-noche-en-la-sala-2021",
    "thumb": "media/fotos/thumbs/46-selfie-familiar-noche-en-la-sala-2021.webp",
    "full": "media/fotos/full/46-selfie-familiar-noche-en-la-sala-2021.webp",
    "width": 1600,
    "height": 1200,
    "title": "Descanso nocturno en la sala",
    "dateLabel": "12 de septiembre de 2021",
    "year": 2021,
    "category": "familia-y-hogar",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Fin de semana tranquilo en el sofá de casa. No hace falta ningún lujo cuando estamos los cuatro juntos."
  },
  {
    "id": "photo-47",
    "slug": "47-cumpleanos-nocturno-jardin-familia",
    "thumb": "media/fotos/thumbs/47-cumpleanos-nocturno-jardin-familia.webp",
    "full": "media/fotos/full/47-cumpleanos-nocturno-jardin-familia.webp",
    "width": 1600,
    "height": 1200,
    "title": "Noche de cumpleaños bajo los árboles",
    "dateLabel": "27 de julio de 2025",
    "year": 2025,
    "category": "celebraciones-especiales",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Luces cálidas entre las ramas, banderines y pastel en el jardín celebrando otro año de vida de Sara."
  },
  {
    "id": "photo-48",
    "slug": "48-selfie-atardecer-valle-papa-mama-hijo",
    "thumb": "media/fotos/thumbs/48-selfie-atardecer-valle-papa-mama-hijo.webp",
    "full": "media/fotos/full/48-selfie-atardecer-valle-papa-mama-hijo.webp",
    "width": 1600,
    "height": 1200,
    "title": "Atardecer dorado frente al valle",
    "dateLabel": "13 de agosto de 2025",
    "year": 2025,
    "category": "campo-y-naturaleza",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Con las nubes encendidas del atardecer y el valle verde extendiéndose atrás. Tarde tranquila junto a mamá y a ti."
  },
  {
    "id": "photo-49",
    "slug": "49-visita-familiar-cocina-abuela-elba",
    "thumb": "media/fotos/thumbs/49-visita-familiar-cocina-abuela-elba.webp",
    "full": "media/fotos/full/49-visita-familiar-cocina-abuela-elba.webp",
    "width": 1600,
    "height": 1200,
    "title": "Tres generaciones en la cocina de la abuela",
    "dateLabel": "20 de septiembre de 2025",
    "year": 2025,
    "category": "familia-y-hogar",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr.",
      "Abuela Elba"
    ],
    "featured": true,
    "message": "Paredes de barro, ollas colgadas y la sonrisa dulce de la abuela Elba abrazada con nosotros. Aquí empezó nuestra historia."
  },
  {
    "id": "photo-50",
    "slug": "50-graduacion-sara-alfombra-roja-padres",
    "thumb": "media/fotos/thumbs/50-graduacion-sara-alfombra-roja-padres.webp",
    "full": "media/fotos/full/50-graduacion-sara-alfombra-roja-padres.webp",
    "width": 750,
    "height": 938,
    "title": "Grado de bachiller de Sara Sofía",
    "dateLabel": "29 de noviembre de 2025",
    "year": 2025,
    "category": "graduacion-y-logros",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía"
    ],
    "featured": true,
    "message": "De traje oscuro y corbata llevando del brazo a Sara sobre la alfombra roja de su grado. Qué orgullo brillaba en tus ojos."
  },
  {
    "id": "photo-51",
    "slug": "51-celebracion-torta-grado-sara-2025",
    "thumb": "media/fotos/thumbs/51-celebracion-torta-grado-sara-2025.webp",
    "full": "media/fotos/full/51-celebracion-torta-grado-sara-2025.webp",
    "width": 1600,
    "height": 1200,
    "title": "Torta del grado de Sofía",
    "dateLabel": "29 de noviembre de 2025",
    "year": 2025,
    "category": "graduacion-y-logros",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Celebrando en el comedor con torta de fresas y birrete la meta cumplida de mi hermana."
  },
  {
    "id": "photo-52",
    "slug": "52-dia-velitas-familia-luces-navidad-1",
    "thumb": "media/fotos/thumbs/52-dia-velitas-familia-luces-navidad-1.webp",
    "full": "media/fotos/full/52-dia-velitas-familia-luces-navidad-1.webp",
    "width": 1600,
    "height": 1200,
    "title": "Encendiendo las velitas de diciembre",
    "dateLabel": "7 de diciembre de 2025",
    "year": 2025,
    "category": "celebraciones-especiales",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Primer intento de la selfie con velas prendidas en el corredor navideño, iluminando el arranque de diciembre."
  },
  {
    "id": "photo-53",
    "slug": "53-dia-velitas-familia-luces-navidad-2",
    "thumb": "media/fotos/thumbs/53-dia-velitas-familia-luces-navidad-2.webp",
    "full": "media/fotos/full/53-dia-velitas-familia-luces-navidad-2.webp",
    "width": 1600,
    "height": 1200,
    "title": "Noche de Velitas en familia",
    "dateLabel": "7 de diciembre de 2025",
    "year": 2025,
    "category": "celebraciones-especiales",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Velas encendidas por la salud de todos y luces de colores sobre nuestras cabezas días antes de tu cumpleaños 50."
  },
  {
    "id": "photo-54",
    "slug": "54-cumpleanos-50-papa-sentado-con-maricel",
    "thumb": "media/fotos/thumbs/54-cumpleanos-50-papa-sentado-con-maricel.webp",
    "full": "media/fotos/full/54-cumpleanos-50-papa-sentado-con-maricel.webp",
    "width": 1200,
    "height": 1600,
    "title": "Tus 50 años junto a mamá",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Papá Antony",
      "Mamá Maricel"
    ],
    "featured": false,
    "message": "Sentado frente a tu torta blanca de fresas mientras mamá recuesta la cabeza con ternura sobre tu hombro."
  },
  {
    "id": "photo-55",
    "slug": "55-cumpleanos-50-familia-completa-mesa",
    "thumb": "media/fotos/thumbs/55-cumpleanos-50-familia-completa-mesa.webp",
    "full": "media/fotos/full/55-cumpleanos-50-familia-completa-mesa.webp",
    "width": 1600,
    "height": 1200,
    "title": "Mesa festiva de tus 50 años",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Brindando en casa por tu medio siglo de vida con globos, torta de fresas y toda la familia reunida."
  },
  {
    "id": "photo-56",
    "slug": "56-cumpleanos-50-abrazo-papa-y-sara",
    "thumb": "media/fotos/thumbs/56-cumpleanos-50-abrazo-papa-y-sara.webp",
    "full": "media/fotos/full/56-cumpleanos-50-abrazo-papa-y-sara.webp",
    "width": 1200,
    "height": 1600,
    "title": "Abrazo de Sara en tus 50 años",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Papá Antony",
      "Sara Sofía"
    ],
    "featured": true,
    "message": "Sara abrazándote por la cintura con esa sonrisa de niña consentida que nunca pierde cuando está contigo."
  },
  {
    "id": "photo-57",
    "slug": "57-cumpleanos-50-papa-y-antony-junior",
    "thumb": "media/fotos/thumbs/57-cumpleanos-50-papa-y-antony-junior.webp",
    "full": "media/fotos/full/57-cumpleanos-50-papa-y-antony-junior.webp",
    "width": 1200,
    "height": 1600,
    "title": "Hombro con hombro en tus 50",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Papá Antony",
      "Antony Jr."
    ],
    "featured": true,
    "message": "Esta foto nuestra la guardo como un tesoro. Padre e hijo sonriendo tranquilos el día de tus 50."
  },
  {
    "id": "photo-58",
    "slug": "58-cumpleanos-50-papa-y-maricel-de-pie",
    "thumb": "media/fotos/thumbs/58-cumpleanos-50-papa-y-maricel-de-pie.webp",
    "full": "media/fotos/full/58-cumpleanos-50-papa-y-maricel-de-pie.webp",
    "width": 1200,
    "height": 1600,
    "title": "Cómplices de toda la vida",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Papá Antony",
      "Mamá Maricel"
    ],
    "featured": false,
    "message": "Rodeando a mamá con el brazo como el primer día, frente a las copas y los globos de tu cumpleaños."
  },
  {
    "id": "photo-59",
    "slug": "59-cumpleanos-50-beso-maricel-a-papa",
    "thumb": "media/fotos/thumbs/59-cumpleanos-50-beso-maricel-a-papa.webp",
    "full": "media/fotos/full/59-cumpleanos-50-beso-maricel-a-papa.webp",
    "width": 1200,
    "height": 1600,
    "title": "Beso espontáneo de cumpleaños",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Papá Antony",
      "Mamá Maricel"
    ],
    "featured": true,
    "message": "Cerraste los ojos con esa sonrisa tímida y feliz mientras mamá te daba un beso en la mejilla. Amor puro."
  },
  {
    "id": "photo-60",
    "slug": "60-cumpleanos-50-papa-sonrisa-con-familiar",
    "thumb": "media/fotos/thumbs/60-cumpleanos-50-papa-sonrisa-con-familiar.webp",
    "full": "media/fotos/full/60-cumpleanos-50-papa-sonrisa-con-familiar.webp",
    "width": 1200,
    "height": 1600,
    "title": "La sonrisa más grande de la noche",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Papá Antony",
      "Familiares"
    ],
    "featured": false,
    "message": "Qué alegría tan contagiosa en esta foto. Rodeado de familia querida y buena energía."
  },
  {
    "id": "photo-61",
    "slug": "61-cumpleanos-50-papa-maricel-y-familiar-1",
    "thumb": "media/fotos/thumbs/61-cumpleanos-50-papa-maricel-y-familiar-1.webp",
    "full": "media/fotos/full/61-cumpleanos-50-papa-maricel-y-familiar-1.webp",
    "width": 1200,
    "height": 1600,
    "title": "Preparando la foto de los tres",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Familiares"
    ],
    "featured": false,
    "message": "Un segundo antes de mirar al lente, entre risas y globos dorados de celebración."
  },
  {
    "id": "photo-62",
    "slug": "62-cumpleanos-50-papa-maricel-y-familiar-2",
    "thumb": "media/fotos/thumbs/62-cumpleanos-50-papa-maricel-y-familiar-2.webp",
    "full": "media/fotos/full/62-cumpleanos-50-papa-maricel-y-familiar-2.webp",
    "width": 1200,
    "height": 1600,
    "title": "Celebrando contigo en casa",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Familiares"
    ],
    "featured": false,
    "message": "Abrazado a mamá y a nuestra familiar querida mientras disfrutabas tu noche especial."
  },
  {
    "id": "photo-63",
    "slug": "63-cumpleanos-50-selfie-grupal-familia",
    "thumb": "media/fotos/thumbs/63-cumpleanos-50-selfie-grupal-familia.webp",
    "full": "media/fotos/full/63-cumpleanos-50-selfie-grupal-familia.webp",
    "width": 1600,
    "height": 1200,
    "title": "Selfie grupal de los 50 años",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr.",
      "Familiares"
    ],
    "featured": false,
    "message": "Todos apretados para caber en la toma alrededor de la mesa. Las mejores fiestas son así, en casa y sin poses."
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
      "Papá Antony"
    ],
    "featured": true,
    "message": "El protagonista de nuestra historia mirando a la cámara justo antes de cortar la primera tajada de sus 50 años. Hoy vamos por los 51."
  },
  {
    "id": "photo-65",
    "slug": "65-cumpleanos-50-papa-cortando-torta-fresas",
    "thumb": "media/fotos/thumbs/65-cumpleanos-50-papa-cortando-torta-fresas.webp",
    "full": "media/fotos/full/65-cumpleanos-50-papa-cortando-torta-fresas.webp",
    "width": 900,
    "height": 1600,
    "title": "Cortando el primer pedazo",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Papá Antony"
    ],
    "featured": false,
    "message": "Concentrado partiendo la torta de fresas mientras todos te aplaudíamos y te cantábamos."
  },
  {
    "id": "photo-66",
    "slug": "66-papa-en-hamaca-con-perrito-y-celular",
    "thumb": "media/fotos/thumbs/66-papa-en-hamaca-con-perrito-y-celular.webp",
    "full": "media/fotos/full/66-papa-en-hamaca-con-perrito-y-celular.webp",
    "width": 1200,
    "height": 1600,
    "title": "Mañana en la hamaca con compañía",
    "dateLabel": "3 de enero de 2026",
    "year": 2026,
    "category": "familia-y-hogar",
    "people": [
      "Papá Antony",
      "Luna"
    ],
    "featured": false,
    "message": "Descansando en tu hamaca verde oliva mientras un perrito se acurruca tranquilo encima de tus piernas."
  },
  {
    "id": "photo-67",
    "slug": "67-papa-en-carretilla-con-abuela-elba-en-el-campo",
    "thumb": "media/fotos/thumbs/67-papa-en-carretilla-con-abuela-elba-en-el-campo.webp",
    "full": "media/fotos/full/67-papa-en-carretilla-con-abuela-elba-en-el-campo.webp",
    "width": 1200,
    "height": 1600,
    "title": "Café en carretilla junto a la abuela Elba",
    "dateLabel": "3 de enero de 2026",
    "year": 2026,
    "category": "campo-y-naturaleza",
    "people": [
      "Papá Antony",
      "Abuela Elba"
    ],
    "featured": true,
    "message": "Sentado en la carretilla con tu sombrero vueltiao en la rodilla y el pocillo de tinto en la mano, charlando con la abuela Elba en el camino de tierra. Esta foto es pura esencia tuya."
  },
  {
    "id": "photo-68",
    "slug": "68-papa-y-abuela-elba-descanso-en-el-campo-2",
    "thumb": "media/fotos/thumbs/68-papa-y-abuela-elba-descanso-en-el-campo-2.webp",
    "full": "media/fotos/full/68-papa-y-abuela-elba-descanso-en-el-campo-2.webp",
    "width": 1200,
    "height": 1600,
    "title": "Pausa de la tarde en la finca",
    "dateLabel": "3 de enero de 2026",
    "year": 2026,
    "category": "campo-y-naturaleza",
    "people": [
      "Papá Antony",
      "Abuela Elba"
    ],
    "featured": false,
    "message": "Otro ángulo de ese descanso campesino con la abuela Elba y el perro echado al lado después del trabajo."
  },
  {
    "id": "photo-69",
    "slug": "69-papa-y-antony-jr-balcon-hotel-atacames-horizontal",
    "thumb": "media/fotos/thumbs/69-papa-y-antony-jr-balcon-hotel-atacames-horizontal.webp",
    "full": "media/fotos/full/69-papa-y-antony-jr-balcon-hotel-atacames-horizontal.webp",
    "width": 1600,
    "height": 1200,
    "title": "Amanecer en el balcón de Atacames",
    "dateLabel": "17 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Papá Antony",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Recién levantados en el balcón frente al mar de Ecuador. Qué ilusión empezar ese viaje juntos."
  },
  {
    "id": "photo-70",
    "slug": "70-papa-y-antony-jr-balcon-piscina-atacames",
    "thumb": "media/fotos/thumbs/70-papa-y-antony-jr-balcon-piscina-atacames.webp",
    "full": "media/fotos/full/70-papa-y-antony-jr-balcon-piscina-atacames.webp",
    "width": 1200,
    "height": 1600,
    "title": "Con el mar y las palmeras detrás",
    "dateLabel": "17 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Papá Antony",
      "Antony Jr."
    ],
    "featured": true,
    "message": "Sonriendo en el balcón del hotel con la piscina abajo y el océano Pacífico al fondo en Atacames."
  },
  {
    "id": "photo-71",
    "slug": "71-papa-caminando-hacia-el-mar-atacames",
    "thumb": "media/fotos/thumbs/71-papa-caminando-hacia-el-mar-atacames.webp",
    "full": "media/fotos/full/71-papa-caminando-hacia-el-mar-atacames.webp",
    "width": 1200,
    "height": 1600,
    "title": "Caminando frente al mar de Atacames",
    "dateLabel": "17 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Papá Antony"
    ],
    "featured": true,
    "message": "Descalzo sobre la arena húmeda mirando el horizonte infinito. Te merecías mil veces este descanso frente al mar, papá."
  },
  {
    "id": "photo-72",
    "slug": "72-papa-y-mama-mirador-costa-atacames",
    "thumb": "media/fotos/thumbs/72-papa-y-mama-mirador-costa-atacames.webp",
    "full": "media/fotos/full/72-papa-y-mama-mirador-costa-atacames.webp",
    "width": 1200,
    "height": 1600,
    "title": "Papá y mamá en el mirador del Pacífico",
    "dateLabel": "17 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Papá Antony",
      "Mamá Maricel"
    ],
    "featured": true,
    "message": "Toda la bahía turquesa de Atacames detrás y ustedes dos abrazados arriba en la loma. Qué regalo verte tan feliz junto a mamá."
  },
  {
    "id": "photo-73",
    "slug": "73-familia-completa-selfie-mirador-atacames",
    "thumb": "media/fotos/thumbs/73-familia-completa-selfie-mirador-atacames.webp",
    "full": "media/fotos/full/73-familia-completa-selfie-mirador-atacames.webp",
    "width": 1600,
    "height": 1200,
    "title": "Los cuatro en lo alto de Atacames",
    "dateLabel": "17 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Sol brillante, viento de costa y nuestra familia entera mirando el mar desde lo más alto."
  },
  {
    "id": "photo-74",
    "slug": "74-papa-sonriendo-y-antony-jr-orilla-playa-atacames",
    "thumb": "media/fotos/thumbs/74-papa-sonriendo-y-antony-jr-orilla-playa-atacames.webp",
    "full": "media/fotos/full/74-papa-sonriendo-y-antony-jr-orilla-playa-atacames.webp",
    "width": 1600,
    "height": 1200,
    "title": "Risa abierta en la orilla del mar",
    "dateLabel": "17 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Papá Antony",
      "Antony Jr.",
      "Sara Sofía"
    ],
    "featured": true,
    "message": "Tu sonrisa abierta en esta selfie con las olas rompiendo detrás es de mis recuerdos favoritos del 2026."
  },
  {
    "id": "photo-75",
    "slug": "75-papa-y-antony-jr-parque-dinosaurios-atacames",
    "thumb": "media/fotos/thumbs/75-papa-y-antony-jr-parque-dinosaurios-atacames.webp",
    "full": "media/fotos/full/75-papa-y-antony-jr-parque-dinosaurios-atacames.webp",
    "width": 1600,
    "height": 1200,
    "title": "Aventura en el parque temático",
    "dateLabel": "18 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Papá Antony",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Caminando entre palmeras y esculturas gigantes de dinosaurios en nuestro segundo día de paseo en Atacames."
  },
  {
    "id": "photo-76",
    "slug": "76-papa-retrato-piscina-elefante-parque-acuatico",
    "thumb": "media/fotos/thumbs/76-papa-retrato-piscina-elefante-parque-acuatico.webp",
    "full": "media/fotos/full/76-papa-retrato-piscina-elefante-parque-acuatico.webp",
    "width": 1200,
    "height": 1600,
    "title": "Pulgar arriba en el parque acuático",
    "dateLabel": "18 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Papá Antony"
    ],
    "featured": true,
    "message": "Piscina azul, cascada y ese pulgar arriba que siempre haces cuando disfrutas el momento sin complicarte."
  },
  {
    "id": "photo-77",
    "slug": "77-papa-y-mama-abrazados-piscina-elefante",
    "thumb": "media/fotos/thumbs/77-papa-y-mama-abrazados-piscina-elefante.webp",
    "full": "media/fotos/full/77-papa-y-mama-abrazados-piscina-elefante.webp",
    "width": 1200,
    "height": 1600,
    "title": "Abrazados junto a la cascada",
    "dateLabel": "18 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Papá Antony",
      "Mamá Maricel"
    ],
    "featured": false,
    "message": "Mamá apoyada en tu pecho junto a la piscina azul. Vacaciones bien ganadas después de tantos meses de trabajo."
  },
  {
    "id": "photo-78",
    "slug": "78-papa-y-mama-piscina-elefante-toma-2",
    "thumb": "media/fotos/thumbs/78-papa-y-mama-piscina-elefante-toma-2.webp",
    "full": "media/fotos/full/78-papa-y-mama-piscina-elefante-toma-2.webp",
    "width": 1200,
    "height": 1600,
    "title": "Segunda postal junto a la piscina",
    "dateLabel": "18 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Papá Antony",
      "Mamá Maricel"
    ],
    "featured": false,
    "message": "El puente de madera, las palmeras y ustedes dos disfrutando el sol de la tarde en Ecuador."
  },
  {
    "id": "photo-79",
    "slug": "79-familia-completa-selfie-gorila-dinosaurio-parque",
    "thumb": "media/fotos/thumbs/79-familia-completa-selfie-gorila-dinosaurio-parque.webp",
    "full": "media/fotos/full/79-familia-completa-selfie-gorila-dinosaurio-parque.webp",
    "width": 1600,
    "height": 1200,
    "title": "Selfie frente al gorila gigante",
    "dateLabel": "18 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Riendo como niños frente a la estatua de King Kong y el dinosaurio. Contigo siempre se pasa bueno."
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
      "Papá Antony",
      "Mamá Maricel"
    ],
    "featured": false,
    "message": "Con energía y humor levantando el puño mientras mamá te abraza. Qué espíritu tan joven tienes a tus 51."
  },
  {
    "id": "photo-81",
    "slug": "81-papa-y-mama-frente-a-king-kong-pulgar-arriba",
    "thumb": "media/fotos/thumbs/81-papa-y-mama-frente-a-king-kong-pulgar-arriba.webp",
    "full": "media/fotos/full/81-papa-y-mama-frente-a-king-kong-pulgar-arriba.webp",
    "width": 1200,
    "height": 1600,
    "title": "Sonrisa tranquila en el parque",
    "dateLabel": "18 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Papá Antony",
      "Mamá Maricel"
    ],
    "featured": false,
    "message": "Otra pose divertida en el mismo jardín tropical antes de seguir recorriendo el parque."
  },
  {
    "id": "photo-82",
    "slug": "82-familia-y-familiares-restaurante-atacames",
    "thumb": "media/fotos/thumbs/82-familia-y-familiares-restaurante-atacames.webp",
    "full": "media/fotos/full/82-familia-y-familiares-restaurante-atacames.webp",
    "width": 1600,
    "height": 1200,
    "title": "Desayuno costeño en Atacames",
    "dateLabel": "19 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr.",
      "Familiares"
    ],
    "featured": false,
    "message": "Afuera del restaurante esperando el desayuno esmeraldeño todos juntos antes de bajar otra vez a la playa."
  },
  {
    "id": "photo-83",
    "slug": "83-familia-frente-hotel-el-marques-atacames",
    "thumb": "media/fotos/thumbs/83-familia-frente-hotel-el-marques-atacames.webp",
    "full": "media/fotos/full/83-familia-frente-hotel-el-marques-atacames.webp",
    "width": 1600,
    "height": 1200,
    "title": "Frente al Hotel El Marqués",
    "dateLabel": "19 de enero de 2026",
    "year": 2026,
    "category": "vacaciones-atacames",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr.",
      "Familiares"
    ],
    "featured": false,
    "message": "Último día del viaje posando afuera del hotel con las maletas listas y el corazón lleno de recuerdos nuevos."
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
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr.",
      "Familiares"
    ],
    "featured": true,
    "message": "La foto clásica frente a las letras coloridas de Atacames sobre la arena. Enero de 2026 nos regaló un viaje inolvidable."
  },
  {
    "id": "photo-85",
    "slug": "85-graduacion-antony-jr-con-papa-y-abuela-elba",
    "thumb": "media/fotos/thumbs/85-graduacion-antony-jr-con-papa-y-abuela-elba.webp",
    "full": "media/fotos/full/85-graduacion-antony-jr-con-papa-y-abuela-elba.webp",
    "width": 1200,
    "height": 1600,
    "title": "Mi grado con papá y la abuela Elba",
    "dateLabel": "9 de mayo de 2026",
    "year": 2026,
    "category": "graduacion-y-logros",
    "people": [
      "Papá Antony",
      "Antony Jr.",
      "Abuela Elba"
    ],
    "featured": true,
    "message": "Con mi diploma de Ingeniero de Sistemas de la Universidad Mariana entre tú y la abuela Elba. Tú llegaste hasta la primaria, pero nos diste alas para llegar a la universidad."
  },
  {
    "id": "photo-86",
    "slug": "86-graduacion-antony-jr-con-papa-y-mama",
    "thumb": "media/fotos/thumbs/86-graduacion-antony-jr-con-papa-y-mama.webp",
    "full": "media/fotos/full/86-graduacion-antony-jr-con-papa-y-mama.webp",
    "width": 1200,
    "height": 1600,
    "title": "Los padres del nuevo ingeniero",
    "dateLabel": "9 de mayo de 2026",
    "year": 2026,
    "category": "graduacion-y-logros",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Antony Jr."
    ],
    "featured": true,
    "message": "Este título es más de mamá y tuyo que mío. Cada madrugón tuyo se convirtió en este abrazo."
  },
  {
    "id": "photo-87",
    "slug": "87-graduacion-antony-jr-familia-completa",
    "thumb": "media/fotos/thumbs/87-graduacion-antony-jr-familia-completa.webp",
    "full": "media/fotos/full/87-graduacion-antony-jr-familia-completa.webp",
    "width": 1200,
    "height": 1600,
    "title": "Familia completa en mi graduación",
    "dateLabel": "9 de mayo de 2026",
    "year": 2026,
    "category": "graduacion-y-logros",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": true,
    "message": "Los cuatro frente al arco de globos dorados y negros celebrando mi grado. Qué orgullo sentirlos a mi lado en ese día."
  },
  {
    "id": "photo-88",
    "slug": "88-graduacion-antony-jr-familia-completa-2",
    "thumb": "media/fotos/thumbs/88-graduacion-antony-jr-familia-completa-2.webp",
    "full": "media/fotos/full/88-graduacion-antony-jr-familia-completa-2.webp",
    "width": 1200,
    "height": 1600,
    "title": "Celebrando el grado en casa",
    "dateLabel": "9 de mayo de 2026",
    "year": 2026,
    "category": "graduacion-y-logros",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Con el pastel del birrete y el koala graduado en la mesa, rodeado de las tres personas por las que vale luchar."
  },
  {
    "id": "photo-89",
    "slug": "89-papa-cargando-a-antony-jr-graduado",
    "thumb": "media/fotos/thumbs/89-papa-cargando-a-antony-jr-graduado.webp",
    "full": "media/fotos/full/89-papa-cargando-a-antony-jr-graduado.webp",
    "width": 1200,
    "height": 1600,
    "title": "Cargando al hijo ya graduado",
    "dateLabel": "9 de mayo de 2026",
    "year": 2026,
    "category": "graduacion-y-logros",
    "people": [
      "Papá Antony",
      "Antony Jr."
    ],
    "featured": true,
    "message": "Ya con traje y diploma universitario y todavía tienes la fuerza y la alegría para cargarme en brazos. Mi foto favorita de todo el año."
  },
  {
    "id": "photo-90",
    "slug": "90-papa-abuela-elba-y-antony-jr-en-el-campo",
    "thumb": "media/fotos/thumbs/90-papa-abuela-elba-y-antony-jr-en-el-campo.webp",
    "full": "media/fotos/full/90-papa-abuela-elba-y-antony-jr-en-el-campo.webp",
    "width": 1600,
    "height": 1200,
    "title": "Al día siguiente en casa de la abuela",
    "dateLabel": "10 de mayo de 2026",
    "year": 2026,
    "category": "campo-y-naturaleza",
    "people": [
      "Papá Antony",
      "Antony Jr.",
      "Abuela Elba"
    ],
    "featured": true,
    "message": "Un día después de mi grado volvimos al campo donde la abuela Elba entre flores rojas y casa de barro. Nunca olvidamos nuestras raíces."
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
      "Papá Antony",
      "Mamá Maricel",
      "Antony Jr.",
      "Familiares"
    ],
    "featured": false,
    "message": "Noche de obsequios y flores en casa. Siempre presente en cada reunión que une a los nuestros."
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
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Un pulgar arriba tuyo mientras almorzábamos fuera en aquel Día de la Madre de 2019. Sara apenas era una niña."
  },
  {
    "id": "photo-93",
    "slug": "93-papa-y-antony-jr-bajo-los-arboles-2019",
    "thumb": "media/fotos/thumbs/93-papa-y-antony-jr-bajo-los-arboles-2019.webp",
    "full": "media/fotos/full/93-papa-y-antony-jr-bajo-los-arboles-2019.webp",
    "width": 1600,
    "height": 1200,
    "title": "Abrazo bajo la sombra en 2019",
    "dateLabel": "27 de junio de 2019",
    "year": 2019,
    "category": "campo-y-naturaleza",
    "people": [
      "Papá Antony",
      "Antony Jr."
    ],
    "featured": false,
    "message": "Yo adolescente con mi camisa vinotinto abrazándote fuerte bajo los árboles. Desde siempre has sido mi refugio."
  },
  {
    "id": "photo-94",
    "slug": "94-papa-selfie-piscina-y-montanas-2019",
    "thumb": "media/fotos/thumbs/94-papa-selfie-piscina-y-montanas-2019.webp",
    "full": "media/fotos/full/94-papa-selfie-piscina-y-montanas-2019.webp",
    "width": 1600,
    "height": 1200,
    "title": "Entre palmeras y montañas de paseo",
    "dateLabel": "27 de junio de 2019",
    "year": 2019,
    "category": "retratos-de-papa",
    "people": [
      "Papá Antony"
    ],
    "featured": false,
    "message": "Selfie tuya en la piscina rodeada de cerros áridos y palmeras en aquel paseo soleado de mitad de año."
  },
  {
    "id": "photo-95",
    "slug": "95-papa-y-mama-junto-al-rio-y-acantilados-2019",
    "thumb": "media/fotos/thumbs/95-papa-y-mama-junto-al-rio-y-acantilados-2019.webp",
    "full": "media/fotos/full/95-papa-y-mama-junto-al-rio-y-acantilados-2019.webp",
    "width": 1200,
    "height": 1600,
    "title": "Junto al río y los acantilados",
    "dateLabel": "27 de junio de 2019",
    "year": 2019,
    "category": "campo-y-naturaleza",
    "people": [
      "Papá Antony",
      "Mamá Maricel"
    ],
    "featured": true,
    "message": "Qué fotografía tan limpia de mamá y tú frente a los peñascos y el agua del río. Puro aire libre y cariño."
  },
  {
    "id": "photo-96",
    "slug": "96-papa-y-mama-junto-al-rio-y-acantilados-2019-2",
    "thumb": "media/fotos/thumbs/96-papa-y-mama-junto-al-rio-y-acantilados-2019-2.webp",
    "full": "media/fotos/full/96-papa-y-mama-junto-al-rio-y-acantilados-2019-2.webp",
    "width": 1200,
    "height": 1600,
    "title": "Otro abrazo frente al cañón",
    "dateLabel": "27 de junio de 2019",
    "year": 2019,
    "category": "campo-y-naturaleza",
    "people": [
      "Papá Antony",
      "Mamá Maricel"
    ],
    "featured": false,
    "message": "Segundos después en la orilla del mismo río, guardando más recuerdos de ese día de sol."
  },
  {
    "id": "photo-97",
    "slug": "97-cumpleanos-50-papa-familia-completa",
    "thumb": "media/fotos/thumbs/97-cumpleanos-50-papa-familia-completa.webp",
    "full": "media/fotos/full/97-cumpleanos-50-papa-familia-completa.webp",
    "width": 1600,
    "height": 1200,
    "title": "Los cuatro celebrando tus 50 años",
    "dateLabel": "11 de diciembre de 2025",
    "year": 2025,
    "category": "cumpleanos-50",
    "people": [
      "Papá Antony",
      "Mamá Maricel",
      "Sara Sofía",
      "Antony Jr."
    ],
    "featured": true,
    "message": "Nuestra foto insignia en casa: tú con tu chaqueta verde oliva abrazándonos a los tres frente a la torta y los globos de tus 50. Ahora vamos por tus 51."
  }
];
