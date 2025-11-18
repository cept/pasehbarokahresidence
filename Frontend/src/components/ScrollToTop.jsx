import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const ScrollToTop = () => {

    const { pathname } = useLocation();

    useEffect(() => {
        // Setiap kali 'pathname' berubah, scroll window ke paling atas (0, 0)
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;

}

export default ScrollToTop