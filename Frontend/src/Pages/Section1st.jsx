
import React from 'react'
import banner from '../Photos/banner.png'
import { RiDragMove2Fill } from '@remixicon/react'

const Section1st = () => {
    return (
        <section className='px-5 md:px-10 pb-5'>
            <div style={{ backgroundImage: `url(${banner})` }} className='rounded-xl h-96 sm:h-screen w-full bg-cover bg-center mt-3 sm:mt-0'>
                <div className='flex flex-col gap-3 sm:gap-6 items-center'>

                    <h5 className='pt-4 sm:pt-8'><RiDragMove2Fill /></h5>

                    <h2 className='text-3xl md:4xl lg:text-5xl font-semibold md:font-bold'>Where Money Grows</h2>

                    <p className='text-center sm:text-lg sm:font-semibold px-4 sm:px-0'>A programmable, Utility-driven stable token <br className='hidden sm:block' /> designed for native value accrual and seamiess <br className='hidden sm:block' /> integration into DeFI.</p>

                    <button className='bg-blue-950 text-white rounded-full sm:text-lg px-6 py-2 cursor-pointer'>Try it now</button>

                </div>
            </div>
        </section>
    )
}

export default Section1st