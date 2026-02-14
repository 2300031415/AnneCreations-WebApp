import { useCallback } from "react";
import { useOrderStore } from "../store/OrderStore";

export const useOrder = () => {
  const {
    fetchOrders,
    orders,
    totalOrders,
    totalPages,
    currentPage,
    error,
    isLoading,
  } = useOrderStore();

  // wrap fetchOrders with useCallback (so components don’t re-render unnecessarily)
  const getOrders = useCallback(
    async (page = 1) => {
      try {
        await fetchOrders(page);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
      }
    },
    [fetchOrders]
  );

  return {
    orders,
    totalOrders,
    totalPages,
    currentPage,
    error,
    isLoading,
    getOrders,
  };
};
