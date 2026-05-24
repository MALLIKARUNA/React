import React from 'react'
import Leftcontent from './leftcontent'
import Rightcontent from './rightcontent'
const Page1content = () => {
    return (
        <div className='py-10   flex  items-center gap-10 h-[50vh] px-15 '>
            <Leftcontent />
            <Rightcontent />
        </div>
    )
}

export default Page1content;