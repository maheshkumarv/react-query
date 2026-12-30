import { useQuery } from "@tanstack/react-query";

export const useProduct = () => {
  const fetchProducts = async () => {
    const response = await fetch("https://dummyjson.com/products");
    const productsData = await response.json();
    return productsData;
  };

  const { isLoading, error, data } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });
  return { isLoading, error, data };
};
