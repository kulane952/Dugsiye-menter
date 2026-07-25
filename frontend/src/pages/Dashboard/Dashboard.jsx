import DashboardHeader from '@/components/Dashboard/DashboardHeader'
import DashboardWelcome from '@/components/Dashboard/DashboardWelcome'
import TaskForm from '@/components/task/TaskForm'
import TaskList from '@/components/task/TaskList'
import api from '@/lib/api/apiClient'
import { useQuery } from '@tanstack/react-query'
import { Loader } from 'lucide-react'

import React, { useState } from 'react'


function Dashboard() {

  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  const handleFormClose = () => {
    setShowCreateForm(false)
    setEditingTask(null)
  }

  const handleCreateTaskClick = () => {
    setShowCreateForm(true)
  }


  const tasksQuery = useQuery({
    queryKey: ['tasks'],
    queryFn: async () => {
      const response = await api.get('/tasks');
      return response.data;
    },
    retry: 1,
  })



  const handleEditTask = (task) => {
    setEditingTask(task)
    setShowCreateForm(true)
  }



  const handleStatusChange = async (taskId, statusData) => {
    // TODO : MUTATION TO UPDATE TASK STATUS
    // This function will be called when the status of a task is changed
  }

  if (tasksQuery.isLoading) {
    return (
      <div className='flex h-screen items-center justify-center'>
        <Loader className='animate-spin' />
      </div>
    )
  }

  if (tasksQuery.isError) {
    return (
      <div className='flex h-screen items-center justify-center'>
        <p className='text-red-500'>Error loading tasks: {tasksQuery.error.message}</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* header */}
      <DashboardHeader />

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-6">


        <DashboardWelcome
          onCreateTask={() => setShowCreateForm(true)}
        />
        {/* Tasks Section */}
        <div>
          <TaskList
            tasks={tasksQuery.data || []}
            onEdit={handleEditTask}
            onStatusChange={handleStatusChange}
          />
        </div>

      </main>
      {/* Task Dialog Form */}



      <TaskForm
        task={editingTask}
        open={showCreateForm}
        onOpenChange={handleFormClose}
      />


    </div>
  )
}


export default Dashboard