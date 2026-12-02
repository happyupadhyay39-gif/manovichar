import { useState } from 'react'
import faqImage from '../assets/images/faq-image.png'
import Reveal from '../components/Reveal'
const Q = [
["How can I choose the right psychologist for my needs?","Selecting a psychologist is based on what issues you have, your comfort level and need for counseling. At Manovichar, the best psychologist in Jaipur can aid an individual to deal with their emotional issues and gain mental well-being."],
["Can I choose a female counsellor for personal concerns?","Certainly, having comfort during discussion on such matters is vital. The help of a female psychologist in Jaipur may assist some people to feel more comfortable discussing their issues and relational problems."],
["What kind of support is available for emotional and mental health concerns?","A mental health counsellor in Jaipur will be able to guide people on how to deal with emotional problems, stresses, anxiety, issues related to self-respect and many other individual issues."],
["How can counselling help someone experiencing persistent sadness?","Depression counselling in Jaipur provides you a secure platform where you can discuss your problems like persistent sadness, lack of interest, low motivation, and emotional fatigue."],
["Can counselling help couples resolve recurring relationship conflicts?","Certainly, marriage counselling in Jaipur will assist couples to enhance communication, identify the common causes of conflict, solve emotional issues, and adopt better coping skills in relationships."],
["How long does a counselling session usually last?","The length of time for each therapy session can differ based on personal issues, therapy methods, and session requirements. You can find out about possible schedules before booking an appointment."],
["Is counselling helpful for managing everyday stress and anxiety?","Counseling plays an important role in helping people realize stressors, understand emotions, and develop coping mechanisms for dealing with stressors in life."],
["Can children and teenagers benefit from counselling?","Yes, counseling could help kids and adolescents who have problems associated with academics, behavioral issues, emotions, confidence, and personal problems."],
["Are counselling sessions confidential?","Maintaining confidentiality is an essential element in professional counseling. The information shared by the clients is kept confidential with exceptions to the relevant laws and profession."],
["How can I book a counselling appointment at Manovichar?","You can contact Manovichar through the website's appointment enquiry option to learn about available counselling services, session timings and the booking process."]]
export default function FAQ() {
  const [o, setO] = useState(0)
  return (<section id="faq" className="faq wrap"><div>
    <Reveal><h2>Frequently Asked Questions About Counselling</h2><p>Need information about counseling, mental health assistance, or therapeutic sessions? Check out these frequently asked questions on counseling to learn more about the whole process.</p></Reveal>
    <ul>{Q.map(([q, a], i) => <li key={q} className={o === i ? 'on' : ''}><button aria-expanded={o === i} onClick={() => setO(o === i ? -1 : i)}><span>{q}</span><em>{o === i ? '–' : '+'}</em></button><div className="ans"><p>{a}</p></div></li>)}</ul></div>
    <Reveal className="faq-photo"><img className="photo" src={faqImage} alt="A peaceful counselling space" loading="lazy" /></Reveal></section>)
}
