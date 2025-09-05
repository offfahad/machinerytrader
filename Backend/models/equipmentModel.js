const categories = [
  {
    id: 1,
    name: "Skid Steers",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_1055.png?v=16",
  },
  {
    id: 2,
    name: "Mini Excavators",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_1033.png?v=16",
  },
  {
    id: 3,
    name: "Excavators",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_1031.png?v=16",
  },
  {
    id: 4,
    name: "Forklifts",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_1036.png?v=16",
  },
  {
    id: 5,
    name: "Lifts",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_1040.png?v=16",
  },
  {
    id: 6,
    name: "Dozers",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_1025.png?v=16",
  },
  {
    id: 7,
    name: "Trenchers / Cable Plows",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_1058.png?v=16",
  },
  {
    id: 8,
    name: "Cranes",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_1015.png?v=16",
  },
  {
    id: 9,
    name: "Loader Backhoes",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_1046.png?v=16",
  },
  {
    id: 10,
    name: "Wheel Loaders",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_1060.png?v=16",
  },
  {
    id: 11,
    name: "Forestry Equipment",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_1035.png?v=16",
  },
  {
    id: 12,
    name: "Drills",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_1028.png?v=16",
  },
  {
    id: 13,
    name: "Motor Graders",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_1048.png?v=16",
  },
  {
    id: 14,
    name: "Sweepers / Broom Equipment",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_1057.png?v=16",
  },
  {
    id: 15,
    name: "Aggregate Equipment",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_1001.png?v=16",
  },
  {
    id: 16,
    name: "Telehandlers",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_1038.png?v=16",
  },
  {
    id: 17,
    name: "Off-Highway Trucks",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_1049.png?v=16",
  },
  {
    id: 18,
    name: "Asphalt / Pavers / Concrete Equipment",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_1007.png?v=16",
  },
  {
    id: 19,
    name: "Construction Attachments",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_81.png?v=16",
  },
  {
    id: 20,
    name: "Dismantled Machines",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_400002.png?v=16",
  },
  {
    id: 21,
    name: "Parts",
    img: "https://media.sandhills.com/CDN/Images/Icons/Categories/PNG/Machinery/Icon_400003.png?v=16",
  },
];

const manufacturers = [
  { id: 1, name: "Caterpillar", categoryIds: [1, 2, 3, 6, 8, 10, 13, 15, 17] },
  { id: 2, name: "John Deere", categoryIds: [1, 2, 3, 6, 9, 10, 11, 13] },
  { id: 3, name: "Komatsu", categoryIds: [1, 2, 3, 6, 10, 13, 17] },
  { id: 4, name: "Bobcat", categoryIds: [1, 2, 16] },
  { id: 5, name: "Volvo", categoryIds: [3, 6, 10, 13] },
  { id: 6, name: "Case", categoryIds: [1, 2, 3, 6, 9, 10] },
  { id: 7, name: "Hitachi", categoryIds: [2, 3, 6] },
  { id: 8, name: "JCB", categoryIds: [1, 2, 3, 4, 9, 16] },
  { id: 9, name: "Kubota", categoryIds: [1, 2, 9] },
  { id: 10, name: "Liebherr", categoryIds: [3, 8, 10, 13] },
  { id: 11, name: "Terex", categoryIds: [8, 10, 15] },
  { id: 12, name: "Doosan", categoryIds: [1, 2, 3, 6, 10] },
  { id: 13, name: "Hyundai", categoryIds: [2, 3, 6, 10] },
  { id: 14, name: "SANY", categoryIds: [2, 3, 6, 8, 10, 13] },
  { id: 15, name: "XCMG", categoryIds: [3, 6, 8, 10, 13] },
  { id: 16, name: "Wacker Neuson", categoryIds: [1, 2, 7] },
  { id: 17, name: "Ditch Witch", categoryIds: [7, 12] },
  { id: 18, name: "Vermeer", categoryIds: [7, 11, 12] },
  { id: 19, name: "Bomag", categoryIds: [13, 18] },
  { id: 20, name: "Atlas Copco", categoryIds: [12, 15] },
];

