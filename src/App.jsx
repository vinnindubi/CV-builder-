import { useState } from 'react'
import GeneralInfo from'./components/GeneralInfo';
import Education from './components/Education';
import PracticalExperience from './components/PracticalExperience';
import './App.css'
function App(){
  return(
    <>
    <main>
      <h1>CV builder</h1>
      <GeneralInfo/>
      <PracticalExperience/>
      <Education/>
    </main>
    </>
  )
}
export default App;