import React from 'react';

const Footer = () => {
    return (
        <footer className="footer footer-horizontal gap-4 footer-center bg-white text-black rounded p-10">
            <div className=''>
                <a className="text-xl text-black font-bold">Auction<span className='text-orange-400'>Gallery</span></a>
            </div>
            <nav className="grid grid-flow-col gap-4 ">
                <a className="link link-hover">Bid.</a>
                <a className="link link-hover">Win. </a>
                <a className="link link-hover">Own.</a>
            </nav>
            <nav className="grid grid-flow-col gap-4">
                <a className="link link-hover">Home</a>
                <a className="link link-hover">Auctions</a>
                <a className="link link-hover">Categories</a>
                <a className="link link-hover">How to works</a>
            </nav>
            <aside>
                <p>Copyright © {new Date().getFullYear()} - All right reserved by ACME Industries Ltd</p>
            </aside>
        </footer>
    );
};

export default Footer;