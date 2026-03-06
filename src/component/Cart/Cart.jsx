import React from 'react';

const Cart = ({ card, handleCart }) => {
    const { id, title, currentBidPrice, timeLeft, image, bidsCount } = card;
    return (
        <div className='flex border-b-2 border-slate-200 p-2 gap-2'>
            <div className='w-20 h-16 overflow-hidden rounded-sm'><img className='rounded-md w-full h-full object-cover' src={image} alt="" /></div>
            <div className='w-full flex justify-between '>
                <div className=''>
                    <h1>{title}</h1>
                    <div className='flex gap-8'>
                        <p className='text-start'>${bidsCount}</p>
                        <p>bids: {bidsCount}</p>
                    </div>
                </div>
                <button onClick={() => handleCart(id)} className='cursor-pointer btn'>x</button>
            </div>
        </div>
    );
};

export default Cart;