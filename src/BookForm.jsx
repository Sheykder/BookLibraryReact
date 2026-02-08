/*
1. Створити "Бібліотеку книг".
2. Використовувати декілька компонентів (їх кількість ви визначаєте самостійно). 
Кожен компонент, повинен знаходитись в окремому файлі!!! Використовуйте CSS модулі
3. Має бути можливість додавати, видаляти книги.
4. Має бути можливість фільтрувати та сортувати по ознакам (хочаб за однією ознакою).
5. Додати валідацію у формі.

Можна використовувати як controlled так і uncontolled inputs.
Старайтесь не плодити багато useState в формі
*/
import { useState } from 'react'

export default function BookForm({ onAdd }) {
  const [form, setForm] = useState({
    title: '',
    author: '',
    year: ''
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.title || !form.author || !form.year) {
      alert('Заповніть всі поля!')
      return
    }

    if (isNaN(form.year) || form.year < 0) {
      alert('Рік має бути числом')
      return
    }

    onAdd({
      id: Date.now(),
      title: form.title,
      author: form.author,
      year: Number(form.year)
    })

    setForm({ title: '', author: '', year: '' })
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" value={form.title} onChange={handleChange} placeholder="Назва" />
      <input name="author" value={form.author} onChange={handleChange} placeholder="Автор" />
      <input name="year" value={form.year} onChange={handleChange} placeholder="Рік" />
      <button>Додати</button>
    </form>
  )
}


