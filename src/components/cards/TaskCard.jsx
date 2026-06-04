import { MdEdit, MdDelete, MdVisibility } from "react-icons/md";

const TaskCard = ({
  id,
  title,
  description,
  priority,
  status,
  assignee,
  dueDate,
  onView,
  onEdit,
  onDelete,
}) => {
  const priorityColors = {
    high: "bg-red-100 text-red-800",
    medium: "bg-yellow-100 text-yellow-800",
    low: "bg-green-100 text-green-800",
  };

  const statusColors = {
    todo: "bg-gray-100 text-gray-800",
    inProgress: "bg-blue-100 text-blue-800",
    completed: "bg-green-100 text-green-800",
    blocked: "bg-red-100 text-red-800",
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
          <p className="text-xs text-gray-600 mt-1 line-clamp-2">{description}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3 flex-wrap">
        <span className={`text-xs font-medium px-2 py-1 rounded ${priorityColors[priority] || priorityColors.low}`}>
          {priority}
        </span>
        <span className={`text-xs font-medium px-2 py-1 rounded ${statusColors[status] || statusColors.todo}`}>
          {status}
        </span>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-600 mb-3">
        <span>{assignee}</span>
        <span>{dueDate}</span>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
        <button
          onClick={() => onView && onView(id)}
          className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 text-blue-600 hover:bg-blue-50 rounded transition text-xs font-medium"
        >
          <MdVisibility size={16} />
          View
        </button>
        <button
          onClick={() => onEdit && onEdit(id)}
          className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 text-gray-600 hover:bg-gray-50 rounded transition text-xs font-medium"
        >
          <MdEdit size={16} />
          Edit
        </button>
        <button
          onClick={() => onDelete && onDelete(id)}
          className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 text-red-600 hover:bg-red-50 rounded transition text-xs font-medium"
        >
          <MdDelete size={16} />
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
