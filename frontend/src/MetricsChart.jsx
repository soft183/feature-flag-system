import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function MetricsChart() {

  const data = [
    {
      day: "Mon",
      evaluations: 12
    },
    {
      day: "Tue",
      evaluations: 25
    },
    {
      day: "Wed",
      evaluations: 18
    },
    {
      day: "Thu",
      evaluations: 35
    },
    {
      day: "Fri",
      evaluations: 28
    },
    {
      day: "Sat",
      evaluations: 15
    },
    {
      day: "Sun",
      evaluations: 40
    }
  ];

  return (
    <div className="container mt-4">
      <h3>Evaluation Metrics</h3>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Bar
            dataKey="evaluations" 
            fill="#4F46E5"
            radius={[8, 8, 0, 0]}
         />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default MetricsChart;