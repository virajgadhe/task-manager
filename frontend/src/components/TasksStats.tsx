import { Task } from "../types/task";

type TasksStatsProps = {
  tasks: Task[];
};

const TasksStats = ({ tasks }: TasksStatsProps) => {
  const total = tasks.length;
  const done = tasks.filter((task) => task.done).length;
  const active = total - done;

  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      {[
        { label: "TOTAL", value: total },
        { label: "ACTIVE", value: active },
        { label: "DONE", value: done }
      ].map((stat) => (
        <div
          key={stat.label}
          className="bg-white dark:bg-gray-800 p-5 rounded-xl text-center shadow
          transition-colors"
        >
          <h3 className="text-3xl font-bold text-blue-500 dark:text-blue-400">
            {stat.value}
          </h3>
          <p className="text-xs tracking-widest text-gray-500 dark:text-gray-400">
            {stat.label}
          </p>
        </div>
      ))}
    </section>
  );
};

export default TasksStats;
