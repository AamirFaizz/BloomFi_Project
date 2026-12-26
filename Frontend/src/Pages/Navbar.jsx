
import React, { useState } from 'react'
import { RiCloseLine, RiDragMove2Fill } from '@remixicon/react'
import { RiMenuFoldFill } from '@remixicon/react'
import { Link } from 'react-router'
import Section1st from './Section1st'
import Section2nd from './Section2nd'
import Section3rd from './Section3rd'
import Section4th from './Section4th'
import Section5th from './Section5th'

const Navbar = () => {

    const [IsOpen, setIsOpen] = useState(false)

    return (
        <>
            <section className='flex justify-between items-center max-w-full px-5 sm:px-10 md:px-15 lg:px-25 py-4 md:py-5'>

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

                <div className='flex items-center gap-3'>
                    <h3 className='md:text-lg sm:font-semibold bg-blue-950 text-white px-4 md:px-6 py-2 rounded-full'>Launch BETA</h3>

                    <button onClick={() => setIsOpen(!IsOpen)} className='block lg:hidden cursor-pointer'><RiMenuFoldFill size={28} /></button>
                </div>

                {IsOpen && (
                    <div className='fixed top-0 right-0 h-full w-55 bg-white shadow-xl z-50 flex flex-col gap-6 px-8 pt-16 text-lg lg:hidden'>
                        <button onClick={() => setIsOpen(false)} className='fixed top-5 right-4 gap-2 cursor-pointer'><RiCloseLine size={32} />
                        </button>
                        <h4>USD bloom</h4>
                        <h4>Business</h4>
                        <h4>Treasury</h4>
                        <h4>Developers</h4>
                        <h4>Join us</h4>
                    </div>
                )}
            </section>
            <Section1st />
            <Section2nd />
            <Section3rd />
            <Section4th />
            <Section5th />
        </>
    )
}

export default Navbar