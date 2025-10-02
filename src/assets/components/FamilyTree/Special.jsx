import React, { useContext } from 'react';
import { AssestContext } from './FamilyTree';

const Special = ({name,asset}) => {
    const newAsset = useContext(AssestContext);

    console.log(newAsset)
    return (
        <div>
            <h2>Special:{name}</h2>
            <p>Assest:{asset}</p>
            <p>New Asset:{newAsset}</p>

            
        </div>
    );
};

export default Special;