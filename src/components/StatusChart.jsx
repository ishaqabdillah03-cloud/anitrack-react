import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, BarController, Tooltip, Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, BarController, Tooltip, Legend);

const KEYS = ['current', 'completed', 'planned', 'dropped'];
const LABELS = {
  anime: ['Watching', 'Completed', 'Plan to Watch', 'Dropped'],
  manga: ['Reading', 'Completed', 'Plan to Read', 'Dropped'],
};

export default function StatusChart({ items, mode }) {
  const counts = KEYS.map(k => items.filter(i => i.status === k).length);

  const data = {
    labels: LABELS[mode],
    datasets: [{
      label: 'Jumlah',
      data: counts,
      backgroundColor: ['#34d399', '#38bdf8', '#fbbf24', '#fb7185'],
      borderRadius: 8,
      borderSkipped: false,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: '#0f172a', borderColor: '#334155', borderWidth: 1 },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { size: 11 } } },
      y: { beginAtZero: true, ticks: { color: '#94a3b8', precision: 0 }, grid: { color: 'rgba(148,163,184,0.08)' } },
    },
  };

  return <Bar data={data} options={options} />;
}