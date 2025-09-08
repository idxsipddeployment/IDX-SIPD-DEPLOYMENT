import moment from 'moment'
import { useEffect, useState } from 'react'

const Time = () => {
  const [time, setTime] = useState('')

  useEffect(() => {
    const updateTimes = () => {
      setTime(moment().format('HH:mm:ss'))
    }

    updateTimes()

    const intervalId = setInterval(updateTimes, 1000)

    return () => clearInterval(intervalId)
  }, [])

  return (
    <div className='flex border border-greyscale-3 text-greyscale-10 plabs-body-bold-14 rounded-lg'>
      <div className='px-3 py-2 border-r border-greyscale-3'>{moment().format('dddd, DD MMMM YYYY')}</div>
      <div className='px-3 py-2 hidden lg:block'>{time}</div>
    </div>
  )
}

export default Time
