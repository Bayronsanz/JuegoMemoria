import { View, Text } from 'react-native'
import React, { ReactNode, useContext, useState } from 'react'
import { juegoContext } from '../Context/juegoContext'


interface plantilla {
  children: ReactNode
}

export default function cartaProvider(props: plantilla) {

  const [resultado, setResultado] = useState<string>('gano')

  const [carta, setCarta]= useState<any>()

    return (
      <View>
        <juegoContext.Provider value={{resultado}}>
          {props.children}
        </juegoContext.Provider>
      </View>
    )
  }
  
  export function useContextCarta() {
    return useContext(juegoContext)
  }