import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const RelatedDoctors = ({ speciality, docId }) => {
  const { doctors } = useContext(AppContext)
  const [relDoc, setRelDocs] = useState([]) // ✅ Correct useState
  const navigate = useNavigate()    
//   console.log(navigate())

  useEffect(() => {
    // Debugging logs
    console.log("Doctors from context:", doctors)
    console.log("Speciality prop:", speciality)
    console.log("docId prop:", docId)

    // Filter related doctors
    if (doctors.length > 0 && speciality) {
      const doctorsData = doctors.filter(
        (doc) =>
          doc.speciality?.toLowerCase() === speciality.toLowerCase() &&
          doc._id !== docId
      )
      setRelDocs(doctorsData)
    }
  }, [doctors, speciality, docId])

  return (
    <div className="flex flex-col items-center gap-6 my-16 text-gray-900 md:mx-10">
      <h1 className="text-3xl font-medium">Top Doctors To Book</h1>
      <p className="sm:w-1/3 text-center text-sm">
        Simply browse through our extensive list of trusted doctors.
      </p>

      <div className="flex flex-wrap justify-center gap-4 w-full px-4">
        {relDoc.length === 0 ? (
          <p className="text-gray-500">No related doctors found.</p>
        ) : (
          relDoc.slice(0, 5).map((item, index) => (
            <div
              onClick={() => navigate(`/appointment/${item._id}`)}
              key={item._id || index}
              className="h-75 w-full sm:w-[48%] md:w-[30%] lg:w-[20%] border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-300 bg-white shadow-md"
            >
              <img
                src={item.image}
                alt={item.name}
                className="bg-blue-50 w-full h-40 object-cover"
              />
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <p className="text-green-500 text-sm">Available</p>
                </div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-gray-600">{item.speciality}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <button
        onClick={() => {
          navigate("/doctors")
          scrollTo(0, 0)
        }}
        className="bg-blue-100 text-gray-600 px-12 py-3 rounded-full mt-10 cursor-pointer"
      >
        more
      </button>
    </div>
  )
}

export default RelatedDoctors
