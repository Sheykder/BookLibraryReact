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
export default function FilterSort({ onFilter, onSort }) {
  return (
    <>
      <input
        placeholder="Пошук за назвою"
        onChange={(e) => onFilter(e.target.value)}
      />

      <select onChange={(e) => onSort(e.target.value)}>
        <option value="title">Назва</option>
        <option value="author">Автор</option>
        <option value="year">Рік</option>
      </select>
    </>
  )
}



