import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useEffect } from "react";

export function useAdminAuth() {
  const [, setLocation] = useLocation();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["/api/admin/stats"],
    retry: false,
  });

  useEffect(() => {
    if (isError) {
      setLocation("/admin");
    }
  }, [isError, setLocation]);

  return { isAuthenticated: !!data && !isError, isLoading };
}
