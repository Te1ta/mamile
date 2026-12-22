'use client'
import PolicyLinks from './PolicyLinks'
import {useEffect,useState} from 'react'
import {AudioLines,ArrowUpRight,ArrowRight,Play,Signal,Wifi,BatteryFull,ChevronLeft,Ellipsis,Sparkles,SquareCheckBig,Pause,Square,Search,Plus,ChevronDown} from 'lucide-react'

import Image from 'next/image'
import logo from '../mamile_logo.png'
import messages from './messages.json'

const languages=[
 ['en','🇬🇧','English'],['ru','🇷🇺','Русский'],['kk','🇰🇿','Қазақша'],
 ['uz','🇺🇿','O‘zbekcha'],['ar','🇸🇦','العربية'],['ky','🇰🇬','Кыргызча'],
 ['zh-CN','🇨🇳','简体中文']
]

function Header({lang,change}){
 const t=messages[lang]
 const [,flag,name]=languages.find(([code])=>code===lang)
 return <header>
   <Logo/>
   <nav><a href="#home">{t.overview}</a><a href="#demo">{t.how}</a><a href="#faq">{t.faq}</a></nav>
   <div className="tools">
     <div className="locale">
       <span aria-hidden="true">{flag}</span><strong>{name}</strong><ChevronDown size={15}/>
       <select aria-label={t.language} value={lang} onChange={e=>{
         const code=e.target.value
         change(code)
         try {localStorage.setItem('mamile-lang',code)} catch {}
       }}>
         {languages.map(([code,icon,label])=><option key={code} value={code} lang={code}>{icon} {label}</option>)}
       </select>
     </div>
     <a className="cta" href={process.env.NEXT_PUBLIC_APP_URL||'#demo'}>{process.env.NEXT_PUBLIC_APP_URL?t.install:t.tryDemo}<ArrowUpRight/></a>
   </div>
 </header>
}
function Logo(){return <a className="logo" href="#home"><Image src={logo} alt="MAMILE" sizes="64px"/></a>}
function Wave(){
 return <div className="wave">{Array.from({length: 10}, (_, group) =>
   <span key={group} style={{animationDelay: -group*.37+'s'}}>
     {Array.from({length: group===9 ? 3 : 6}, (_, offset) => {
       const i=group*6+offset
       const height=Math.round(5+66*Math.pow(Math.sin(i*.18),2)*(.3+.7*Math.abs(Math.cos(i*12.3))))
       return <i key={i} style={{height,animationDelay:-i*.13+'s'}}/>
     })}
   </span>
 )}</div>
}
function Transcript({t}){return t.lines.map(([name,line])=><div className="line" key={name}><b>{name[0]}</b><div><strong>{name}</strong>{line}</div></div>)}
function Phone({t}){return <div className="stage" aria-hidden="true">
 <div className="phone">
 <div className="status">9:41<span/><Signal/><Wifi/><BatteryFull/></div>
 <div className="row"><ChevronLeft/>{t.meeting}<Ellipsis/></div>
 <h3>{t.sync}</h3><small><em/> {t.recording} · 12:48</small>
 <Wave/><div className="tabs">{t.transcript}<span>{t.notes}</span></div>
 <Transcript t={t}/>
 <div className="controls"><Pause fill="currentColor"/><Square fill="white"/></div>
 </div>
 <div className="float summary"><strong><Sparkles fill="currentColor"/>{t.summary}</strong>{t.recap}</div>
 <div className="float task"><strong><SquareCheckBig/>{t.action}</strong>{t.update}<div><b>{t.lines[1][0][0]}</b> {t.lines[1][0]} · {t.tomorrow}</div></div>
 </div>}
