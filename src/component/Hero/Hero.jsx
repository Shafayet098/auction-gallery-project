import React from 'react';

const Hero = () => {
    return (
        <div
            className="hero flex flex-col items-start min-h-screen"
            style={{
                backgroundImage:
                    "url(https://i.ibb.co.com/1YgHZvXH/Banner-min.jpg)",
            }}
        >
            <div className="hero-overlay"></div>
            <div className="hero-content my-auto ml-20 text-neutral-content ">
                <div className="max-w-lg">
                    <h1 className="mb-5 text-5xl font-bold">Bid on Unique Items from Around the World</h1>
                    <p className="mb-5">
                        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                        quasi. In deleniti eaque aut repudiandae et a id nisi.
                    </p>
                    <button className="btn rounded-2xl">Explore Auctions</button>
                </div>
            </div>
        </div>
    );
};

export default Hero;