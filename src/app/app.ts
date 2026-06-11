import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  newTodo = signal('')
  btn = signal('Add')
  todos = signal<{ text: string, done: boolean }[]>([])
  editIndex = signal<number>(Number(-1))
  isDark = signal(false);

  toggleTheme() {
    this.isDark.update(v => !v);
  }
  addTodo() {
    const text = this.newTodo().trim();

    if (text === '') {
      return;
    }
    if (this.btn() === 'Edit') {
      if (this.editIndex() === -1) {
        this.btn.set('Add')
        return;
      }
      this.todos.update(list =>
        list.map((item, i) =>
          i === this.editIndex() ?
            { ...item, text: text } : item
        )
      )
      this.btn.set('Add')
      return;
    }

    this.todos.update(list => [...list, { text, done: false }])

    this.newTodo.set('')
  }

  toggleTodo(index: number) {
    this.todos.update((list) =>
      list.map((item, i) =>
        i === index ? { ...item, done: !item.done } : item
      ))
  }

  deleteTodo(index: number) {
    this.todos.update(list =>
      list.filter((_, i) => i !== index)
    )
  }

  editTodo(index: number) {
    this.btn.set('Edit')
    this.editIndex.set(Number(index))
    const text = this.todos().find((_, i) => i === index)?.text || '';
    this.newTodo.set(text);
  }


}
