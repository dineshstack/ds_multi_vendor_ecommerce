'use client'

import Banner from '@/components/e-commerce/Banner.jsx';
import Navbar from '@/components/e-commerce/Navbar.jsx';
import Footer from '@/components/e-commerce/Footer.jsx';

export default function PublicLayout({ children }) {

    return (
        <>
            <Banner />
            <Navbar />
            {children}
            <Footer />
        </>
    );
}