function Demo({t}){
 const {steps}=t
 const [step,set]=useState(0)
 const [done,check]=useState({})
 return <section id="demo">
 <div><label>{t.demo}</label><h2>{t.follow}</h2>
 <div className="buttons">{steps.map(([name],i)=><button key={name} aria-pressed={step===i} onClick={()=>set(i)}>{name}</button>)}</div>
 <h3>{steps[step][1]}</h3><p>{steps[step][2]}</p></div>
 <article><div className="row"><AudioLines/>{t.sync}<small>{t.sample}</small></div>
 <div className="sample" key={step} aria-live="polite">{[
 <div key="call"><Wave/><Transcript t={t}/></div>,
 <div key="notes"><Sparkles/><h3>{t.decision}</h3>{t.result}<h3>{t.next}</h3>{t.plan}</div>,
 <div key="task"><h3>{t.tasks}</h3>{[t.update,t.send].map((s,i)=><label key={s}><input type="checkbox" checked={!!done[i]} onChange={e=>check({...done,[i]:e.target.checked})}/><span>{s}</span><small>{t.lines[i+1][0]}</small></label>)}</div>,
 <div key="search"><Search/><h3>{t.why}</h3>{t.reason}</div>
 ][step]}</div>
 <button className="cta" onClick={()=>set((step+1)%4)}>{t.buttons[step]}<ArrowRight/></button></article>
 </section>
}
export default function Home(){
 const [lang,change]=useState('en')
 const t=messages[lang]
 useEffect(()=>{
   try {
     const saved=localStorage.getItem('mamile-lang')
     if(languages.some(([code])=>code===saved)) change(saved)
   } catch {}
 },[])
 useEffect(()=>{
   document.documentElement.lang=lang
   document.documentElement.dir=lang==='ar'?'rtl':'ltr'
   document.title='MAMILE — '+t.badge
   document.querySelector('meta[name="description"]')?.setAttribute('content',t.description)
 },[lang,t])
 useEffect(()=>{
   const hero=document.querySelector('.hero')
   const parallax=matchMedia('(min-width: 801px) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
   let frame=0
   function update(){
     frame=0
     hero.style.setProperty('--scroll', Math.min(scrollY,1000)+'px')
   }
   function move(){
     if (!frame) frame=requestAnimationFrame(update)
   }
   function stop(){
     removeEventListener('scroll',move)
     cancelAnimationFrame(frame)
     frame=0
   }
   function sync(){
     stop()
     if(parallax.matches){
       update()
       addEventListener('scroll',move,{passive:true})
     } else hero.style.removeProperty('--scroll')
   }
   sync()
   parallax.addEventListener('change',sync)
   const observer=new IntersectionObserver(entries=>{
     for(const entry of entries){
       if(entry.target.tagName==='SECTION'){
         if(entry.isIntersecting){
           entry.target.classList.add('visible')
           observer.unobserve(entry.target)
         }
       } else entry.target.classList.toggle('paused',!entry.isIntersecting)
     }
   })
   document.querySelectorAll('section,.stage,article').forEach(el=>observer.observe(el))
   return ()=>{
     stop()
     parallax.removeEventListener('change',sync)
     observer.disconnect()
   }
 },[])
 return <main id="home"><div className="hero">
 <Header lang={lang} change={change}/>
 <svg className="ribbon" viewBox="0 0 1440 500" preserveAspectRatio="none" aria-hidden="true">{Array.from({length:48},(_,i)=><path key={i} d={`M-10 ${330+i*3} C300 ${100+i*6} 470 ${650-i*4} 800 ${260+i*3} S1190 ${400-i*8} 1460 ${90+i*4}`}/>)}</svg>
 <div className="intro"><div className="copy">
 <h1>{t.headline}<br/><i>{t.accent}</i></h1>
 <p>{t.description}</p>
 <div className="actions"><a className="cta" href="#demo"><Play size={16} fill="currentColor"/>{t.watch}</a><a href="#faq">{t.learn} <ChevronDown size={17}/></a></div>
 </div><Phone t={t}/></div></div>
 <Demo t={t}/>
 <section id="faq"><h2>{t.questions}</h2><div>{t.faqs.map(([q,a],i)=><details key={i}><summary>{q}<Plus/></summary><p>{a}</p></details>)}</div></section>
 <footer><Logo/><PolicyLinks/><a href="#home">{t.top} ↑</a></footer></main>
}
