import { OrderStatus } from "~/constants/order";
import { CartItem } from "~/models/CartItem";
import { Order } from "~/models/Order";
import { AvailableProduct, Product } from "~/models/Product";

export const products: Product[] = [
  {
    description: "9023 pieces",
    id: "7567ec4b-b10c-48c5-9345-fc73c48a80aa",
    price: 999,
    title: "LEGO Star Wars Death Star",
  },
  {
    description: "7541 pieces",
    id: "7567ec4b-b10c-48c5-9345-fc73c48a80a1",
    price: 800,
    title: "LEGO Star Wars Millennium Falcon",
  },
  {
    description: "2970 pieces",
    id: "7567ec4b-b10c-48c5-9345-fc73c48a80a3",
    price: 300,
    title: "LEGO Jango Fett’s Starship",
  },
  {
    description: "1445 pieces",
    id: "7567ec4b-b10c-48c5-9345-fc73348a80a1",
    price: 190,
    title: "LEGO Transformers Soundwave",
  },
  {
    description: "4090 pieces",
    id: "7567ec4b-b10c-48c5-9445-fc73c48a80a2",
    price: 330,
    title: "LEGO Ideas River Steamboat",
  },
  {
    description: "5347 pieces",
    id: "7567ec4b-b10c-45c5-9345-fc73c48a80a1",
    price: 120,
    title: "LEGO Icons Game Boy",
  },
];

export const availableProducts: AvailableProduct[] = products.map(
  (product, index) => ({ ...product, count: index + 1 }),
);

export const cart: CartItem[] = [
  {
    product: {
      description: "9023 pieces",
      id: "7567ec4b-b10c-48c5-9345-fc73c48a80aa",
      price: 999,
      title: "LEGO Star Wars Death Star",
    },
    count: 2,
  },
  {
    product: {
      description: "5347 pieces",
      id: "7567ec4b-b10c-45c5-9345-fc73c48a80a1",
      price: 120,
      title: "LEGO Icons Game Boy",
    },
    count: 5,
  },
];

export const orders: Order[] = [
  {
    id: "1",
    address: {
      address: "some address",
      firstName: "Name",
      lastName: "Surname",
      comment: "",
    },
    items: [
      { productId: "7567ec4b-b10c-48c5-9345-fc73c48a80aa", count: 2 },
      { productId: "7567ec4b-b10c-45c5-9345-fc73c48a80a1", count: 5 },
    ],
    statusHistory: [
      { status: OrderStatus.Open, timestamp: Date.now(), comment: "New order" },
    ],
  },
  {
    id: "2",
    address: {
      address: "another address",
      firstName: "John",
      lastName: "Doe",
      comment: "Ship fast!",
    },
    items: [{ productId: "7567ec4b-b10c-48c5-9345-fc73c48a80aa", count: 3 }],
    statusHistory: [
      {
        status: OrderStatus.Sent,
        timestamp: Date.now(),
        comment: "Fancy order",
      },
    ],
  },
];
