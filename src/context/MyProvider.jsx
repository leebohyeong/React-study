import React, {Children, useState} from 'react'
import { MyContext } from './MyContext'

export const MyProvider = ({children}) => {

    const [value, setValue] = useState('Hello Context!');

  return (
    <div>
        <MyContext.Provider value={{value, setValue}}>
            {children}
        </MyContext.Provider>
    </div>
  )
}