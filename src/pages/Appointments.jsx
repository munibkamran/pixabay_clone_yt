import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { assets } from '../assets/assets'; // make sure this import is correct
import RelatedDoctors from '../components/RelatedDoctors';

const Appointments = () => {
  const { docId } = useParams(); // URL se doctor ka id le rahe ho
  const { doctors, currencySymbol } = useContext(AppContext); // context se doctors list le rahe ho
  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]); // doctor ke available slots
  const [slotIndex, setSlotIndex] = useState([]);
  const [slotTime, setSlotTime] = useState('');
  const dayOfWeek = ['SUN', 'MON', 'TUE' , 'WED', 'THUS' , 'FRI' , 'SAT']

  // ✅ Ye function ab safely useEffect ke bahar hai
  const getAvailableSlots = () => {
    let today = new Date();
    let allSlots = [];

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      let enTime = new Date(today);
      enTime.setDate(today.getDate() + i);
      enTime.setHours(21, 0, 0, 0);

      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10);
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }

      let timeSlots = [];

      while (currentDate < enTime) {
        let formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        timeSlots.push({
          datetime: new Date(currentDate),
          time: formattedTime
        });

        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      allSlots.push({
        date: currentDate.toDateString(),
        slots: timeSlots
      });
    }

    setDocSlots(allSlots); // ✅ set all 7 days of slots at once
  };

  useEffect(() => {
    console.log(docSlots)
  },[docSlots])

  // ✅ Doctor info fetch karne ke liye
  useEffect(() => {
    const fetchDocInfo = () => {
      const foundDoc = doctors.find(doc => doc._id === docId);
      setDocInfo(foundDoc);
      console.log(foundDoc);
    };

    if (doctors?.length) {
      fetchDocInfo();
    }
  }, [doctors, docId]);

  // ✅ Jab docInfo set ho jaye tabhi slots load karo
  useEffect(() => {
    if (docInfo) {
      getAvailableSlots();
    }
  }, [docInfo]);

  if (!docInfo) {
    return <p>Loading doctor information...</p>; // jab tak info nahi aayi
  }

  return (
    <div>
      {/* Doctor ki details */}
      <div className='flex flex-col sm:flex-row gap-4'>
        <div>
          <img
            src={docInfo.image}
            alt="Doctor"
            className='bg-blue-400 w-full sm:max-w72 rounded-lg h-60'
          />
        </div>
        <div className='flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0'>
          <p className='flex items-center gap-2 text-2xl font-medium text-gray-900'>
            {docInfo.name}
            <img className='w-5' src={assets.verified_icon} alt="Verified" />
          </p>
          <div className='flex items-center gap-2 text-sm mt-1 text-gray-600'>
            <p>{docInfo.degree} - {docInfo.speciality}</p>
            <button className='py-0.5 px-2 border text-xs rounded-full'>
              {docInfo.experience} years of experience
            </button>
          </div>

          {/* Doctor about section */}
          <p className='flex items-center gap-1 text-sm font-medium text-gray-900 mt-3'>
            About <img src={assets.info_icon} alt="icon" />
          </p>
          <p className='text-sm text-gray-500 max-w-[700px] mt-1'>{docInfo.about}</p>
          <p className='text-gray-500 font-medium mt-4'>
            Appointment fee: <span className='text-gray-600'>{currencySymbol}{docInfo.fees}</span>
          </p>
        </div>
      </div>

      {/* Booking Slots */}
      <div className='sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700'>
        <p>Booking slots</p>
        <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4'>
          {
  docSlots.length > 0 && docSlots.map((item, index) => (
    <div onClick={()=> setSlotIndex(index)} className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex === index ? 'bg-blue-400 text-white' : 'border border-gray-200'}`} key={index}>
      <p>{item.slots[0] && dayOfWeek[item.slots[0].datetime.getDay()]}</p>
      <p>{item.slots[0] && item.slots[0].datetime.getDate()}</p>
    </div>
  ))
}
</div>
<div className='flex item-center gap-3 w-full overflow-x-scroll mt-4'>
 {docSlots.length > 0 && docSlots[slotIndex]?.slots.map((item, index) => (
  <p onClick={() => setSlotTime} className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${item.time === slotTime ? 'bg-blue-600 text-white' : 'text-gray-400 border border-gray-600' }`} key={index}>
    {item.time.toLowerCase()}
  </p>
))}

</div>
<button className='bg-blue-400 text-white text-sm font-light px-14 py-3 rounded-full my-6 cursor-pointer'>Book on appointment</button>
        
      </div>

      {/* listing Related Doctors */}
      <RelatedDoctors docId={docId._id} speciality={docInfo.speciality}/>
    </div>
  );
};

export default Appointments;
