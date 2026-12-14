import { useEffect, useRef, useState } from 'react'

const PRIORITIES = ['Rendah', 'Sedang', 'Tinggi']

const EMPTY_FORM = {
  title: '',
  course: '',
  deadline: '',
  priority: 'Sedang',
}

function toFormValues(task) {
  if (!task) return EMPTY_FORM
  return {
    title: task.title,
    course: task.course,
    deadline: task.deadline,
    priority: task.priority,
  }
}

function TaskForm({ initialTask, onSubmit, onCancel }) {
  const isEditing = Boolean(initialTask)
  const [form, setForm] = useState(() => toFormValues(initialTask))
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')

  const formRef = useRef(null)
  const titleRef = useRef(null)
  const courseRef = useRef(null)
  const deadlineRef = useRef(null)

  // Saat masuk mode edit, bawa pengguna ke form dan langsung siap mengetik.
  useEffect(() => {
    if (!isEditing) return
    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    ).matches
    formRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'center',
    })
    titleRef.current?.focus({ preventScroll: true })
  }, [isEditing])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setSubmitError('')
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  // FR-07: tolak field kosong atau hanya spasi
  const validate = () => {
    const next = {}
    if (!form.title.trim()) next.title = 'Judul tugas wajib diisi.'
    if (!form.course.trim()) next.course = 'Mata kuliah wajib diisi.'
    if (!form.deadline.trim()) next.deadline = 'Deadline wajib diisi.'
    return next
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    const firstInvalid = ['title', 'course', 'deadline'].find(
      (field) => nextErrors[field],
    )
    if (firstInvalid) {
      const refs = {
        title: titleRef,
        course: courseRef,
        deadline: deadlineRef,
      }
      refs[firstInvalid].current?.focus()
      return
    }

    setSubmitError('')
    try {
      await onSubmit({
        title: form.title.trim(),
        course: form.course.trim(),
        deadline: form.deadline,
        priority: form.priority,
      })
      if (!isEditing) setForm(EMPTY_FORM)
    } catch (requestError) {
      setSubmitError(requestError.message)
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate ref={formRef}>
      <div className="field">
        <label htmlFor="title">Judul tugas</label>
        <input
          id="title"
          name="title"
          type="text"
          ref={titleRef}
          value={form.title}
          onChange={handleChange}
          placeholder="Contoh: Laporan praktikum React"
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'title-error' : undefined}
        />
        {errors.title && <p className="field__error" id="title-error">{errors.title}</p>}
      </div>

      <div className="field">
        <label htmlFor="course">Mata kuliah</label>
        <input
          id="course"
          name="course"
          type="text"
          ref={courseRef}
          value={form.course}
          onChange={handleChange}
          placeholder="Contoh: Pemrograman Web"
          aria-invalid={Boolean(errors.course)}
          aria-describedby={errors.course ? 'course-error' : undefined}
        />
        {errors.course && <p className="field__error" id="course-error">{errors.course}</p>}
      </div>

      <div className="field">
        <label htmlFor="deadline">Deadline</label>
        <input
          id="deadline"
          name="deadline"
          type="date"
          ref={deadlineRef}
          value={form.deadline}
          onChange={handleChange}
          aria-invalid={Boolean(errors.deadline)}
          aria-describedby={errors.deadline ? 'deadline-error' : undefined}
        />
        {errors.deadline && <p className="field__error" id="deadline-error">{errors.deadline}</p>}
      </div>

      <div className="field">
        <label htmlFor="priority">Prioritas</label>
        <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
          {PRIORITIES.map((level) => (
            <option key={level} value={level}>{level}</option>
          ))}
        </select>
      </div>

      <div className="task-form__actions">
        <button type="submit" className="btn btn--primary">
          {isEditing ? 'Simpan perubahan' : 'Tambah tugas'}
        </button>
        {isEditing && (
          <button type="button" className="btn btn--ghost" onClick={onCancel}>
            Batal
          </button>
        )}
      </div>
      {submitError && <p className="field__error" role="alert">{submitError}</p>}
    </form>
  )
}

export default TaskForm
