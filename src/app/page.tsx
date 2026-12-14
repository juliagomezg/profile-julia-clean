import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Disciplines from '@/components/Disciplines'
import Projects from '@/components/Projects'
import Book from '@/components/Book'
import Media from '@/components/Media'
import About from '@/components/About'
import Newsletter from '@/components/Newsletter'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="dot-grid min-h-screen">
      <Header />
      <main>
        <Hero />
        <Disciplines />
        <Projects />
        <Book />
        <Media />
        <About />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
