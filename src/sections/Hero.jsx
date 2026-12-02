import Photo from '../components/Photo'
import Button from '../components/Button'
import Sketch from '../components/Sketch'
export default function Hero() {
  return (<section id="home" className="hero">
    <div className="hero-frame"><Photo name="hero-image" alt="A welcoming space for mental wellness and support" className="hero-img" loading="eager" /><div className="hero-shade" />
      <div className="hero-copy">
        <Sketch kind="wave" className="hero-line" />
        <p className="label">A space to feel understood</p>
        <h1>Best Psychologist in Jaipur for Emotional Well-being</h1>
        <p>Your emotions deserve to be heard, understood, and supported. At Manovichar, find compassionate counselling and guidance for a healthier, more balanced life.</p>
        <div className="row"><Button>Book a Counselling Session</Button><Button href="#about" variant="ghost">Explore Our Services</Button></div>
      </div></div></section>)
}
