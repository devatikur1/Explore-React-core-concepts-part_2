import './App.css'
import Counter from './Counter'
import Friends from './Friends'
import Team from './Team'
import Users from './Users'

function App() {
  
  function HandleClick() {
    alert("Button Clicked")
  }

  const handleClick2 = () => {
    alert("Btn 2 clicked")
  }

  const addNum = (num = 2) => {
      console.log(num + 3);
  }

  return (
    <>
      <h3>React Core Concepts Part 2</h3>

      <Friends></Friends>

      <Users></Users>
      
      <Team></Team>


      <Counter></Counter>


      {/* normal funtion */}
      <button className='ml-10' onClick={HandleClick}>Click Me</button>
      {/* arrow funtion */}
      <button className='ml-10' onClick={handleClick2}>Click 2</button>
      {/* anonymous funtion */}
      <button className='ml-10' onClick={() => {alert("3rd Cliked")}}>3rd</button>
      {/* vejaila */}
      <button className='ml-10' onClick={() => {addNum(num)}}>Vajila</button>
    </>
  )
}

export default App