const models = [
  // Caterpillar models
  { id: 1, name: "CAT 259D", manufacturerId: 1, categoryId: 1 },
  { id: 2, name: "CAT 305.5E2", manufacturerId: 1, categoryId: 2 },
  { id: 3, name: "CAT 320", manufacturerId: 1, categoryId: 3 },
  { id: 4, name: "CAT D6", manufacturerId: 1, categoryId: 6 },
  { id: 5, name: "CAT 950M", manufacturerId: 1, categoryId: 10 },

  // John Deere models
  { id: 6, name: "JD 325G", manufacturerId: 2, categoryId: 3 },
  { id: 7, name: "JD 850L", manufacturerId: 2, categoryId: 6 },
  { id: 8, name: "JD 624L", manufacturerId: 2, categoryId: 10 },
  { id: 9, name: "JD 672GP", manufacturerId: 2, categoryId: 13 },

  // Komatsu models
  { id: 10, name: "PC78US-11", manufacturerId: 3, categoryId: 2 },
  { id: 11, name: "PC360LC-11", manufacturerId: 3, categoryId: 3 },
  { id: 12, name: "WA380-8", manufacturerId: 3, categoryId: 10 },

  // Bobcat models
  { id: 13, name: "T650", manufacturerId: 4, categoryId: 1 },
  { id: 14, name: "E35", manufacturerId: 4, categoryId: 2 },
  { id: 15, name: "TL35.70", manufacturerId: 4, categoryId: 16 },

  // Volvo models
  { id: 16, name: "EC220E", manufacturerId: 5, categoryId: 3 },
  { id: 17, name: "L90H", manufacturerId: 5, categoryId: 10 },
  { id: 18, name: "G970", manufacturerId: 5, categoryId: 13 },

  // Case models
  { id: 19, name: "580N", manufacturerId: 6, categoryId: 9 },
  { id: 20, name: "621G", manufacturerId: 6, categoryId: 10 },

  // Additional models for other categories
  { id: 21, name: "Liebherr LTM 1100", manufacturerId: 10, categoryId: 8 },
  { id: 22, name: "Terex RT 780", manufacturerId: 11, categoryId: 8 },
  { id: 23, name: "Ditch Witch JT25", manufacturerId: 17, categoryId: 7 },
  { id: 24, name: "Vermeer SC60TX", manufacturerId: 18, categoryId: 7 },
  { id: 25, name: "Bomag BW211", manufacturerId: 19, categoryId: 13 },
];

