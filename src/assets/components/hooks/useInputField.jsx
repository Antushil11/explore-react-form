import { useState } from "react"

const useInputField = (dafaultValue) =>{
    const [fieldValue, setFieldValue] = useState(dafaultValue);

    const handleFieldOnChange = e =>{
         setFieldValue(e.target.value)
    }

    return[fieldValue, handleFieldOnChange];
}


export default useInputField;