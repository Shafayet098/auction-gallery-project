import React, { useEffect, useState } from 'react';
import Card from './Card/Card';

const Cards = ({handleBidButton}) => {
    const [cards, setCards] = useState([]);
    useEffect(() => {
        fetch('data.json')
            .then(res => res.json())
            .then(data => setCards(data))
    }, [])

    return (
        <div>
            <table className="table">
                <thead>
                    <tr>
                        <th>Items</th>
                        <th>Current Bid</th>
                        <th>Time Left</th>
                        <th>Bid Now</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        cards.map(card => <Card card={card}
                            key={card.id}
                            handleBidButton={handleBidButton}></Card>)
                    }
                </tbody>

            </table>

        </div>
    );
};

export default Cards;