
interface ProductTypes {
  id: number;
  name: string;
  [property: string]: string | number;
}

let mobiles: ProductTypes = {
  id: 837290,
  name: "Reno 12 Pro",
  model: 2016,
  series: "Reno",
};

let utensils: ProductTypes = {
  id: 2096938,
  name: "Fry pan",
  material: "Ceramic",
  capacity: "2L",
};
