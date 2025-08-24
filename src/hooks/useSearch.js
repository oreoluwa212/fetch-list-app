import { useState, useMemo } from 'react';

export const useSearch = (data, searchFields = ['name', 'email', 'company.name']) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('name');
    const [sortOrder, setSortOrder] = useState('asc');

    const filteredAndSortedData = useMemo(() => {
        let filtered = data;

        // Apply search filter
        if (searchTerm) {
            filtered = data.filter(item =>
                searchFields.some(field => {
                    const value = field.split('.').reduce((obj, key) => obj?.[key], item);
                    return value?.toString().toLowerCase().includes(searchTerm.toLowerCase());
                })
            );
        }

        // Apply sorting
        filtered.sort((a, b) => {
            const aValue = sortBy.split('.').reduce((obj, key) => obj?.[key], a)?.toString().toLowerCase();
            const bValue = sortBy.split('.').reduce((obj, key) => obj?.[key], b)?.toString().toLowerCase();

            if (sortOrder === 'asc') {
                return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
            } else {
                return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
            }
        });

        return filtered;
    }, [data, searchTerm, sortBy, sortOrder, searchFields]);

    return {
        searchTerm,
        setSearchTerm,
        sortBy,
        setSortBy,
        sortOrder,
        setSortOrder,
        filteredData: filteredAndSortedData
    };
};