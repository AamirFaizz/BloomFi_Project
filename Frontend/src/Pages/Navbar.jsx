
import React from 'react'
import { RiDragMove2Fill } from '@remixicon/react'
import { Link } from 'react-router'

const Navbar = () => {
    return (
        <section className='flex justify-between items-center max-w-full px-7 md:px-15 lg:px-25 py-4 md:py-5'>
            <div className='flex gap-3 items-center text-lg font-semibold'>
                <h5><RiDragMove2Fill /></h5>
                <Link to={'/'}>BloomFi</Link>
            </div>
            <div className='lg:flex gap-8 hidden font-semibold'>
                <h4>USD bloom</h4>
                <h4>Business</h4>
                <h4>Treasury</h4>
                <h4>Developers</h4>
                <h4>Join us</h4>
            </div>

            <div>
                <h3 className='md:text-lg font-semibold bg-blue-950 text-white px-4 md:px-6 py-2 rounded-full'>Launch BETA</h3>
            </div>
        </section>
    )
}

export default Navbar