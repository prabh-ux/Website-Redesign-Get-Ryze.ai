import React from 'react'
import caleyx from '../../assets/brands/caleyx-logo.avif';
import directly from '../../assets/brands/directly_logo.avif';
import hg from '../../assets/brands/hg_logo.avif';
import mos from '../../assets/brands/mos_logo1.avif';
import motif from '../../assets/brands/motif_digital.avif';
import pupil from '../../assets/brands/pupil_logo1.avif';
import ritma from '../../assets/brands/ritma_logo1.avif';
import speedy from '../../assets/brands/speedy-logo.svg';
import tetra from '../../assets/brands/tetra-logo.avif';
import villlyx from '../../assets/brands/villlyx_logo.avif';


const BrandsScroller = () => {

    const Brands = [{ name: 'Caleyx', logo: caleyx },
    { name: 'Directly', logo: directly },
    { name: 'HG', logo: hg },
    { name: 'MOS', logo: mos },
    { name: 'Motif Digital', logo: motif },
    { name: 'Pupil', logo: pupil },
    { name: 'Ritma', logo: ritma },
    { name: 'Speedy', logo: speedy },
    { name: 'Tetra', logo: tetra },
    { name: 'Villlyx', logo: villlyx },
    ]


    return (
        <div className='overflow-hidden  w-full bg-purple  overflow-y-hidden h-20  relative ' >
            
            <div className='bg-linear-to-r opacity-30 from-purple-900 to-transparent  left-0 h-full  w-[5%]  absolute  z-10 '></div>
            <div className='bg-linear-to-l opacity-30 from-purple-900 to-transparent  right-0 h-full w-[5%]  absolute z-10  '></div>

            <div className="marquee relative flex items-center justify-center whitespace-nowrap  py-4">

                {[...Brands, ...Brands].map((item, index) => (

                    <img key={index} src={item.logo} alt={item.name} loading='lazy' decoding='async' className="h-9 mx-12 my-2 inline-block object-contain  grayscale-100 hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-200 ease-in-out" />
                ))}
            </div>

        </div>
    )
}

export default BrandsScroller