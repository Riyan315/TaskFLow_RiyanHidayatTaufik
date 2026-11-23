
const API_URL = 'http://localhost:3000/tasks'

export async function getTasks() {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Gagal mengambil data tugas')
  }

  return response.json()
}

export async function createTask(task) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(task),
  })

  if (!response.ok) {
    throw new Error('Gagal menambahkan tugas')
  }

  return response.json()
}

export async function updateTask(id, task) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(task),
  })

  if (!response.ok) {
    throw new Error('Gagal memperbarui tugas')
  }

  return response.json()
}

export async function deleteTask(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    throw new Error('Gagal menghapus tugas')
  }

  return response.json()
}
