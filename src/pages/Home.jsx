import Film from '../components/Film.jsx'
import Products from '../components/Products.jsx'
import Route from '../components/Route.jsx'
import About from '../components/About.jsx'
import Contact from '../components/Contact.jsx'

export default function Home({ onOpen, onJump }) {
  return (
    <main id="main">
      <Film onOpen={onOpen} onJump={onJump} />
      <Products onOpen={onOpen} />
      <Route onOpen={onOpen} onJump={onJump} />
      <About />
      <Contact />
    </main>
  )
}
