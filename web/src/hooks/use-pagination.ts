'use client';

import { useState } from 'react';

export const usePagination = (initialPage = 0) => {
  const [page, setPage] = useState(initialPage);

  const handlePageChange = (newPage: number) => {
    setPage(Math.max(0, newPage));
  };

  return {
    page,
    handlePageChange,
  };
};
