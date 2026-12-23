
import React from 'react'

const Section2nd = () => {
    return (
        <section className='flex flex-col sm:flex-row justify-between px-5 sm:px-15 lg:px-25 py-3 gap-6 sm:gap-0'>
            <div className='flex flex-col gap-3 sm:gap-5'>
                <h2 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold sm:font-bold'>What is USD Bloom?</h2>
                <h4 className='bg-blue-950 text-white sm:text-xl px-4 sm:px-5 py-2 rounded-full w-fit'>
                    Explore now</h4>
            </div>

            <div>
                <p className='font-semibold'>USD Bloom is yield-bearing <br /> stablecoin that helps your captial <br /> grow while staying pegged to the <br /> U.S.dollor.</p>
            </div>
        </section>
    )
}

export default Section2nd