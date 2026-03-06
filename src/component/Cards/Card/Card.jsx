import React, { useState } from 'react';
import { MdFavoriteBorder } from 'react-icons/md';

const Card = ({card,handleBidButton}) => {
    const [liked, setLiked] = useState(false);
    const {title, timeLeft,image,bidsCount}=card;
    const handleFavorite=(item)=>{
        setLiked(!liked)
        handleBidButton(item);
        // console.log(item)
    }
    return (
        <tr>
            <td>
                <div className="flex items-center gap-3">
                    <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                            <img
                                src={image}
                                alt="Avatar Tailwind CSS Component" />
                        </div>
                    </div>
                    <div>
                        <div className="font-semibold">{title}</div>
                    </div>
                </div>
            </td>
            <td className='pl-8 font-semibold'>
                ${bidsCount}
            </td>
            <td>{timeLeft}</td>
            <td>
                <button disabled={liked}  
                    onClick={()=>handleFavorite(card)}
                    className={`text-3xl  transition-colors duration-300 ${!liked ?"cursor-pointer": "text-red-500 cursor-not-allowed"}`}
                >
                   <MdFavoriteBorder></MdFavoriteBorder>
                </button>
            </td>
        </tr>
    );
};

export default Card;