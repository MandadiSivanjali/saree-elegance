import store from "../../../data/products.json";

export function GET() {
  return Response.json(store.products);
}