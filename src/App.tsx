import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Experience } from "@/components/experience"
import { Services } from "@/components/services"
import { About } from "@/components/about"
import { Testimonials } from "@/components/testimonials"
import { Contact, Footer } from "@/components/contact"
import { ThemeProvider } from "@/components/theme-provider"

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <main className="min-h-screen bg-background text-foreground font-sans antialiased">
        <Navbar />
        <Hero />
        <Experience />
        <Services />
        <About />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </ThemeProvider>
  )
}

export default App
