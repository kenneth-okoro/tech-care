import DiagnosisHistorySkeleton from './ui/DiagnosisHistorySkeleton';

import { Line } from 'react-chartjs-2';

import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
} from 'chart.js';

import respiratoryIcon from '../assets/respiratory-sm.png';
import temperatureIcon from '../assets/temperature-sm.png';
import heartIcon from '../assets/heart-sm.png';

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
);

export default function DiagnosisHistory({
  selectedPatient,
  isLoading,
  error,
}) {
  if (isLoading) return <DiagnosisHistorySkeleton />;
  if (error) return <div>Error loading diagnosis history</div>;

  const patient = selectedPatient;

  const history = patient?.diagnosis_history?.slice(0, 6).reverse() || [];

  const labels = history.map((item) => `${item.month}, ${item.year}`);

  const systolicData = history.map(
    (item) => item.blood_pressure.systolic.value,
  );

  const diastolicData = history.map(
    (item) => item.blood_pressure.diastolic.value,
  );

  const latest = history[history.length - 1];

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Systolic',
        data: systolicData,
        borderColor: '#EC4899',
        backgroundColor: '#EC4899',
        tension: 0.4,
      },
      {
        label: 'Diastolic',
        data: diastolicData,
        borderColor: '#8B5CF6',
        backgroundColor: '#8B5CF6',
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <div className='bg-white p-4 rounded-xl shadow-sm'>
      <h3 className='font-bold text-gray-800 mb-4 text-xl'>
        Diagnosis History
      </h3>

      <div className='bg-purple-50 rounded-xl p-4 mb-4'>
        <div className='flex flex-col lg:flex-row gap-4'>
          <div className='flex-1'>
            <p className='font-medium text-gray-700 mb-2'>Blood Pressure</p>
            <div className='h-64'>
              <Line data={chartData} options={options} />
            </div>
          </div>

          <div className='lg:w-40 space-y-4'>
            <div>
              <p className='text-sm text-gray-500'>Systolic</p>
              <p className='text-xl font-bold text-gray-800'>
                {latest?.blood_pressure.systolic.value}
              </p>
              <p className='text-xs text-gray-500'>
                {latest?.blood_pressure.systolic.levels}
              </p>
            </div>

            <div>
              <p className='text-sm text-gray-500'>Diastolic</p>
              <p className='text-xl font-bold text-gray-800'>
                {latest?.blood_pressure.diastolic.value}
              </p>
              <p className='text-xs text-gray-500'>
                {latest?.blood_pressure.diastolic.levels}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
        <div className='bg-blue-50 p-4 rounded-xl'>
          <img src={respiratoryIcon} className='mb-2' />
          <p className='text-sm text-gray-600'>Respiratory Rate</p>
          <p className='text-xl font-bold'>
            {latest?.respiratory_rate.value} bpm
          </p>
          <p className='text-xs text-gray-500'>
            {latest?.respiratory_rate.levels}
          </p>
        </div>

        <div className='bg-red-50 p-4 rounded-xl'>
          <img src={temperatureIcon} className='mb-2' />
          <p className='text-sm text-gray-600'>Temperature</p>
          <p className='text-xl font-bold'>{latest?.temperature.value}°F</p>
          <p className='text-xs text-gray-500'>{latest?.temperature.levels}</p>
        </div>

        <div className='bg-pink-50 p-4 rounded-xl'>
          <img src={heartIcon} className='mb-2' />
          <p className='text-sm text-gray-600'>Heart Rate</p>
          <p className='text-xl font-bold'>{latest?.heart_rate.value} bpm</p>
          <p className='text-xs text-gray-500'>{latest?.heart_rate.levels}</p>
        </div>
      </div>
    </div>
  );
}
