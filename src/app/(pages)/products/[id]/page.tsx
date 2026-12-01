import { apiServices } from "@/services/api";
import ProductDetailClient from "./ProductDetailClient";

export const dynamicParams = false;

export async function generateStaticParams() {
  const firstPage = await apiServices.getAllProducts(1);
  const products = [...firstPage.data];

  for (let page = 2; page <= firstPage.metadata.numberOfPages; page += 1) {
    const response = await apiServices.getAllProducts(page);
    products.push(...response.data);
  }

  return products.map((product) => ({
    id: product._id,
  }));
}

export default function ProductDetailPage() {
  return <ProductDetailClient />;
}
