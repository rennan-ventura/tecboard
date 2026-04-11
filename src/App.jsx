import { Children, useState } from 'react'
import './App.css'
import {FormularioDeEvento} from './components/FormularioDeEvento'


function App() {
  const [count, setCount] = useState(0)

  return (
    <main>
      <header>
        <img src="/Logo.png" alt="" />
      </header>
      <section>
        <img src="/Banner.png" alt="" />
      </section>
      <FormularioDeEvento />
    </main>
  )
}

export default App
