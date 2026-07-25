import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import api from '@/lib/api/apiClient'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Loader } from 'lucide-react'
import React, { useEffect, useState } from 'react'


const TASK_STATUSES = [
    { value: 'pending', label: 'Pending' },
    { value: 'in progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' }
];


const TaskForm = ({ task, open, onOpenChange }) => {

    const [formValues, setFormValues] = useState({
        title: '',
        description: '',
        status: 'pending',
        dueDate: ''
    })

    const [validationError, setValidationError] = useState(null)


    useEffect(() => {

        if (task) {
            setFormValues({
                title: task.title || '',
                description: task.description || '',
                status: task.status || 'pending',
                dueDate: task.dueDate
                    ? new Date(task.dueDate).toISOString().split('T')[0]
                    : ''
            })
        } else {
            setFormValues({
                title: '',
                description: '',
                status: 'pending',
                dueDate: ''
            })
        }

        setValidationError(null)

    }, [task, open])


    const handleInputChange = (e) => {
        const { name, value } = e.target

        setFormValues({
            ...formValues,
            [name]: value
        })
    }


    const handleStatusChange = (value) => {

        setFormValues({
            ...formValues,
            status: value
        })

    }


    const handleCancel = () => {
        onOpenChange?.(false)
    }


    const queryClient = useQueryClient()


    const createTaskMutation = useMutation({

        mutationFn: async (taskData) => {

            const response = await api.post('/tasks', taskData)

            return response.data
        },


        onSuccess: (data) => {

            console.log("Task created successfully:", data)

            queryClient.invalidateQueries({
                queryKey: ['tasks']
            })

            onOpenChange?.(false)

            setFormValues({
                title: '',
                description: '',
                status: 'pending',
                dueDate: ''
            })

        },


        onError: (error) => {

            console.error("Error creating task:", error)

            setValidationError(
                error?.response?.data?.message || "Something went wrong"
            )

        }

    })


    const handleSubmit = (e) => {

        e.preventDefault()


        if (!formValues.title) {

            setValidationError("Title is required")

            return
        }


        const taskData = {

            title: formValues.title.trim(),

            description: formValues.description.trim() || '',

            status: formValues.status,

            dueDate: formValues.dueDate
                ? new Date(formValues.dueDate).toISOString()
                : null

        }


        createTaskMutation.mutate(taskData)

    }


    const isLoading = createTaskMutation.isPending


    return (

        <Dialog open={open} onOpenChange={onOpenChange}>

            <DialogContent className="sm:max-w-[500px]">

                <DialogHeader>

                    <DialogTitle>
                        {task ? "Update Task" : "Create Task"}
                    </DialogTitle>


                    <DialogDescription>
                        Fill in the details below to create a new task.
                    </DialogDescription>

                </DialogHeader>


                <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                >


                    {validationError && (

                        <p className="text-sm text-red-500">
                            {validationError}
                        </p>

                    )}



                    <div className="space-y-2">

                        <Label htmlFor="title">
                            Title
                        </Label>


                        <Input

                            id="title"

                            name="title"

                            type="text"

                            value={formValues.title}

                            onChange={handleInputChange}

                            placeholder="Enter task title"

                            required

                        />

                    </div>



                    <div className="space-y-2">

                        <Label htmlFor="description">
                            Description
                        </Label>


                        <Textarea

                            id="description"

                            name="description"

                            value={formValues.description}

                            onChange={handleInputChange}

                            placeholder="Enter task description"

                        />

                    </div>




                    <div className="space-y-2">

                        <Label>
                            Status
                        </Label>


                        <Select

                            value={formValues.status}

                            onValueChange={handleStatusChange}

                        >

                            <SelectTrigger>

                                <SelectValue placeholder="Select status" />

                            </SelectTrigger>


                            <SelectContent>

                                {TASK_STATUSES.map((status) => (

                                    <SelectItem
                                        key={status.value}
                                        value={status.value}
                                    >

                                        {status.label}

                                    </SelectItem>

                                ))}

                            </SelectContent>


                        </Select>


                    </div>




                    <div className="space-y-2">

                        <Label htmlFor="dueDate">
                            Due Date
                        </Label>


                        <Input

                            id="dueDate"

                            name="dueDate"

                            type="date"

                            value={formValues.dueDate}

                            onChange={handleInputChange}

                        />

                    </div>




                    <DialogFooter>


                        <Button

                            type="button"

                            variant="outline"

                            onClick={handleCancel}

                        >

                            Cancel

                        </Button>



                        <Button

                            type="submit"

                            disabled={isLoading}

                        >

                            {isLoading ? (

                                <span className="flex items-center gap-2">

                                    <Loader className="h-4 w-4 animate-spin" />

                                    Creating...

                                </span>

                            ) : (

                                "Create Task"

                            )}

                        </Button>


                    </DialogFooter>


                </form>


            </DialogContent>


        </Dialog>

    )
}


export default TaskForm