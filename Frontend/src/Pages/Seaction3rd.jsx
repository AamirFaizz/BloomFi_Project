
import First from '../Photos/First.png'

const Seaction3rd = () => {
  return (
    <section className='px-5 sm:px-10 lg:px-25 py-4 sm:py-8 flex flex-col md:flex-row justify-between gap-5 sm:gap-7'>

      <div style={{ backgroundImage: `url(${First})` }} className='h-fit sm:h-40 w-full bg-cover rounded-2xl bg-center px-5 md:px-8 py-5 flex flex-col gap-4 sm:gap-0 justify-between text-blue-950'>
        <h1 className='text-2xl md:text-3xl font-semibold md:font-bold'>Captial that grows</h1>
        <p className='sm:text-[16px] sm:font-semibold opacity-80'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Esse inventore eligendi laudantium! Vitae, dolorem sapiente!</p>
      </div>

      <div className='flex flex-col lg:flex-row justify-between gap-5 sm:gap-7'>
        <div className='bg-blue-950 text-white flex flex-col gap-5 sm:gap-0 justify-between p-5 rounded-2xl'>
          <h2 className='text-2xl font-semibold'>Always liquid stable</h2>
          <p className='opacity-80'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eos optio accusantium similique nisi recusandae sit.</p>
        </div>

        <div className='bg-blue-950 text-white flex flex-col gap-5 sm:gap-0 justify-between p-5 rounded-2xl'>
          <h2 className='text-2xl font-semibold'>100% hands-free</h2>
          <p className='opacity-80'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae consequuntur, similique br facere illo in recusandae!</p>
        </div>
      </div>
    </section>
  )
}

export default Seaction3rd