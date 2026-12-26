
import Fundamental from '../Photos/Fundamental_Labs_logo.png'
import KuCoin from '../Photos/KuCoin_logo.png'
import NGC from '../Photos/NGC_logo.png'
import NxGen from '../Photos/NxGen_logo.png'
import Matter from '../Photos/Matter_Labs_logo.png'
import DexTools from '../Photos/DexTools_logo.png'
import NGRAVE from '../Photos/NGRAVE_logo.png'

const Section4th = () => {
    return (
        <section className="px-5 sm:px-10 md:px-25 py-5 md:py-8 flex flex-col md:flex-row justify-between gap-8">
            <div>
                <h2 className='text-2xl font-semibold md:font-bold'>Backend by the best companiese <br /> and visionary angels.</h2>
            </div>

            <div className='flex flex-wrap lg:justify-between text-sm gap-5'>
                <img className='md:w-28' src={Fundamental} alt="" />
                <img className='md:w-28' src={KuCoin} alt="" />
                <img className='md:w-28' src={NGC} alt="" />
                <img className='md:w-28' src={NxGen} alt="" />
                <img className='md:w-28' src={Matter} alt="" />
                <img className='md:w-28' src={DexTools} alt="" />
                <img className='md:w-28' src={NGRAVE} alt="" />
            </div>
        </section>
    )
}

export default Section4th