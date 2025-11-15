import React , {createContext} from 'react'

let Products = createContext()

const ContextFile = ({children}) => {
  return (
    <Products.Provider value={'jemnei hok outpote show koraboi '}>{children}</Products.Provider>
  )
}

export {Products}
export default ContextFile