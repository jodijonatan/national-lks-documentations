import HeaderBar from "./components/HeaderBar"
import NavigationBar from "./components/NavigationBar"

export default function App () {
  return (
    <div id="canvas">
      <div id="container">
        <HeaderBar />
        <NavigationBar />
      </div>
    </div>
  )
}