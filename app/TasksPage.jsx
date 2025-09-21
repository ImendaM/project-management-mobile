import { useState, useEffect } from 'react'
import { View, Text, Image, ScrollView, Pressable, TouchableOpacity } from 'react-native'

function TasksPage(){

    const columns = [
        { id: 'Done', title: 'Done' },
        { id: 'InProgress', title: 'In Progress' },
        { id: 'ToDo', title: 'ToDo' },
    ]

    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        fetch('http:10.0.2.2:5000/tasks')
        .then(res => res.json())
        .then(data => setTasks(data))
        .catch(err => console.error(err));
    }, []);

    const moveTask = (taskId, direction) => {
        setTasks(prev => 
            prev.map(task => {
                if (task.id !== taskId) return task;

                const currentIndex = columns.findIndex(col => col.id === task.status);
                let newIndex = currentIndex;

                if (direction === 'left' && currentIndex > 0) {
                newIndex -= 1; // move visually left
            } else if (direction === 'right' && currentIndex < columns.length - 1) {
                newIndex += 1; // move visually right
            }

            const newStatus = columns[newIndex].id;

            fetch(`http://10.0.2.2:5000/tasks/${taskId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: newStatus }),
            });

            return { ...task, status: newStatus };
            })
        )
    };


    const TaskItem = ({ task }) => (
    <View className="bg-gray-400 p-3 mb-2 rounded">
      <Text className="font-bold text-black">{task.title}</Text>
      <Text className="text-black text-sm">{task.description}</Text>
      <View className="flex-row justify-between mt-2">
        <TouchableOpacity 
          onPress={() => moveTask(task.id, 'left')} 
          className="bg-gray-800 px-3 py-1 rounded"
        >
          <Text className="text-white font-bold">←</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          onPress={() => moveTask(task.id, 'right')} 
          className="bg-gray-800 px-3 py-1 rounded"
        >
          <Text className="text-white font-bold">→</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const Column = ({ column }) => (
    <View className="flex-1 m-1 p-2 rounded bg-gray-800">
      <Text className="text-white font-bold mb-2">{column.title}</Text>
      <ScrollView contentContainerStyle={{ paddingBottom: 8 }}>
        {tasks
          .filter(task => task.status === column.id)
          .map(task => <TaskItem key={task.id} task={task} />)}
      </ScrollView>
    </View>
  );

    return(
        <>
         <View className="flex-1 bg-gray-200">
      {/* Header */}
      <View className="flex-row justify-center items-center h-24 bg-gray-300 p-2">
        <Image
          source={require('../public/Project Management 2 Logo.png')}
          className="h-12 w-52"
        />
      </View>

      {/* Columns */}
      <View className="flex-1 flex-row justify-around p-2">
        {columns.map(col => <Column key={col.id} column={col} />)}
      </View>
    </View>
        </>
    )
}

export default TasksPage