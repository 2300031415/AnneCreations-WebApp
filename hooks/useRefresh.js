import { useState, useCallback } from "react";

export const useRefresh = (refreshFunction) => {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    if (!refreshFunction) return;

    setRefreshing(true);
    try {
      await refreshFunction();
    } catch (err) {
      console.error("Refresh failed:", err);
    } finally {
      setRefreshing(false);
    }
  }, [refreshFunction]);

  return { refreshing, onRefresh };
};