const equipment = [
  {
    id: 1,
    title: "Caterpillar 259D Skid Steer Loader",
    categoryId: 1,
    manufacturerId: 1,
    modelId: 1,
    year: 2020,
    price: 48500,
    location: "Texas, USA",
    hours: 1200,
    description:
      "Well maintained skid steer loader with low hours. Includes auxiliary hydraulics, air conditioning, and ride control.",
    images: [
      "https://media.sandhills.com/img.axd?id=10004018347&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKRW%2byABvlj3SZdCAoDNnA%2f0O6vWTf3I81o%3d",
      "https://media.sandhills.com/img.axd?id=10004018321&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKRv0KNG2fDDQF1IUrwMULCZ41sS%2bD2lHpM%3d",
      "https://media.sandhills.com/img.axd?id=10004018333&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKSfUFI%2fQvIEKwaNXNJZMSYA0LZ7NXmmjjU%3d",
    ],
    specifications: {
      engine: "CAT C3.4B Diesel",
      horsepower: "74 HP",
      operatingWeight: "7550 lb",
      fuelType: "Diesel",
      drive: "4WD",
      liftCapacity: "2200 lb",
    },
  },
  {
    id: 2,
    title: "John Deere 325G Excavator",
    categoryId: 3,
    manufacturerId: 2,
    modelId: 6,
    year: 2019,
    price: 89500,
    location: "Ohio, USA",
    hours: 2500,
    description:
      "Low-hour John Deere excavator in excellent condition. Includes thumb, hydraulic quick coupler, and climate control cab.",
    images: [
      "https://media.sandhills.com/img.axd?id=10004018347&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKRW%2byABvlj3SZdCAoDNnA%2f0O6vWTf3I81o%3d",
      "https://media.sandhills.com/img.axd?id=10004018321&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKRv0KNG2fDDQF1IUrwMULCZ41sS%2bD2lHpM%3d",
      "https://media.sandhills.com/img.axd?id=10004018333&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKSfUFI%2fQvIEKwaNXNJZMSYA0LZ7NXmmjjU%3d",
    ],
    specifications: {
      engine: "John Deere 4045",
      horsepower: "115 HP",
      operatingWeight: "25800 lb",
      fuelType: "Diesel",
      diggingDepth: "18' 6\"",
      bucketCapacity: "1.25 yd³",
    },
  },
  {
    id: 3,
    title: "Komatsu PC360LC-11 Excavator",
    categoryId: 3,
    manufacturerId: 3,
    modelId: 11,
    year: 2018,
    price: 125000,
    location: "California, USA",
    hours: 4200,
    description:
      "Heavy-duty Komatsu excavator with excellent maintenance records. Perfect for large construction projects.",
    images: [
      "https://media.sandhills.com/img.axd?id=10004018347&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKRW%2byABvlj3SZdCAoDNnA%2f0O6vWTf3I81o%3d",
      "https://media.sandhills.com/img.axd?id=10004018321&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKRv0KNG2fDDQF1IUrwMULCZ41sS%2bD2lHpM%3d",
      "https://media.sandhills.com/img.axd?id=10004018333&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKSfUFI%2fQvIEKwaNXNJZMSYA0LZ7NXmmjjU%3d",
    ],
    specifications: {
      engine: "Komatsu SAA6D114E-3",
      horsepower: "257 HP",
      operatingWeight: "79200 lb",
      fuelType: "Diesel",
      diggingDepth: "24' 7\"",
      bucketCapacity: "2.12 yd³",
    },
  },
  {
    id: 4,
    title: "Bobcat T650 Skid Steer Loader",
    categoryId: 1,
    manufacturerId: 4,
    modelId: 13,
    year: 2021,
    price: 42500,
    location: "Florida, USA",
    hours: 800,
    description:
      "Like-new Bobcat skid steer with very low hours. Includes Bob-Tach system, high flow hydraulics, and deluxe cab.",
    images: [
      "https://media.sandhills.com/img.axd?id=10004018347&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKRW%2byABvlj3SZdCAoDNnA%2f0O6vWTf3I81o%3d",
      "https://media.sandhills.com/img.axd?id=10004018321&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKRv0KNG2fDDQF1IUrwMULCZ41sS%2bD2lHpM%3d",
      "https://media.sandhills.com/img.axd?id=10004018333&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKSfUFI%2fQvIEKwaNXNJZMSYA0LZ7NXmmjjU%3d",
    ],
    specifications: {
      engine: "Kubota V3307",
      horsepower: "74 HP",
      operatingWeight: "7900 lb",
      fuelType: "Diesel",
      drive: "4WD",
      liftCapacity: "2500 lb",
    },
  },
  {
    id: 5,
    title: "Volvo EC220E Excavator",
    categoryId: 3,
    manufacturerId: 5,
    modelId: 16,
    year: 2020,
    price: 109500,
    location: "New York, USA",
    hours: 1800,
    description:
      "Efficient Volvo excavator with advanced fuel-saving technology. Comfortable cab with excellent visibility.",
    images: [
      "https://media.sandhills.com/img.axd?id=10004018347&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKRW%2byABvlj3SZdCAoDNnA%2f0O6vWTf3I81o%3d",
      "https://media.sandhills.com/img.axd?id=10004018321&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKRv0KNG2fDDQF1IUrwMULCZ41sS%2bD2lHpM%3d",
      "https://media.sandhills.com/img.axd?id=10004018333&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKSfUFI%2fQvIEKwaNXNJZMSYA0LZ7NXmmjjU%3d",
    ],
    specifications: {
      engine: "Volvo D6E",
      horsepower: "162 HP",
      operatingWeight: "49400 lb",
      fuelType: "Diesel",
      diggingDepth: "22' 4\"",
      bucketCapacity: "1.5 yd³",
    },
  },
  {
    id: 6,
    title: "Case 580N Loader Backhoe",
    categoryId: 9,
    manufacturerId: 6,
    modelId: 19,
    year: 2017,
    price: 48500,
    location: "Georgia, USA",
    hours: 3200,
    description:
      "Versatile loader backhoe in great working condition. Perfect for construction and utility work.",
    images: [
      "https://media.sandhills.com/img.axd?id=10004018347&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKRW%2byABvlj3SZdCAoDNnA%2f0O6vWTf3I81o%3d",
      "https://media.sandhills.com/img.axd?id=10004018321&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKRv0KNG2fDDQF1IUrwMULCZ41sS%2bD2lHpM%3d",
      "https://media.sandhills.com/img.axd?id=10004018333&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKSfUFI%2fQvIEKwaNXNJZMSYA0LZ7NXmmjjU%3d",
    ],
    specifications: {
      engine: "Case 445T",
      horsepower: "85 HP",
      operatingWeight: "14250 lb",
      fuelType: "Diesel",
      loaderCapacity: "1.25 yd³",
      diggingDepth: "14' 6\"",
    },
  },
  {
    id: 7,
    title: "Liebherr LTM 1100 Crane",
    categoryId: 8,
    manufacturerId: 10,
    modelId: 21,
    year: 2015,
    price: 485000,
    location: "Illinois, USA",
    hours: 6500,
    description:
      "Powerful mobile crane with excellent lifting capacity. Well-maintained with full service history.",
    images: [
      "https://media.sandhills.com/img.axd?id=10004018347&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKRW%2byABvlj3SZdCAoDNnA%2f0O6vWTf3I81o%3d",
      "https://media.sandhills.com/img.axd?id=10004018321&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKRv0KNG2fDDQF1IUrwMULCZ41sS%2bD2lHpM%3d",
      "https://media.sandhills.com/img.axd?id=10004018333&wid=4326182721&rwl=False&p=&ext=&w=614&h=460&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=%2fuLY9Hz3YKSfUFI%2fQvIEKwaNXNJZMSYA0LZ7NXmmjjU%3d",
    ],
    specifications: {
      engine: "Liebbherr D936",
      horsepower: "400 HP",
      maxLiftingCapacity: "100 tons",
      fuelType: "Diesel",
      boomLength: "197'",
      drive: "8x4x4",
    },
  },
];

