import React from 'react'
import Header from 'src/components/Header'
import 'src/App.css';
import Landing from 'src/components/Landing';
import AboutMe from 'src/components/AboutMe';
import Skills from 'src/components/Skills'
import Projects from 'src/components/Projects';
import Contact from 'src/components/Contact';
import Footer from 'src/components/Footer';
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from 'react';
import translator from 'src/store/Translator';
function LandingPage() {
  const dispatch = useDispatch()
  const lang = useSelector(state => state.language)
  useEffect(() => {
    const isArabic = lang.language === 'ar';

    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.documentElement.lang = isArabic ? 'ar' : 'en';
}, [lang.language]);
  return (
    <main>
        <Header lang={lang}/>
        <Landing lang={lang}/>
        <AboutMe lang={lang}/>
        <Skills lang={lang}/>
        <Projects lang={lang}/>
        <Contact lang={lang}/>
        <Footer lang={lang}/>
        <button className='navbar-btn text-light position-fixed change-lang-btn' onClick={()=>dispatch(translator.translate(lang.language === 'ar' ? 'english' : 'arabic'))}>{lang.language === 'ar' ? 'EN' : 'AR'}</button>
    </main>
  )
}

export default LandingPage