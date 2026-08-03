import './App.css'
import Block from './components/Block.jsx'

function App() {
  const blockList = [
    {id: 1, name: "Acacia Fence", img: "/src/assets/Acacia_fence.png"},
    {id: 2, name: "Dark Oak Door", img: "/src/assets/Dark_oak_door.png"},
    {id: 3, name: "Oak Sapling", img: "/src/assets/Oak_sapling.png"},
  ]

  return (
    <>
    {
      blockList.map((item) => (
        <Block name={item.name} imgUrl={item.img}/>
      ))
    }
     {/* <Mob name="React" imgUlr={reactLogo}/> */}
    </>
  )
}

export default App