// Export functions remain the same as before
export const findAllCategories = async () => {
  return categories;
};

export const findManufacturersByCategory = async (category) => {
  if (!category || category === "All Categories") {
    return manufacturers;
  }

  const categoryObj = categories.find((cat) => cat.name === category);
  if (!categoryObj) return [];

  return manufacturers.filter((man) =>
    man.categoryIds.includes(categoryObj.id)
  );
};

export const findModelsByFilters = async (category, manufacturerIds) => {
  let filteredModels = models;

  if (category && category !== "All Categories") {
    const categoryObj = categories.find((cat) => cat.name === category);
    if (categoryObj) {
      filteredModels = filteredModels.filter(
        (model) => model.categoryId === categoryObj.id
      );
    }
  }

  if (manufacturerIds) {
    const ids = Array.isArray(manufacturerIds)
      ? manufacturerIds.map((id) => parseInt(id))
      : [parseInt(manufacturerIds)];

    filteredModels = filteredModels.filter((model) =>
      ids.includes(model.manufacturerId)
    );
  }

  return filteredModels;
};

export const findEquipmentByFilters = async (filters) => {
  let filteredEquipment = equipment;

  // 1. Category filter
  if (filters.category && filters.category !== "All Categories") {
    const categoryObj = categories.find((cat) => cat.name === filters.category);
    if (categoryObj) {
      filteredEquipment = filteredEquipment.filter(
        (item) => item.categoryId === categoryObj.id
      );
    }
  }

  // 2. Manufacturer filter
  if (filters.manufacturers && filters.manufacturers.length > 0) {
    const manufacturerIds = Array.isArray(filters.manufacturers)
      ? filters.manufacturers.map((id) => parseInt(id))
      : [parseInt(filters.manufacturers)];

    filteredEquipment = filteredEquipment.filter((item) =>
      manufacturerIds.includes(item.manufacturerId)
    );
  }

  // 3. Model filter
  if (filters.models && filters.models.length > 0) {
    const modelIds = Array.isArray(filters.models)
      ? filters.models.map((id) => parseInt(id))
      : [parseInt(filters.models)];

    filteredEquipment = filteredEquipment.filter((item) =>
      modelIds.includes(item.modelId)
    );
  }

  // 4. Keyword search
  if (filters.keyword) {
    const keyword = filters.keyword.toLowerCase();
    filteredEquipment = filteredEquipment.filter(
      (item) =>
        item.title.toLowerCase().includes(keyword) ||
        item.description.toLowerCase().includes(keyword)
    );
  }

  return filteredEquipment;
};

export const findEquipmentById = async (id) => {
  return equipment.find((item) => item.id === parseInt(id));
};
