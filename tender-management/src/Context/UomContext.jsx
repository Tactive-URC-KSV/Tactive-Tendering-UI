import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import axios from 'axios';

const UomContext = createContext([]);

export const useUom = () => useContext(UomContext);

export const UomProvider = ({ children }) => {
    const [Uom, setUom] = useState([]);

    const fetchUoms = useCallback(() => {
        const token = sessionStorage.getItem("token");
        if (!token) return;
        axios.get(`${import.meta.env.VITE_API_BASE_URL}/uoms`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then(response => {
                setUom(Array.isArray(response.data) ? response.data : []);
            })
            .catch(error => {
                console.error('Error fetching Uom:', error);
            });
    }, []);

    useEffect(() => {
        fetchUoms();
        const handleUomsUpdated = () => fetchUoms();
        window.addEventListener('uoms-updated', handleUomsUpdated);
        return () => window.removeEventListener('uoms-updated', handleUomsUpdated);
    }, [fetchUoms]);

    return (
        <UomContext.Provider value={Uom}>
            {children}
        </UomContext.Provider>
    );
};
