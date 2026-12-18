import Stage from '../components/Stage.jsx'
import { Zoom, Horae, Alfred, JobCheck, More } from '../components/Showcase.jsx'
import Timeline from '../components/Timeline.jsx'
import About from '../components/About.jsx'
import Contact from '../components/Contact.jsx'

export default function Home({ onOpen, onJump }) {
  return (
    <main id="main">
      <Stage onJump={onJump} />
      <Zoom onJump={onJump} />
      <Horae onOpen={onOpen} />
      <Alfred onOpen={onOpen} />
      <JobCheck onOpen={onOpen} />
      <More onOpen={onOpen} />
      <Timeline onOpen={onOpen} />
      <About />
      <Contact />
    </main>
  )
}
