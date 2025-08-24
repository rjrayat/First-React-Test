import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Todo from './condition-rendering'
import Actor from './actor'
import Singer from './singer'

function App() {
  const [count, setCount] = useState(0)
  const actor =["Freya", "Sadie","Emma","Evie"]
  const singers = [
    {name:'Habib', age: 30},
    {name:'Minar', age: 32},
    {name:'Balam', age: 29},
    {name:'Hridoy', age: 35},
  ]
  return (
    <>
    <div className='rayat'>

        {singers.map(singer => <Singer singer={singer}></Singer> )}
        <Actor name="Rayat"></Actor>
        {
          actor.map(actor => <Actor name={actor}></Actor>)
        }
        {/* <h1> My First Project </h1>
        <Rayat> </Rayat>
        <Property></Property>
        <Device name="Mobile" price="1700"></Device>
        <Device ></Device> */}
        {/* <Todo task = "Rendering Done" isDone={true}></Todo>
        <Todo task = "Rendering Not Done yet" isDone={false}></Todo>
        <Todo task = "Rendering is Done" isDone={true}></Todo> */}

        
      </div>
    </>
  )
}

function Rayat(){
  const age = 25
  const year = 25
  const data = {name: 'Rayat', Pro : 'Web Development'}
  return (
    <h3>I am {data.name}, my position is {data.Pro}, {age * year}</h3>
  )
}


function Property () {
  const css = {
    color: "tomato",
    fontSize:"16px"
  }
  return (
    <div>
      <h5 style={css}>Css Checking</h5>
    </div>
  )
}
const {name, price} = {name: "Mobile", price:"1800"}
const Device = ({name ="Not available", price=0}) => {
  console.log(name, price)
  return (
    <p>This is the device of : {name} and Price is : {price} </p>
  )
}
export default App
