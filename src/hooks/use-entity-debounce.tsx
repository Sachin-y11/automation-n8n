import { PAGINATION } from "@/config/constants";
import { useEffect, useState } from "react";

interface UseEntityDebounceProps<T extends { search: string; page: number }> {
  params: T;
  setParams: (params: T) => void;
  debounceMS?: number;
}

export const useEntityDebounce = <T extends { search: string; page: number }>({
  params,
  setParams,
  debounceMS = 500,
}: UseEntityDebounceProps<T>) => {
  const [debouncedSearch, setDebouncedSearch] = useState(params.search);
  const [previousSearch, setPreviousSearch] = useState(params.search);

  if (params.search !== previousSearch) {
    setPreviousSearch(params.search);
    setDebouncedSearch(params.search);
  }

  useEffect(() => {
    if (debouncedSearch === "" && params.search !== "") {
      setParams({
        ...params,
        search: "",
        page: PAGINATION.DEFAULT_PAGE,
      });
      return;
    }

    const timer = setTimeout(() => {
      if (debouncedSearch !== params.search) {
        setParams({
          ...params,
          search: debouncedSearch,
          page: PAGINATION.DEFAULT_PAGE,
        });
      }
    }, debounceMS);

    return () => {
      clearTimeout(timer);
    };
  }, [debounceMS, debouncedSearch, params, setParams]);

  return {
    searchValue: debouncedSearch,
    onSearchChange: setDebouncedSearch,
  };
};
