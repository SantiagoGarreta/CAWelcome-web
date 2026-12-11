import mayoresImage from "../../assets/Mayores.jpeg";
import femeninoImage from "../../assets/PlantelFemenino.jpeg";
import formativasImage from "../../assets/FormativasPortada.jpeg";

export const navItems = [
  { label: "Básquet", href: "/#basquet" },
  { label: "Historia", href: "/historia" },
  { label: "Socios", href: "/#socios" },
  { label: "Noticias", href: "/noticias" },
  { label: "El club", href: "/club" },
];

export const basketballGroups = [
  { title: "Mayores", text: "En preparación para la LDA 2027. El camino de regreso a Primera empieza acá.", href: "/basquet/mayores", image: mayoresImage, imageAlt: "Jugador del plantel mayor de Welcome durante un partido", imagePosition: "center" },
  { title: "Formativas", text: "Categorías de formación del club, incluida la U16 femenina.", href: "/basquet/formativas", image: formativasImage, imageAlt: "Jugador de formativas de Welcome durante un entrenamiento", imagePosition: "center 22%" },
  { title: "Femenino social", text: "Un espacio de básquet femenino social para compartir y jugar. La categoría U16 femenina integra las formativas.", href: "/basquet/femenino", image: femeninoImage, imageAlt: "Plantel femenino de Welcome posando en la cancha", imagePosition: "center" },
];
