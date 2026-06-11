import { useState } from 'react'
import {Chart as ChartJS ,defaults} from 'chart.js/auto'
import { Line, Bar, Pie } from 'react-chartjs-2'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import darkmode from "../public/darkmode.svg"
import lightmode from "../public/lightmode.svg"
import sales from "../public/sales.svg"
import revenue from "../public/revenue.svg"
import notification from "../public/notification.svg?react"
import help from "../public/help.svg"
import settings from "../public/settings.svg"
import logout from "../public/logout.svg"
import overview from "../public/dashboard.svg"
import products from "../public/shopping cart.svg"
import orders from "../public/orders.svg"
import customers from "../public/person.svg"
import reports from "../public/draft.svg"


import salesData from './data/sales.json'
import revenueData from './data/revenue.json'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* // main container */}

  <div className='flex  justify-around  h-fit bg-gray-200' >  

    {/* // side bar */}

    <div className=" bg-black  w-1/5 m-2 rounded-2xl p-5 pt-15  flex flex-col justify-between" >

      <div className='flex flex-col  gap-10'>
      <div className="flex items-center gap-4">
        <img src={viteLogo} alt="Vite Logo" />
        <h1 className='text-xl font-bold'>Darucom</h1>
      </div>

      <div className="flex flex-col gap-2">
        <ul>
          <li className="hover:bg-gray-200 p-2 rounded">
            <img src={overview} alt="Overview" className="w-6 h-6 inline-block mr-2 bg-blend-color" />
            <span>Overview</span>
            </li>
          <li className="hover:bg-gray-200 p-2 rounded">
            <img src={products} alt="Products" className="w-6 h-6 inline-block mr-2" />
            <span>Products</span>
          </li>
          <li className="hover:bg-gray-200 p-2 rounded">
            <img src={orders} alt="Orders" className="w-6 h-6 inline-block mr-2" />
            <span>Orders</span>
          </li>
          <li className="hover:bg-gray-200 p-2 rounded">
            <img src={customers} alt="Customers" className="w-6 h-6 inline-block mr-2" />
            <span>Customers</span>
          </li>
          <li className="hover:bg-gray-200 p-2 rounded">
            <img src={reports} alt="Reports" className="w-6 h-6 inline-block mr-2" />
            <span>Reports</span>
          </li>
          <li className="hover:bg-gray-200 p-2 rounded">
            <img src={settings} alt="Settings" className="w-6 h-6 inline-block mr-2" />
            <span>Settings</span>
          </li>
        </ul>
      </div>
      </div>

      <div className="flex flex-col gap-2 border-t-gray-300 border-t-2 pt-5">
        <ul>
          <li className="hover:bg-gray-200 p-2 rounded">
            <img src={help} alt="Help" className="w-6 h-6 inline-block mr-2" />
            <span>Help desk</span>
          </li>
          <li className="hover:bg-gray-200 p-2 rounded">
            <img src={settings} alt="Settings" className="w-6 h-6 inline-block mr-2" />
            <span>Settings</span>
          </li>
          <li className="hover:bg-gray-200 p-2 rounded">
            <img src={logout} alt="Log out" className="w-6 h-6 inline-block mr-2" />
            <span>Log out</span>
          </li>
        </ul>
       
      </div>

    </div>

    {/* // main content */}

   <div className="flex flex-col  border-none w-4/5 m-2  rounded-2xl ">
     <div className=' bg-white rounded-2xl p-2 pr-4 pl-4 m-2 mt-0 flex items-center flex-row justify-between'>
        <div >
          <h1 className='font-semibold'>Welcome, John Doe!</h1>
          <p>Dashboard</p>
        </div>

        <div>
          <input type="text" placeholder="Search..." className="border-2 border-gray-300  bg-gray-50 rounded-3xl w-2xs p-2  pr-4 pl-4 ml-4" />
        </div>
        
        <div className='flex gap-5 bg-gray-100 p-3 rounded-full'>
          <img src={notification} alt="Profile" className='fill-black' />
          <img src={help} alt="Profile" className="" />
          <img src={lightmode} alt="Profile" className="" />
        </div>

        <div className='flex gap-5 bg-gray-100 p-2  pr-4 pl-4 rounded-full'> 
          <img src={viteLogo} alt="Profile" className="w-10 h-10 rounded-full ml-auto" />
          <div>
             <h3 className='font-semibold'>Mark</h3>
          <h6 className='text-sm text-green-500 '>Logged in</h6>
          </div>
         
        </div>
     </div>
     {/* metrics */}
      <div className='m-2 flex justify-evenly gap-5'>
        <div className=" bg-white rounded-2xl p-2 pr-5 pl-5  w-1/3">
          <h2 className='text-lg font-light mb-2 flex justify-between'>Total Sales <span> <img src={sales} alt="" /></span></h2>
          <p className='text-2lg font-semibold'>$12,345</p>
           <div className='flex flex-row justify-between'> 
            <div>
                <h6 className='text-sm text-green-500 '>🟩 +5% from last month</h6>
            </div>
              <div>
              <h6 className='text-sm text-gray-500  hover:text-blue-300 hover:opacity-0.7'>View more⌝</h6>
              </div>
           </div>
        </div>
        <div className="bg-white rounded-2xl p-2 pr-5 pl-5  w-1/3">
          <h2 className='text-lg font-light mb-2 flex justify-between'>Total Revenue <span> <img src={revenue} alt="" /></span></h2>
          <p className='text-lg font-semibold'>$25,678</p>
           <div className='flex flex-row justify-between'> 
              <h6 className='text-sm text-green-500 '>🟩 +5% from last month</h6>
              <h6 className='text-sm text-gray-500  hover:text-blue-300  opacity-0.7 '>View more⌝</h6>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-2 pr-5 pl-5  w-1/3">
          <h2 className='text-lg font-light mb-2 flex justify-between'>New Customers <span> <img src={customers} alt="" /></span></h2>
          <p className='text-lg font-semibold'>1,234</p>
          <div className='flex flex-row justify-between'> 
              <h6 className='text-sm text-green-500 '>🔻-1.5% from last month</h6>
              <h6 className='text-sm text-gray-500  hover:text-blue-300  opacity-0.7 '>View more⌝</h6>
          </div>
        </div>
      </div>
      {/* charts */}
      <div className='m-2 flex justify-evenly gap-5'>
        <div className="bg-white rounded-2xl p-5 w-2/3">
          <h2 className='text-lg font-semibold mb-2'>Sales Chart</h2>

