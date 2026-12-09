import emailIcon from 'src/images/contact-email.png'
import callIcon from 'src/images/contact-telephone.png'
import locationIcon from 'src/images/contact-location.png'
import { useState } from 'react'
import {sendEmail} from 'src/utils/index.js'
import Loading from 'src/components/Loading'

export default function Contact({lang}) {
  const [object, setObject] = useState({
    name:'',
    email: '',
    subject: '',
    message: ''
  })

  const [error, setError] = useState({
    name:'contact_1',
    email: 'contact_2',
    subject: 'contact_3',
    message: 'contact_4',
  })

  const [showErrors,setShowErrors] = useState(false)
  const [showSuccess,setShowSuccess] = useState(0)
  const [loadingState,setLoadingState]  = useState(false)


    const validateInput = (event) => {
    const nameRegex = /^[A-Za-z\u0600-\u06FF]+(?: [A-Za-z\u0600-\u06FF]+)*$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const subjectRegex = /^[A-Za-z0-9\u0600-\u06FF\s.,!?'"()\-]{3,100}$/;
    const messageRegex = /^[\s\S]{10,1000}$/;

    let value = event.target.value.trim()
    let name = event.target.name
    switch (name) {
      case 'name': 
        if(!value.length) UpdateError(name,'contact_1')
        else if(!(value.length >= 3 && value.length <= 50 && nameRegex.test(value))) UpdateError(name,'contact_5')
        else UpdateError(name,'')
        break;
      case 'email':
        if(!value.length) UpdateError(name,'contact_2')
        else if(!emailRegex.test(value)) UpdateError(name,'contact_6')
        else UpdateError(name,'')
        break;
      case 'subject': 
        if(!value.length) UpdateError(name,'contact_3')
        else if(!(subjectRegex.test(value))) UpdateError(name,'contact_7')
        else UpdateError(name,'')
        break;
      case 'message': 
        if(!value.length) UpdateError(name,'contact_4')
        else if(!(messageRegex.test(value))) UpdateError(name,'contact_8')
        else UpdateError(name,'')
        break;
      default:
        break;
    }
  }

  const handleMessage = (event) => {
    setObject((prevMessage) => ({...prevMessage,[event.target.name]:event.target.value}))
    validateInput(event)
  }

  const UpdateError = (name,value) => {
    setError((prevError) => ({...prevError,[name]:value}))
  }

  const submitMessage = (event) => {
    event.preventDefault();
    setShowSuccess(0)
    if(error.name || error.email || error.subject || error.message) {
      setShowErrors(true)
      return
    }
    setShowErrors(false)
    setLoadingState(true)
    sendEmail(event.target)
    .then(() => {
      setShowSuccess(1)
      setObject((prevMessage) => ({...prevMessage,
        name:'',
        email: '',
        subject: '',
        message: ''}))

      setError((prevError) => ({...prevError,
        name:'contact_1',
        email: 'contact_2',
        subject: 'contact_3',
        message: 'contact_4',}))
    })
    .catch(error => {setShowSuccess(2)})
    .finally(() => {setLoadingState(false)})
  }
  let arr = [
    {
      icon: emailIcon,
      title: lang.contact_9,
      description:lang.contact_10,
      text: lang.contact_11
    },
    {
      icon: callIcon,
      title: lang.contact_12,
      description:lang.contact_13,
      text: lang.contact_14
    },
    {
      icon: locationIcon,
      title: lang.contact_15,
      description:lang.contact_16,
      text: lang.contact_17
    }
  ]
  return (
    <div className="bg-contact" id="/contact">
      <div className="bg-contact-grid">
      <div className="container w-100 d-flex flex-column align-items-center py-2">
        <div className="skills-title fs-3">{lang.contact_18}</div>
        <p className="skills-p my-3 text-center">{lang.contact_19}</p>
        <div className="d-flex mt-4 w-100 flex-wrap justify-content-center column-gap-4">
          <div className="contact-section1 contact-card">
            {
              arr.map((item,index) => (
                <div key={index} className='contact-item mb-3 p-3 d-flex flex-wrap gap-3 align-items-start rounded-4'>
                  <div className='contact-img rounded-2 p-2'>
                    <img src={item.icon} alt='icon'/>
                  </div>
                  <div>
                    <div className='title'>{ item.title }</div>
                    <p className={(lang.language === 'ar' ? 'text-end': 'text-start') + ' m-0 description'} dir='ltr'>{ item.description }</p>
                    <p className='m-0 text'>{ item.text }</p>
                  </div>
                </div>
              ))
            }
          </div>
          <form onSubmit={(e) => submitMessage(e)} className="contact-form mb-3 p-3 contact-card rounded-4">
            <div className='input-container d-flex flex-column'>
              <label className=''>{lang.contact_20}</label>
              <input placeholder={lang.contact_21} className='rounded-3 p-2' type='text' name='name' value={object.name} onChange={(e) => handleMessage(e)}/>
              {showErrors && error.name ? <p className='error-message'>{lang[error.name]}</p> : null}
            </div>

            <div className='input-container d-flex flex-column'>
              <label>{lang.contact_22}</label>
              <input placeholder={lang.contact_23} className='rounded-3 p-2' type='email' name='email' value={object.email} onChange={(e) => handleMessage(e)}/>
              {showErrors && error.email ? <p className='error-message'>{lang[error.email]}</p> : null}
            </div>

            <div className='input-container d-flex flex-column'>
              <label className=''>{lang.contact_24}</label>
              <input placeholder={lang.contact_25} className='rounded-3 p-2' type='text' name='subject' value={object.subject} onChange={(e) => handleMessage(e)}/>
              {showErrors && error.subject ? <p className='error-message'>{lang[error.subject]}</p> : null}
            </div>

            <div className='input-container d-flex flex-column'>
              <label>{lang.contact_26}</label>
              <textarea placeholder={lang.contact_27} className='rounded-3 p-2' type='text' name='message' value={object.message} onChange={(e) => handleMessage(e)}/>
              {showErrors && error.message ? <p className='error-message'>{lang[error.message]}</p> : null}
            </div>

            <button type='submit' disabled={loadingState} className='send-message-btn rounded-3 p-2 w-100'>
              {
                loadingState ? 
                  <div className='d-flex align-items-center justify-content-center gap-2'>
                    <Loading enable={loadingState}
                    size={18}
                    color="#ffffff"/>
                    {lang.contact_28}
                  </div> : 
                  <>{lang.contact_29}</>
              }
            </button>
            {
            !showSuccess ? null : 
            showSuccess === 1 ? <p className='success-message mt-2'>{lang.contact_30}</p> : 
            <p className='error-message mt-2'>{lang.contact_31}</p>
            }
          </form>
        </div>
      </div>
      </div>
    </div>
  );
}
