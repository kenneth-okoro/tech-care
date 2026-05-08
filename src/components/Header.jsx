import logo from '../assets/logo.png';
import overviewIcon from '../assets/overview-sm.png';
import patientsIcon from '../assets/patients-sm.png';
import scheduleIcon from '../assets/schedule-sm.png';
import messageIcon from '../assets/message-sm.png';
import transactionsIcon from '../assets/transactions-sm.png';
import drJoseSimmons from '../assets/dr-jose-sm.png';
import settingsIcon from '../assets/settings-sm.png';
import { MoreVertical } from 'lucide-react';

export default function Header() {
  return (
    <div>
      <header className='bg-white text-gray-700 p-4 flex justify-between items-center rounded-full'>
        <img src={logo} alt='Logo' className='w-30' />
        <nav>
          <ul className='flex gap-4 text-gray-600 font-semibold cursor-pointer'>
            <li className='flex items-center py-1 px-3 rounded-full gap-2 hover:bg-[#50F0D0]'>
              <img src={overviewIcon} alt='Overview' />
              Overview
            </li>
            <li className='flex items-center py-1 px-3 rounded-full gap-2 hover:bg-[#50F0D0]'>
              <img src={patientsIcon} alt='Patients' />
              Patients
            </li>
            <li className='flex items-center py-1 px-3 rounded-full gap-2 hover:bg-[#50F0D0]'>
              <img src={scheduleIcon} alt='Schedule' />
              Schedule
            </li>
            <li className='flex items-center py-1 px-3 rounded-full gap-2 hover:bg-[#50F0D0]'>
              <img src={messageIcon} alt='Message' />
              Message
            </li>
            <li className='flex items-center py-1 px-3 rounded-full gap-2 hover:bg-[#50F0D0]'>
              <img src={transactionsIcon} alt='Transactions' />
              Transactions
            </li>
          </ul>
        </nav>
        <div className='bg-white text-gray-600 rounded-full flex items-center justify-center px-3'>
          <div className='flex items-center gap-3 py-1 px-3'>
            <img src={drJoseSimmons} alt='Dr. Jose Simmons' />
            <div className='details'>
              <h5 className='font-semibold'>Dr. Jose Simmons</h5>
              <p className='text-xs text-gray-500'>General Practitioner</p>
            </div>
          </div>
          <div className='flex items-center gap-2'>
            <img src={settingsIcon} alt='Settings' />
            <MoreVertical className='text-gray-400 w-5 h-5 cursor-pointer' />
          </div>
        </div>
      </header>
    </div>
  );
}
