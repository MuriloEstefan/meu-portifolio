import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import Header from './components/Header'
import MainContainer from './components/MainContainer'
import Footer from './components/Footer'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <Header></Header>
            <MainContainer />
            <Footer/>
        </BrowserRouter>
    </StrictMode>
)