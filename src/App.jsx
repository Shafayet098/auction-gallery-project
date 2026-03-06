import './App.css'
import Hero from './component/Hero/Hero'
import NavBar from './component/NavBar/NavBar'
import Footer from './component/Footer/Footer'
import Main from './component/Main/Main'
import { ToastContainer } from 'react-toastify'

function App() {

  return (
    <>
      <NavBar></NavBar>
      <Hero></Hero>
      <Main></Main>
      <ToastContainer />
      <Footer></Footer>
    </>
  )
}

export default App
