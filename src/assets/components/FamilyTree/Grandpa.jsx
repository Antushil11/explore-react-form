import React from 'react';
import Dad from './Dad';
import Uncle from './Uncle';
import Aunti from './Aunti';

const Grandpa = ({asset}) => {
    return (
        <div>
            <h2>Grandpa</h2>
            <section className='flex'>
                <Dad asset={asset}></Dad>
                <Uncle></Uncle>
                <Aunti asset={asset}></Aunti>
            </section>
        </div>
    );
};

export default Grandpa;