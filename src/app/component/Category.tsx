import React from 'react'

const Category = () => {
  return (
    <section className='categories-section'>
        <div className='container'>
        <div className='row categories-row gap-3 justify-content-center'>
            <div className='col-md-3 my-5'>
            <div className='category-card'>
                <img className='product-img' src='featured-headphone.svg'/>
                <div className='product-shelf-shadow'></div>
                <h5 className='mt-4'>HEADPHONES</h5>
                <a href='' className='shop-link'>Shop <img className='arrow-right' src='/shared/desktop/icon-arrow-right.svg'/></a>
            </div>
            </div>
            <div className='col-md-3 my-5'>
            <div className='category-card'>
                <img className='product-img' src='featured-speaker.svg'/>
                <div className='product-shelf-shadow'></div>
                <h5 className='mt-4'>SPEAKERS</h5>
                <a href='' className='shop-link'>Shop <img className='arrow-right' src='/shared/desktop/icon-arrow-right.svg'/></a>
            </div>
            </div>
            <div className='col-md-3 my-5'>
            <div className='category-card'>
                <img className='product-img' src='featured-earphone.svg'/>
                <div className='product-shelf-shadow'></div>
                <h5 className='mt-4'>EARPHONES</h5>
                <a href='' className='shop-link'>Shop <img className='arrow-right' src='/shared/desktop/icon-arrow-right.svg'/></a>
            </div>
            </div>
        </div>
        </div>
    </section>
  )
}

export default Category