import 'bootstrap'
import './style.scss'

const app = document.querySelector('#app')
app.innerHTML = `
  <main class="container">
    <section id="task1" class="card mb-4">
      <div class="card-body">
        <h2 class="h4 card-title mb-3">Завдання 1: Редагування тексту</h2>
        <p class="text-secondary small">Ctrl+E — редагувати, Ctrl+S — зберегти</p>
        <div id="editable-view" class="form-control editable-view" style="">Початковий текст. Натисніть Ctrl+E для редагування.</div>
        <textarea id="editable-edit" class="form-control editable"></textarea>
      </div>
    </section>

    <section id="task2" class="card mb-4">
      <div class="card-body">
        <h2 class="h4 card-title mb-3">Завдання 2: Сортування таблиці</h2>
        <div class="table-responsive">
          <table id="data-table" class="table table-hover align-middle mb-0">
            <thead class="table-light">
              <tr>
                <th scope="col">Ім'я</th>
                <th scope="col">Вік</th>
                <th scope="col">Бал</th>
              </tr>
            </thead>
            <tbody></tbody>
          </table>
        </div>
      </div>
    </section>

    <section id="task3" class="card">
      <div class="card-body">
        <h2 class="h4 card-title mb-3">Завдання 3: Змінний розмір блока</h2>
        <div id="resizable" class="border position-relative p-3 resizable-div" style="">
          <div class="resizable-content">
            Це блок тексту. Потягніть за нижній правий кут.
          </div>
          <span class="resize-handle" aria-hidden="true"></span>
        </div>
      </div>
    </section>
  </main>
`

// Завдання 1: Редагування тексту (Ctrl+E / Ctrl+S)
const editableView = document.getElementById('editable-view')
const editableEdit = document.getElementById('editable-edit')
let isEditing = false

function enterEditMode() {
  if (isEditing) return
  editableEdit.value = editableView.textContent || ''
  editableView.style.display = 'none'
  editableEdit.style.display = 'block'
  editableEdit.focus()
  isEditing = true
}

function saveAndExitEditMode() {
  if (!isEditing) return
  editableView.textContent = editableEdit.value
  editableEdit.style.display = 'none'
  editableView.style.display = 'block'
  isEditing = false
}

document.addEventListener('keydown', (event) => {
  if (!event.ctrlKey) return
  const key = event.key.toLowerCase()
  if (key === 'e') {
    event.preventDefault()
    enterEditMode()
  }
  if (key === 's') {
    event.preventDefault()
    saveAndExitEditMode()
  }
})

// Завдання 2: Сортування таблиці
const tableBody = document.querySelector('#data-table tbody')
const dataRows = [
  { name: 'Олена', age: 28, score: 92 },
  { name: 'Андрій', age: 22, score: 75 },
  { name: 'Марія', age: 31, score: 88 },
  { name: 'Ігор', age: 26, score: 81 },
  { name: 'Світлана', age: 35, score: 95 },
  { name: 'Петро', age: 29, score: 67 },
  { name: 'Наталія', age: 24, score: 72 },
  { name: 'Дмитро', age: 33, score: 90 },
  { name: 'Вікторія', age: 27, score: 84 },
  { name: 'Юрій', age: 30, score: 77 },
  { name: 'Сергій', age: 23, score: 69 },
  { name: 'Оксана', age: 32, score: 91 }
]

function renderTableRows(rows) {
  tableBody.innerHTML = rows.map(r => `
    <tr>
      <td>${r.name}</td>
      <td>${r.age}</td>
      <td>${r.score}</td>
    </tr>
  `).join('')
}

renderTableRows(dataRows)

const tableHead = document.querySelector('#data-table thead')
const sortStateByColumnIndex = {}

function isNumericColumn(values) {
  return values.every(v => v.trim() !== '' && !Number.isNaN(Number(v)))
}

function compareValues(a, b, numeric, asc) {
  if (numeric) {
    const na = Number(a)
    const nb = Number(b)
    return asc ? na - nb : nb - na
  } else {
    const sa = a.toLowerCase()
    const sb = b.toLowerCase()
    return asc ? sa.localeCompare(sb) : sb.localeCompare(sa)
  }
}

tableHead.addEventListener('click', (event) => {
  const th = event.target.closest('th')
  if (!th) return
  const ths = Array.from(th.parentElement.children)
  const columnIndex = ths.indexOf(th)

  const currentRows = Array.from(tableBody.querySelectorAll('tr'))
  const columnValues = currentRows.map(tr => tr.children[columnIndex].textContent || '')
  const numeric = isNumericColumn(columnValues)

  const nextAsc = !(sortStateByColumnIndex[columnIndex] === 'asc')
  sortStateByColumnIndex[columnIndex] = nextAsc ? 'asc' : 'desc'

  currentRows.sort((rowA, rowB) => {
    const a = rowA.children[columnIndex].textContent || ''
    const b = rowB.children[columnIndex].textContent || ''
    return compareValues(a, b, numeric, nextAsc)
  })

  tableBody.innerHTML = ''
  currentRows.forEach(tr => tableBody.appendChild(tr))
})

// Завдання 3: Змінний розмір блока (перетягування за нижній правий кут)
const resizable = document.getElementById('resizable')
const resizeHandle = resizable.querySelector('.resize-handle')

let startX = 0
let startY = 0
let startWidth = 0
let startHeight = 0
let resizing = false

function onMouseMove(event) {
  if (!resizing) return
  const deltaX = event.clientX - startX
  const deltaY = event.clientY - startY
  const newWidth = Math.max(150, startWidth + deltaX)
  const newHeight = Math.max(80, startHeight + deltaY)
  resizable.style.width = newWidth + 'px'
  resizable.style.height = newHeight + 'px'
}

function stopResizing() {
  if (!resizing) return
  resizing = false
  document.removeEventListener('mousemove', onMouseMove)
  document.removeEventListener('mouseup', stopResizing)
  document.body.style.userSelect = ''
  document.body.style.cursor = ''
}

resizeHandle.addEventListener('mousedown', (event) => {
  event.preventDefault()
  const rect = resizable.getBoundingClientRect()
  startX = event.clientX
  startY = event.clientY
  startWidth = rect.width
  startHeight = rect.height
  resizing = true
  document.addEventListener('mousemove', onMouseMove)
  document.addEventListener('mouseup', stopResizing)
  document.body.style.userSelect = 'none'
  document.body.style.cursor = 'se-resize'
})
