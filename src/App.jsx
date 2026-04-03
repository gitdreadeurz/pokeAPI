import { useState } from 'react'
import './App.css'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import HomePage from "./pages/HomePage"
import PokePage from './pages/PokePage'
import SearchResultPage from './pages/SearchResultPage'
import NavBar from './components/NavBar'
import { ChakraProvider } from '@chakra-ui/react'

function App() {

  return (
    <ChakraProvider>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/home" element={<HomePage />} />
          <Route path='/pokemon/:id' element={<PokePage />} />
          <Route path='/search/' element={<SearchResultPage />} />
        </Routes>
      </BrowserRouter>
    </ChakraProvider>
  )
}

export default App
