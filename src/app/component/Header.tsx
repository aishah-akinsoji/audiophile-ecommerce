import React from 'react'

type HeaderProps = {
  page: string
}

const Header: React.FC<HeaderProps> = ({ page }) => {
  return (
    <div className='header d-flex justify-content-center align-items-center'>  
        <h2 className='fw-bold text-uppercase text-white mt-5 pt-4'>{page}</h2>
    </div>
  )
}

export default Header