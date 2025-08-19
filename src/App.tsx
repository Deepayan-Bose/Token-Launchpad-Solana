import Navbar from './components/Navbar'
import Footer from './components/Footer'
import TokenLauncher from './components/TokenLauncher'

const App = () => {
  return (
    
      <div className='flex min-h-screen flex-col justify-between bg-background text-foreground '>
        <Navbar />
        {/* <TokenLauncher /> */}
        <Footer />
      </div>
   
  )
}

export default App