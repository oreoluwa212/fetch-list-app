import { useState, useCallback } from 'react';

export const usePagination = (data, itemsPerPage = 6) => {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(data.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = data.slice(startIndex, startIndex + itemsPerPage);

    const goToPage = useCallback((page) => {
        setCurrentPage(Math.max(1, Math.min(page, totalPages)));
    }, [totalPages]);

    const resetPagination = useCallback(() => {
        setCurrentPage(1);
    }, []);

    return {
        currentPage,
        totalPages,
        paginatedData,
        goToPage,
        resetPagination,
        hasNextPage: currentPage < totalPages,
        hasPrevPage: currentPage > 1
    };
};