import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ReactGA from 'react-ga4';

const usePageTracking = () => {
    const location = useLocation();
    
    useEffect(() => {
        const currentPath = location.pathname;
        const isAdminPage = currentPath.startsWith('/admin');

        // Kita hanya kirim data jika BUKAN halaman admin
        if (!isAdminPage) {
            // Mengirim data pageview ke Google Analytics
            ReactGA.send({ 
                hitType: "pageview", 
                page: currentPath + location.search 
            });
            
            console.log(`✅ GA Pageview Sent: ${currentPath}`);
        } else {
            // Log ini hanya untuk memastikan filter admin bekerja (bisa dihapus nanti)
            console.log(`🚫 GA Tracking Skipped (Admin Area): ${currentPath}`);
        }

    }, [location]);
}

export default usePageTracking