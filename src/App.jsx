import { useState } from 'react'
import './App.css'
// import TestOne from './Components/Test/TestOne'
// import TestTwo from './Components/Test/TestTwo'
import Header from './Components/Header/Header'
import Banner from './Components/Banner/Banner'
import DisplayRow from './Components/DisplayRow/DisplayRow'
import Footer from './Components/Footer/Footer'
import { BrowserRouter } from 'react-router'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Header />
        <Banner />
        <DisplayRow />
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App
