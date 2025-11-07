import React from 'react'
import Nav from '../component/Nav'
import Category from '../component/Category'
import Footer from '../component/Footer'

const Home = () => {
  return (
    <div>
      <Nav/>
      <main className='d-flex flex-column gap-5'>
        <section className="hero mt-5 py-5 text-white">
          <div className='container d-flex justify-content-center align-items-center'>
            <div className='description row justify-content-center position-relative align-items-center'>
              <div className='featured-description col-lg-6 col-12 d-flex flex-column gap-4'>
                <p className='lead'>NEW PRODUCT</p>
                <h1 className='featured-title'>XX99 MARK II HEADPHONES</h1>
                <p className='product-details fw-medium'>Experience natural, lifelike audio and exceptional build quality made for the passionate music enthusiast.</p>
                <button className="btn hero-btn border-0 text-white fw-bold">
                  SEE PRODUCT
                </button>
              </div>
              <div className='col-lg-6 col-12 featured-img'>
                <img src='headphone.svg'/>
              </div>
            </div>
          </div>
        </section>
        <Category/>
        <section className='px-4'>
          <div className='container'>
            <div className='row featured-speaker-section justify-content-center align-items-center'>
              <div className="col-lg-6 text-center mb-4 mb-md-0 text-lg-start">
                <img src="/home/desktop/image-speaker-zx9.svg" alt="ZX9 Speaker" className="img-fluid featured-speaker-img"/>
              </div>
              <div className="col-lg-6 text-center p-5 text-white text-lg-start">
                <h5 className="display-4 fw-bold">ZX9 SPEAKER</h5>
                <p className="mt-3">Upgrade to premium speakers that are phenomenally built to deliver truly remarkable sound.</p>
                <button className="btn btn-dark mt-4 px-4 py-2 fw-semibold">SEE PRODUCT</button>
              </div>
            </div>
          </div>
        </section>
        <section className='px-4'>
          <div className='container'>
            <div className='featured-zx7-section d-flex flex-column align-items-start justify-content-center'>
              <h5 className='display-6 fw-bold text-uppercase'>zx7 speaker</h5>
              <button className='btn btn-dark-outline'>SEE PRODUCT</button>
            </div>
          </div>
        </section>
        <section className='px-4'>
          <div className='container'>
            <div className='featured-earphone row g-3'>
              <div className='col-md-6 col-12'>
                <img className='earphone-img' src='/home/desktop/image-earphones-yx1.jpg'/>
              </div>
              <div className='earphone-title col-md-6 col-12 d-flex gap-4 flex-column align-items-center justify-content-center' >
                <div>
                  <h5 className='display-5 fw-bold'>YX1 EARPHONES</h5>
                  <button className='btn btn-dark-outline'>SEE PRODUCT</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer/>
    </div>
  )
}

export default Home