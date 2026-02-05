import { Droppable, Draggable } from "@hello-pangea/dnd";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onToggle, onDelete, onEdit }) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500">
        <p>No tasks found. Add some!</p>
      </div>
    );
  }

  return (
    <Droppable droppableId="tasks">
      {(provided) => (
        <div 
          className="space-y-1"
          {...provided.droppableProps} 
          ref={provided.innerRef}
        >
          {tasks.map((task, index) => (
            <Draggable key={task.id} draggableId={task.id} index={index}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.draggableProps}
                  {...provided.dragHandleProps}
                >
                  <TaskItem
                    task={task}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onEdit={onEdit}
                  />
                </div>
              )}
            </Draggable>
          ))}
          {provided.placeholder}
        </div>
      )}
    </Droppable>
  );
}
