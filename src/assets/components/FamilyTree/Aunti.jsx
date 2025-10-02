import React, { use } from 'react';
import Cousin from './Cousin';
import { MoneyContext } from './FamilyTree';

const Aunti = ({asset}) => {
    const[money,setMoney] = use(MoneyContext)
    return (
        <div>
            <h2>Aunti</h2>
            <section className='flex'>
                <Cousin asset={asset} name="tom tom"></Cousin>
                <Cousin name="jojo top"></Cousin>
                <button onClick={() => setMoney(money+5000)}>Add 5000 tk</button>
            </section>
            
        </div>
    );
};

export default Aunti;