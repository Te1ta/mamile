'use client'
import {useEffect,useState} from 'react'
import {AudioLines,ArrowUpRight,ArrowRight,Play,Signal,Wifi,BatteryFull,ChevronLeft,Ellipsis,Sparkles,SquareCheckBig,Pause,Square,Search,Plus,ChevronDown} from 'lucide-react'

const steps=[
 ['Record','Stay in the conversation','Invite teammates with a meeting code and start recording once everyone agrees. Follow the discussion without typing every word.'],
 ['Summarize','Review the minutes','MAMILE prepares a transcript and draft minutes after recording. Check the decisions, edit the wording and approve the record.'],
 ['Assign','Give every task an owner','Turn a decision into a task with a deadline. Track progress alongside the meeting where the team made the decision.'],
 ['Search','Find a past decision','Ask MAMILE AI a question about earlier meetings to pick up where your team left off.']
]
const lines=[['Lena','Let’s move the launch to Friday so we have time for final testing.'],['Alex','Sounds good. I’ll update the launch plan by tomorrow.'],['Maya','I’ll send the team a new calendar invite.']]
function Logo(){return <a className="logo" href="#home"><AudioLines strokeWidth={3}/>MAMILE</a>}
function Wave(){return <div className="wave">{Array.from({length:57},(_,i)=><i key={i} style={{height:Math.round(5+66*Math.pow(Math.sin(i*.18),2)*(.3+.7*Math.abs(Math.cos(i*12.3))))+'px',animationDelay:-i*.13+'s'}}/>)}</div>}
function Transcript(){return lines.map(([name,line])=><div className="line" key={name}><b>{name[0]}</b><div><strong>{name}</strong>{line}</div></div>)}
function Phone(){return <div className="stage" aria-hidden="true">
 <div className="phone">
 <div className="status">9:41<span/><Signal/><Wifi/><BatteryFull/></div>
 <div className="row"><ChevronLeft/>Meeting<Ellipsis/></div>
 <h3>Product sync</h3><small><em/> Recording · 12:48</small>
 <Wave/><div className="tabs">Transcript<span>Notes</span></div>
 <Transcript/>
 <div className="controls"><Pause fill="currentColor"/><Square fill="white"/></div>
 </div>
 <div className="float summary"><strong><Sparkles fill="currentColor"/>AI summary</strong>The team agreed to move the launch to Friday for final testing.</div>
 <div className="float task"><strong><SquareCheckBig/>Action item</strong>Update launch plan<div><b>A</b> Alex · Tomorrow</div></div>
 </div>}
function Demo(){
 const [step,set]=useState(0)
 const [done,check]=useState({})
 return <section id="demo">
 <div><label>Interactive demo</label><h2>From call to follow-up.</h2>
 <div className="buttons">{steps.map(([name],i)=><button key={name} aria-pressed={step===i} onClick={()=>set(i)}>{name}</button>)}</div>
 <h3>{steps[step][1]}</h3><p>{steps[step][2]}</p></div>
 <article><div className="row"><AudioLines/>Product sync<small>Sample meeting</small></div>
 <div className="sample" key={step} aria-live="polite">{[
 <div key="call"><Wave/><Transcript/></div>,
 <div key="notes"><Sparkles/><h3>Decision</h3>Launch on Friday to allow more time for testing.<h3>Next steps</h3>Alex will update the plan. Maya will send a new invite.</div>,
 <div key="task"><h3>Launch tasks</h3>{['Update launch plan','Send calendar invite'].map((s,i)=><label key={s}><input type="checkbox" checked={!!done[i]} onChange={e=>check({...done,[i]:e.target.checked})}/><span>{s}</span><small>{i?'Maya':'Alex'}</small></label>)}</div>,
 <div key="search"><Search/><h3>Why did we move the launch?</h3>In Product sync, Lena proposed moving the launch to Friday to leave time for final testing.</div>
 ][step]}</div>
 <button className="cta" onClick={()=>set((step+1)%4)}>{['Generate minutes','View tasks','Ask MAMILE AI','Replay demo'][step]}<ArrowRight/></button></article>
 </section>
}
export default function Home(){
 useEffect(()=>{
 const media=matchMedia('(prefers-reduced-motion: reduce)')
 const move=()=>document.documentElement.style.setProperty('--scroll',media.matches?'0px':Math.min(scrollY,1000)+'px')
 move()
 addEventListener('scroll',move,{passive:true})
 const ob=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}))
 document.querySelectorAll('section').forEach(el=>ob.observe(el))
 return ()=>{removeEventListener('scroll',move);ob.disconnect()}
 },[])
 return <main id="home"><div className="hero">
 <header><Logo/><nav><a href="#home">Overview</a><a href="#demo">How it works</a><a href="#faq">FAQ</a></nav><a className="cta" href={process.env.NEXT_PUBLIC_APP_URL||'#demo'}>{process.env.NEXT_PUBLIC_APP_URL?'Get the app':'Try demo'}<ArrowUpRight/></a></header>
 <svg className="ribbon" viewBox="0 0 1440 500" preserveAspectRatio="none" aria-hidden="true">{Array.from({length:48},(_,i)=><path key={i} d={`M-10 ${330+i*3} C300 ${100+i*6} 470 ${650-i*4} 800 ${260+i*3} S1190 ${400-i*8} 1460 ${90+i*4}`}/>)}</svg>
 <div className="intro"><div className="copy">
 <label><Sparkles size={16} fill="currentColor"/> AI meeting assistant</label>
 <h1>Focus on calls.<br/><i>AI takes notes.</i></h1>
 <p>MAMILE turns your team’s conversations into transcripts, meeting minutes and assigned tasks, all in one mobile app.</p>
 <div className="actions"><a className="cta" href="#demo"><Play size={16} fill="currentColor"/>See it in action</a><a href="#faq">Learn more <ChevronDown size={17}/></a></div>
 </div><Phone/></div></div>
 <Demo/>
 <section id="faq"><h2>Questions</h2><div>{[
 ['How do I join a meeting?','Enter the meeting code from your organizer in MAMILE to open the lobby and check in.'],
 ['Can I edit the AI notes?','Yes. Review the transcript, correct the draft minutes and approve them before your team acknowledges the record.'],
 ['What happens after a call?','MAMILE processes the recording into a transcript and minutes. You can revisit the meeting in your archive and follow up on assigned tasks.'],
 ['Is the demo a live recording?','The demo uses a scripted team meeting. It never accesses your microphone.']
 ].map(([q,a])=><details key={q}><summary>{q}<Plus/></summary><p>{a}</p></details>)}</div></section>
 <footer><Logo/><a href="#home">Back to top ↑</a></footer></main>
}
