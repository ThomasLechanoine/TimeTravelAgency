import paris from "@/assets/paris-1889.jpg";
import cretaceous from "@/assets/cretaceous.jpg";
import florence from "@/assets/florence-1504.jpg";
import woodstock from "@/assets/Gemini_Generated_Woodstock.png";
import rome from "@/assets/Gemini_Generated_Rome.png";
import year2000 from "@/assets/Gemini_Generated_2000.png";

export interface Destination {
  slug: string;
  bookingValue: string;
  title: string;
  era: string;
  description: string;
  longDescription: string;
  image: string;
}

export const destinations: Destination[] = [
  {
    slug: "paris-1889",
    bookingValue: "paris-1889",
    title: "Paris, 1889",
    era: "Exposition Universelle",
    description:
      "Assistez à l'inauguration de la Tour Eiffel. Flânez parmi les pavillons du monde entier et vivez l'effervescence de la Belle Époque.",
    longDescription:
      "Plongez au cœur de la Belle Époque et découvrez Paris dans toute sa splendeur lors de l'Exposition Universelle de 1889. Assistez à l'inauguration de la Tour Eiffel par Gustave Eiffel lui-même, promenez-vous le long des Champs-Élysées illuminés par les premières lumières électriques, et imprégnez-vous de l'atmosphère d'une ville en pleine révolution culturelle et technologique.\n\nVotre voyage comprend un accès VIP aux pavillons du monde entier, un dîner gastronomique au sommet de la Tour Eiffel, et une rencontre exclusive avec les plus grands esprits de l'époque — de Louis Pasteur à Guy de Maupassant.",
    image: paris,
  },
  {
    slug: "cretaceous",
    bookingValue: "cretaceous",
    title: "Crétacé",
    era: "−66 millions d'années",
    description:
      "Marchez parmi les dinosaures dans des jungles primordiales. Une aventure sécurisée au cœur de la préhistoire.",
    longDescription:
      "Remontez 66 millions d'années dans le passé pour une expédition au Crétacé supérieur, la dernière grande ère des dinosaures. Observez des Tyrannosaures Rex dans leur habitat naturel, survolez des forêts de fougères géantes en aérobulle sécurisée, et explorez des écosystèmes disparus depuis des millénaires.\n\nChaque voyageur est équipé d'un bouclier temporel de dernière génération garantissant une sécurité absolue. Nos guides paléontologues certifiés vous accompagnent tout au long de cette aventure hors du commun, entre observation scientifique et émerveillement pur.",
    image: cretaceous,
  },
  {
    slug: "florence-1504",
    bookingValue: "florence-1504",
    title: "Florence, 1504",
    era: "Renaissance Italienne",
    description:
      "Rencontrez Michel-Ange et Léonard de Vinci. Découvrez l'art et le génie de la Renaissance à leur apogée.",
    longDescription:
      "Voyagez dans la Florence de 1504, au cœur de la Renaissance italienne, et assistez au dévoilement du David de Michel-Ange sur la Piazza della Signoria. Visitez l'atelier de Léonard de Vinci, observez ses inventions en cours de conception, et participez à un banquet organisé par les Médicis.\n\nExplorez les ruelles pavées de la cité, admirez le Dôme de Brunelleschi sous le soleil toscan, et laissez-vous porter par l'effervescence artistique et intellectuelle d'une époque qui a changé le monde à jamais. Un voyage pour les amoureux de l'art, de la beauté et du génie humain.",
    image: florence,
  },
  {
    slug: "woodstock-1969",
    bookingValue: "woodstock-1969",
    title: "Woodstock, 1969",
    era: "Août 1969",
    description: "Vivez l'expérience ultime du festival de Woodstock. Trois jours de paix, de musique et d'amour.",
    longDescription: "Rejoignez 400 000 autres spectateurs pour le festival de musique le plus célèbre de l'histoire. Écoutez Jimi Hendrix, Janis Joplin et The Who sur scène. Plongez dans la contre-culture des années 60 et ressentez l'énergie unique de cet événement légendaire.\n\nVotre pass inclusif vous donne accès aux coulisses pour rencontrer les techniciens du son légendaires, un emplacement de camping premium loin de la boue, et des repas bio préparés par la communauté. Une immersion totale dans l'utopie hippie avec tout le confort moderne discret.",
    image: woodstock,
  },
  {
    slug: "rome-antique",
    bookingValue: "rome-antique",
    title: "Rome Antique",
    era: "120-180 ap. J.-C.",
    description: "Découvrez la Rome de Marc Aurèle. Gladiateurs, philosophie et grandeur impériale.",
    longDescription: "Explorez Rome à l'apogée de sa puissance sous le règne de l'empereur philosophe Marc Aurèle. Assistez à des jeux au Colisée, déambulez dans le Forum Romanum et découvrez la vie quotidienne des citoyens romains. Une immersion totale dans l'Antiquité.\n\nSéjournez dans une domus luxueuse sur le mont Palatin, profitez de banquets romains authentiques (sans garum excessif), et bénéficiez d'un accès réservé aux thermes impériaux. Nos guides historiens vous feront découvrir les secrets politiques du Sénat et les merveilles architecturales de la Ville Éternelle.",
    image: rome,
  },
  {
    slug: "an-2000",
    bookingValue: "an-2000",
    title: "Passage à l'an 2000",
    era: "Fin 90 / Début 2000",
    description: "Célébrez le nouveau millénaire. L'euphorie, la musique pop et le bug de l'an 2000.",
    longDescription: "Revivez le compte à rebours le plus attendu de l'histoire moderne. Dansez sur les hits des années 90, découvrez les débuts d'Internet et vivez l'excitation mondiale du passage au nouveau millénaire sans la peur du bug de l'an 2000.\n\nParticipez à la plus grande fête de l'histoire à Paris sur les Champs-Élysées ou à Times Square à New York. Profitez d'une connexion internet 56k d'époque simulée pour l'authenticité, jouez à la première PlayStation, et repartez avec des souvenirs \"Millennium\" collectors. Le futur n'a jamais été aussi nostalgique.",
    image: year2000,
  },
];

export const getDestinationBySlug = (slug: string) =>
  destinations.find((d) => d.slug === slug);
