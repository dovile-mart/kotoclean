export const employees = [
  {
    id: 1,
    name: "Anna Virtanen",
  },
  {
    id: 2,
    name: "Mikko Laine",
  },
  {
    id: 3,
    name: "Sara Niemi",
  },
  {
    id: 4,
    name: "Matti Mäkinen",
  },
];

export const workplaces = [
  {
    id: 1,
    name: "Karhutie 5, 00100 Helsinki",
    permanentEmployees: [1, 2],
    substituteEmployees: [4],
  },
  {
    id: 2,
    name: "Torikuja 3, 00120 Helsinki",
    permanentEmployees: [3],
    substituteEmployees: [1, 4],
  },
  {
    id: 3,
    name: "Tikkurilantie 10, 01300 Vantaa",
    permanentEmployees: [2],
    substituteEmployees: [4],
  },
];