<Bar
  data={{
    // Fallback to empty array to prevent crash if salesData is null/undefined
    labels: salesData.salesData?.map((data) => data.category) || [],
    datasets: [
      {
        label: 'Current Month',
        data: salesData.salesData?.map((data) => data.currentMonth) || [],
        fill: false,
        borderRadius: 5,
        backgroundColor: 'rgb(111, 143, 175)' // Light Beige
      },
      {
        label: 'Last Month',
        data: salesData.salesData?.map((data) => data.lastMonth) || [],
        fill: false,
        borderRadius: 5,
        backgroundColor: 'rgb(8, 143, 143)' // Light Orange
      },
      {
        label: 'Two Months Ago',
        data: salesData.salesData?.map((data) => data.twoMonthsAgo) || [],
        fill: false,
        borderRadius: 5,
        backgroundColor: 'rgb(	0, 0, 139)', // Light Blue
      }
    ]
  }}
  options={{
    responsive: true,
    scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: 'rgba(200, 200, 200, 0.2)', // Faint grid lines
      },
      ticks: {
        callback: (value) => 'KES ' + value.toLocaleString(), // Formats 10000 as KES 10,000
      }
    },
    x: {
      grid: { display: false } // Hides vertical lines for a cleaner look
    }
  },
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
        padding: 20,  
        usePointStyle: true,
        pointStyle: 'rectRounded',
        }
      },
      title: {
        display: true,
        text: '3-Month Sales Trend by Category',
      },
    },
  }}
/>

        </div>
        <div className="bg-white rounded-2xl p-5 w-1/3">
          <h2 className='text-lg font-semibold mb-2'>Revenue Chart</h2>

          <Pie
            data={{
              labels: revenueData.revenueData?.map((data) => data.label) || [],
              datasets: [
                {
                  data: revenueData.revenueData?.map((data) => data.value) || [],
                  backgroundColor: revenueData.revenueData?.map((data) => data.color) || [],
                  borderRadius: 5,
                }
              ]
            }}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  position: 'bottom',
                  align: 'start',
                  labels: {
                    padding: 20,
                    usePointStyle: true,
                    pointStyle: 'rectRounded'}
                   },
                title: {
                  display: true,
                  text: 'Revenue Distribution',
                },
              },
            }}
          />
        </div>

      </div>
      {/*  */}
      {/* recent transactions */}
        <div className=' bg-white rounded-2xl p-5 m-2'>
           <h2 className='flex justify-between'>Recent Transactions <span><h6 className='text-sm text-gray-500  hover:text-blue-300 hover:opacity-0.7'>View more⌝</h6></span></h2> 
           <table className="min-w-full border-separate border-spacing-0 rounded-2xl overflow-hidden bg-gray-100 border-gray-300"> 
              <thead >
                <tr >
                  <th className="border border-gray-300 px-4 py-2">Order ID</th>
                  <th className="border border-gray-300 px-4 py-2">Customer</th>
                  <th className="border border-gray-300 px-4 py-2">Amount</th>
                  <th className="border border-gray-300 px-4 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">#12345</td>
                  <td className="border border-gray-300 px-4 py-2">John Doe</td>
                  <td className="border border-gray-300 px-4 py-2">$99.99</td>
                  <td className="border border-gray-300 px-4 py-2 text-green-500">Completed</td>
                </tr>
              </tbody>
            </table>
        </div>

     </div>
   </div>
 
    </>
  )
}

export default App
