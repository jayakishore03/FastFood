// ================= ICON IMPORTS =================
import arrowBack from "../app/assets/icons/arrow-back.png";
import arrowDown from "../app/assets/icons/arrow-down.png";
import arrowRight from "../app/assets/icons/arrow-right.png";
import bag from "../app/assets/icons/bag.png";
import check from "../app/assets/icons/check.png";
import clock from "../app/assets/icons/clock.png";
import dollar from "../app/assets/icons/dollar.png";
import envelope from "../app/assets/icons/envelope.png";
import home from "../app/assets/icons/home.png";
import location from "../app/assets/icons/location.png";
import logout from "../app/assets/icons/logout.png";
import minus from "../app/assets/icons/minus.png";
import pencil from "../app/assets/icons/pencil.png";
import person from "../app/assets/icons/person.png";
import phone from "../app/assets/icons/phone.png";
import plus from "../app/assets/icons/plus.png";
import search from "../app/assets/icons/search.png";
import star from "../app/assets/icons/star.png";
import trash from "../app/assets/icons/trash.png";
import user from "../app/assets/icons/user.png";

// ================= IMAGE IMPORTS =================
import avatar from "../app/assets/images/avatar.png";
import avocado from "../app/assets/images/avocado.png";
import bacon from "../app/assets/images/bacon.png";
import burgerOne from "../app/assets/images/burger-one.png";
import burgerTwo from "../app/assets/images/burger-two.png";
import buritto from "../app/assets/images/buritto.png";
import cheese from "../app/assets/images/cheese.png";
import coleslaw from "../app/assets/images/coleslaw.png";
import cucumber from "../app/assets/images/cucumber.png";
import emptyState from "../app/assets/images/empty-state.png";
import fries from "../app/assets/images/fries.png";
import loginGraphic from "../app/assets/images/login-graphic.png";
import logo from "../app/assets/images/logo.png";
import mozarellaSticks from "../app/assets/images/mozarella-sticks.png";
import mushrooms from "../app/assets/images/mushrooms.png";
import onionRings from "../app/assets/images/onion-rings.png";
import onions from "../app/assets/images/onions.png";
import pizzaOne from "../app/assets/images/pizza-one.png";
import salad from "../app/assets/images/salad.png";
import success from "../app/assets/images/success.png";
import tomatoes from "../app/assets/images/tomatoes.png";

// ================== TYPES ==================
export interface Category {
  id: string;
  name: string;
}

export interface Offer {
  id: number;
  title: string;
  image: string;
  color: string;
}

export interface Side {
  name: string;
  image: string;
  price: number;
}

export interface Topping {
  name: string;
  image: string;
  price: number;
}

export interface Icons {
  arrowBack: string;
  arrowDown: string;
  arrowRight: string;
  bag: string;
  check: string;
  clock: string;
  dollar: string;
  envelope: string;
  home: string;
  location: string;
  logout: string;
  minus: string;
  pencil: string;
  person: string;
  phone: string;
  plus: string;
  search: string;
  star: string;
  trash: string;
  user: string;
}

export interface Images {
  avatar: string;
  avocado: string;
  bacon: string;
  burgerOne: string;
  burgerTwo: string;
  buritto: string;
  cheese: string;
  coleslaw: string;
  cucumber: string;
  emptyState: string;
  fries: string;
  loginGraphic: string;
  logo: string;
  mozarellaSticks: string;
  mushrooms: string;
  onionRings: string;
  onions: string;
  pizzaOne: string;
  salad: string;
  success: string;
  tomatoes: string;
}

// ================= CATEGORY DATA =================
export const CATEGORIES: Category[] = [
  { id: "1", name: "All" },
  { id: "2", name: "Burger" },
  { id: "3", name: "Pizza" },
  { id: "4", name: "Wrap" },
  { id: "5", name: "Burrito" },
];

// ================= OFFERS DATA =================
export const offers: Offer[] = [
  { id: 1, title: "SUMMER COMBO", image: burgerOne, color: "#D33B0D" },
  { id: 2, title: "BURGER BASH", image: burgerTwo, color: "#DF5A0C" },
  { id: 3, title: "PIZZA PARTY", image: pizzaOne, color: "#084137" },
  { id: 4, title: "BURRITO DELIGHT", image: buritto, color: "#EB920C" },
];

// ================= SIDES DATA =================
export const sides: Side[] = [
  { name: "Fries", image: fries, price: 3.5 },
  { name: "Onion Rings", image: onionRings, price: 4.0 },
  { name: "Mozarella Sticks", image: mozarellaSticks, price: 5.0 },
  { name: "Coleslaw", image: coleslaw, price: 2.5 },
  { name: "Salad", image: salad, price: 4.5 },
];

// ================= TOPPINGS DATA =================
export const toppings: Topping[] = [
  { name: "Avocado", image: avocado, price: 1.5 },
  { name: "Bacon", image: bacon, price: 2.0 },
  { name: "Cheese", image: cheese, price: 1.0 },
  { name: "Cucumber", image: cucumber, price: 0.5 },
  { name: "Mushrooms", image: mushrooms, price: 1.2 },
  { name: "Onions", image: onions, price: 0.5 },
  { name: "Tomatoes", image: tomatoes, price: 0.7 },
];

// ================= ICONS EXPORT =================
export const images = {
    avatar,
    avocado,
    bacon,
    burgerOne,
    burgerTwo,
    buritto,
    cheese,
    coleslaw,
    cucumber,
    emptyState,
    fries,
    loginGraphic,
    logo,
    mozarellaSticks,
    mushrooms,
    onionRings,
    onions,
    pizzaOne,
    salad,
    success,
    tomatoes,
    arrowBack,
    arrowDown,
    arrowRight,
    bag,
    check,
    clock,
    dollar,
    envelope,
    home,
    location,
    logout,
    minus,
    pencil,
    person,
    phone,
    plus,
    search,
    star,
    trash,
    user,
};
