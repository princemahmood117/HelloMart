import Image from 'next/image';
import React from 'react';

const Footer = () => {
    return (
        <div className='flex items-center justify-center'>
            <p className='text-center'>&copy; {new Date().getFullYear()} All rights reserved by Export Trade Shop</p>
            <Image src="/removedBg.png" alt="logo" width={30} height={30} />

        </div>
    );
};

export default Footer;