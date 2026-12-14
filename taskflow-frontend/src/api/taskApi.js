
import { request } from './http'

function toDashboardTask(task) {
  return {
    ...task,
    course: task.subject,
    deadline: task.deadline.slice(0, 10),
  }
}

function toApiTask(task) {
  const { course, ...fields } = task
  return { ...fields, subject: course }
}

export async function getTasks(token) {
  const tasks = await request('/tasks', { token })
  return tasks.map(toDashboardTask)
}

export async function createTask(task, token) {
  const createdTask = await request('/tasks', {
    method: 'POST',
    token,
    body: toApiTask(task),
  })
  return toDashboardTask(createdTask)
}

export async function updateTask(id, task, token) {
  const updatedTask = await request(`/tasks/${id}`, {
    method: 'PATCH',
    token,
    body: toApiTask(task),
  })
  return toDashboardTask(updatedTask)
}

export async function deleteTask(id, token) {
  return request(`/tasks/${id}`, {
    method: 'DELETE',
    token,
  })
}
