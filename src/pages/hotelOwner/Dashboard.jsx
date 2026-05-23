import React, { useState } from 'react'
import Title from '../../components/Title'
import { assets, dashboardDummyData } from '../../assets/assets'

function Dashboard() {
     const [dashboardData, setDashboardData] = useState(dashboardDummyData)
  return (
     <div className="p-6">
            {/* Title Section */}
            <Title 
                align='left' 
                font='outfit' 
                title='Dashboard' 
                subtitle='Monitor your room listings, track bookings and analyze revenue-all in one place. Stay updated with real-time insights to ensure smooth operations.'
            />

            {/* Metrics Cards Section */}
            <div className='flex gap-4 my-8 flex-wrap'>
                {/* Total Bookings Card */}
                <div className='bg-primary/30 border border-primary/10 rounded-lg flex p-4 pr-8 flex-1 min-w-[250px]'>
                    <img 
                        src={assets.totalBookingIcon} 
                        alt="Total Bookings" 
                        className='w-10 h-10 mr-4 max-sm:hidden'
                    />
                    <div className='flex flex-col sm:ml-4 font-medium'>
                        <p className='text-blue-500 text-lg'>Total Bookings</p>
                        <p className='text-neutral-400 text-base'>{dashboardData.totalBookings}</p>
                    </div>
                </div>

                {/* Total Revenue Card */}
                <div className='bg-green-50 border border-green-100 rounded-lg flex p-4 pr-8 flex-1 min-w-[250px]'>
                    <img 
                        src={assets.revenueIcon} 
                        alt="Total Revenue" 
                        className='w-10 h-10 mr-4 max-sm:hidden'
                    />
                    <div className='flex flex-col sm:ml-4 font-medium'>
                        <p className='text-green-600 text-lg'>Total Revenue</p>
                        <p className='text-neutral-400 text-base'>${dashboardData.totalRevenue.toLocaleString()}</p>
                    </div>
                </div>
            </div>

            {/* Recent Bookings Section */}
            <div>
                <h2 className='text-xl text-blue-950/70 font-medium mb-5'>Recent Bookings</h2>
                
                <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-auto'>
                    <table className='w-full'>
                        <thead className='bg-gray-50'>
                            <tr>
                                <th className='py-3 px-4 text-gray-800 font-medium'>User Name</th>
                                <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Room Type</th>
                                <th className='py-3 px-4 text-gray-800 font-medium text-center'>Total Amount</th>
                                <th className='py-3 px-4 text-gray-800 font-medium text-center'>Payment Status</th>
                            </tr>
                        </thead>
                        <tbody className='text-sm'>
                            {dashboardData.bookings.map((item, index) => (
                                <tr key={index} className='hover:bg-gray-50'>
                                    <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>
                                        {item.user.username}
                                    </td>

                                    <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>
                                        {item.room.roomType}
                                    </td>

                                    <td className='py-3 px-4 text-gray-700 border-t border-gray-300 text-center'>${item.totalPrice}</td>

                                   
                                    <td className='py-3 px-4 border-t border-gray-300 text-center'>
                                        <button className={`py-1 px-3 text-xs rounded-full mx-auto ${
                                            item.isPaid ? 'bg-green-200 text-green-600' : 'bg-amber-200 text-amber-600'
                                        }`}>
                                            {item.isPaid ? 'Completed' : 'Pending'}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            </div>
      ) 
 
}


export default Dashboard