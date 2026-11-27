import { Category } from "@/shared/interfaces/category";
import { Store } from "@/shared/interfaces/store";

// TODO: substituir pelos dados da API quando os endpoints da Home existirem.

export const bestStoresMock: Store[] = [
  {
    id: "1",
    image:
      "https://images.pexels.com/photos/31089991/pexels-photo-31089991.jpeg",
    name: "Mariazinha",
    address: "Rua Pedro de Almeida Pires, 209",
    category: "Padaria",
    distance: "2km",
    minValue: 40.5,
    maxValue: 120,
  },
  {
    id: "2",
    image:
      "https://images.pexels.com/photos/18090414/pexels-photo-18090414.jpeg",
    name: "Brasa Hamburgueria",
    address: "Av Leonardo Vilas Boas, 3029",
    category: "Hamburgueria",
    distance: "2km",
    minValue: 32,
    maxValue: 80,
  },
  {
    id: "3",
    image:
      "https://images.pexels.com/photos/39422920/pexels-photo-39422920.jpeg",
    name: "Pizzaria do Zé",
    address: "Rua Alberto Santos Dumont, 123",
    category: "Pizzaria",
    distance: "2km",
    minValue: 60,
    maxValue: 120,
  },
];

export const categoriesMock: Category[] = [
  {
    id: "cafes",
    label: "Cafés",
    image: require("../../../assets/images/home/category-cafes.jpg"),
    icon: "coffee",
  },
  {
    id: "almocos",
    label: "Almoços",
    image: require("../../../assets/images/home/category-almocos.jpg"),
    icon: "restaurant",
    iconSize: 29,
  },
  {
    id: "esporte",
    label: "Esporte",
    image: require("../../../assets/images/home/category-esporte.jpg"),
    icon: "sport",
  },
];

export const madeForYouMock: Store[] = [
  {
    id: "4",
    image:
      "https://images.pexels.com/photos/31089991/pexels-photo-31089991.jpeg",
    name: "Full Coffe",
    address: "R. Cel. José V. Vilas Bôas, 307 - Centro",
    category: "Café",
    distance: "0.5km",
    minValue: 40,
    maxValue: 120,
  },
  {
    id: "5",
    image:
      "https://images.pexels.com/photos/18090414/pexels-photo-18090414.jpeg",
    name: "General Restaurante de Botucatu",
    address: "R. Gen. Teles, 1299 - Centro, Botucatu - SP, 18602-120",
    category: "Restaurante",
    distance: "0.5km",
    minValue: 40,
    maxValue: 60,
  },
  {
    id: "6",
    image:
      "https://images.pexels.com/photos/39422920/pexels-photo-39422920.jpeg",
    name: "Pedra do Índio",
    address:
      "Ecoparque Pedra do Índio, Sítio Planalto, Estr. p/ Fazenda Boa Vista, Km 7 - Zona Rural, Botucatu - SP, 18600-000",
    category: "Passeio",
    distance: "5km",
    minValue: 200,
    maxValue: 210,
  },
];
