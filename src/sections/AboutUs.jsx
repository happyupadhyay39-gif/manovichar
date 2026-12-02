import Photo from '../components/Photo'
import Reveal from '../components/Reveal'
import Sketch from '../components/Sketch'
const P = [['GUIDANCE','Helping you understand your emotions, thoughts and experiences with professional support.','#17345F','#FFFFFF'],['COMPASSION','Creating a safe, judgment-free space where you feel comfortable expressing yourself.','#F4C542','#17345F'],['ALIGNMENT','Helping you reconnect with yourself, build emotional resilience and find balance in life.','#D7E8F7','#17345F']]
export default function AboutUs() {
  return (<section id="about" className="about wrap">
    <div className="about-photo"><Photo name="about-image" alt="A quiet counselling room with soft daylight" /></div>
    <div className="about-text">
      <Sketch kind="circle" color="#F4C542" className="about-sketch" />
      <Reveal><p className="label">About Manovichar</p><h2>Every Emotion Matters. Let’s Understand Your Feelings and Find a Way Forward Together.</h2></Reveal>
      <Reveal delay={150}>
        <p>At Manovichar, we feel that your emotions need to be listened to rather than judged. As a place where you can find compassion in mental health care, we guide you through difficult emotions and help you become a more balanced person.</p>
        <p>Whether you are looking for a female psychologist in Jaipur, a trusted mental health counsellor in Jaipur, or professional support through depression counselling in Jaipur, Manovichar offers a welcoming and confidential environment where your mental well-being comes first.</p>
        <p>Every journey is different. We listen with empathy, understand your concerns and guide you towards meaningful emotional growth at your own pace.</p>
      </Reveal>
      <div className="circles">{P.map(([t, d, bg, fg], i) => <Reveal key={t} delay={i * 180} className="circ"><div className="disc" style={{ background: bg, color: fg }}>{t}</div><p>{d}</p></Reveal>)}</div>
    </div></section>)
}
