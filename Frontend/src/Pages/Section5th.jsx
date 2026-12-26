
import second from '../Photos/second.png'
import { RiArrowRightCircleLine } from '@remixicon/react'

const Section5th = () => {
    return (
        <section className="px-8 md:px-15 lg:px-25 py-8 pt-3 md:mt-5 flex flex-col md:flex-row justify-between gap-6 md:gap-0">
            <div className='flex flex-col gap-2 sm:gap-4'>
                <h4 className='text-lg font-semibold text-blue-950'>USD bloom in Action</h4>
                <h2 className='text-3xl md:text-4xl font-semibold md:font-bold'>Use cases</h2>
                <p className='opacity-65'>Lorem ipsum dolor sit amet consectetur <br className='hidden lg:block' /> adipisicing elit. Inventore corporis harum expedita <br className='hidden lg:block' /> esse, fuga natus earum.</p>
            </div>

            <div style={{ backgroundImage: `url(${second})` }} className='bg-cover md:w-105 bg-right flex flex-col gap-5 py-5 px-7 rounded-xl'>
                <h2 className='font-medium'>Business</h2>
                <p className='font-medium'>Lorem ipsum dolor sit amet, <br className='hidden lg:block' /> consectetur adipisicing elit. Architecto <br className='hidden lg:block' /> omnis unde porro quas itaque <br className='hidden lg:block' /> commodi enim fugit repellendus.</p>
                <div className='flex gap-4 text-white'>
                    <button><RiArrowRightCircleLine size={28} /></button>
                    <h4 className='sm:text-lg sm:font-semibold'>Learn more</h4>
                </div>
            </div>
        </section>
    )
}

export default Section5th