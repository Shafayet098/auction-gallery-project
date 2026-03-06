import React, { useState } from 'react';
import { MdFavoriteBorder } from 'react-icons/md';
import Cards from '../Cards/Cards';
import Card from '../Cards/Card/Card';
import Cart from '../Cart/Cart';
import { toast } from 'react-toastify';

const Main = () => {
    const [items, setItems] = useState([]);
    const [show, setShow] = useState(true);
    const [price, setPrice] = useState(0);

    const addNotify = () => toast("Card is added!");
    const removeNotify = () => toast("Card is removed!");

    const handleBidButton = (item) => {
        setShow(false);
        setItems([...items, item])
        addItemsPrice(item)
        addNotify()
    }
    const addItemsPrice=(item)=>{
        setPrice(price+item.currentBidPrice)
    }
    const removeItemsPrice=(id)=>{
        const obj = items.find(item=>item.id === id)
        setPrice(price-obj.currentBidPrice);
    }

    const handleCart = (id) => {
        const newItems = items.filter(item => item.id !== id)
        setItems(newItems);
        removeItemsPrice(id);
        removeNotify();
    }

    // console.log(items)
    return (
        <main className='bg-[#EBF0F5] p-20'>
            <div className='container mx-auto'>
                <div className='mb-4'>
                    <h1 className='text-2xl'>Active Auctions</h1>
                    <p>Discover and bid on extraordinary items</p>
                </div>
                <div className='flex gap-8'>

                    <div className='w-[70%] bg-white rounded-2xl p-4'>
                        <Cards handleBidButton={handleBidButton}></Cards>
                    </div>


                    <div className='w-[30%] '>
                        <div className='text-center rounded-2xl bg-white'>
                            <div className='flex items-center justify-center p-3 gap-2 border-b-1 border-slate-300'>
                                <button className="">
                                    <MdFavoriteBorder></MdFavoriteBorder>
                                </button>
                                <h1> Favorite Items</h1>
                            </div>
                            <div>
                                {
                                    items.map(card => <Cart
                                        card={card}
                                        handleCart={handleCart}></Cart>)
                                }
                            </div>
                            {show && (<div>
                                <h1>No Favorites Yet</h1>
                                <p>Click the heart icon on any item to add to your favorites</p>
                            </div>)}

                            <div className=' border-t-1 border-slate-300 flex justify-between p-3'>
                                <h1>Total bids Amount : {price}</h1>

                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </main>
    );
};

export default Main;