import React, { useState } from 'react'
import aboutMeImg from 'src/images/development-about.jpg'
import { useIsMobile } from 'src/utils/index'

export default function AboutMe({lang}) {
    const screenFalg = useIsMobile(768)
    const downloadCV = () => {
        const link = document.createElement('a');
        link.href = `${process.env.PUBLIC_URL}/files/Mahmoud-CV.pdf`;
        link.download = 'Mahmoud-Alahmad-CV';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
    return (
        <div className='about-bg-img' id="/about">
            <div className='container w-100 d-flex flex-column align-items-center py-2'>
                <div className={(screenFalg ? 'flex-column' : 'flex-row') + ' d-flex my-1 cards-container'}>
                    <img src={aboutMeImg} className={screenFalg ? 'about-me-img-mobile' : 'about-me-img-pc'} alt='about image'/>
                    <div className='p-3'>
                        <div className='about-title fs-3'>{lang.about_1}</div>
                        <div className='blue-title fs-5 mt-3'>{lang.about_2}</div>
                        <p className='p-about-card mt-3'>
                            {lang.about_3}
                        </p>
                        <div className='blue-title fs-5 mt-3'>{lang.about_4}</div>
                        <ul className='education-list p-0'>
                            <li>
                                <div className='date'>{lang.about_5}</div>
                                <div className='title'>{lang.about_6}</div>
                                <div className='desc'>{lang.about_7}</div>
                            </li>
                            <li>
                                <div className='date'>{lang.about_8}</div>
                                <div className='title'>{lang.about_9}</div>
                                <div className='desc'>{lang.about_10}</div>
                            </li>
                            <li>
                                <div className='date'>{lang.about_11}</div>
                                <div className='title'>{lang.about_12}</div>
                                <div className='desc'>{lang.about_13}</div>
                            </li>
                        </ul>
                        <button onClick={() => downloadCV()} className='mt-2 download-cv-btn'>{lang.about_14}</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
