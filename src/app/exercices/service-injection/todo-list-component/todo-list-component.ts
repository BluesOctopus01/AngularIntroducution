import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductComponentService } from '../../../services/product-component-service/product-component-service';
import { Todo } from '../../../interface/todos';

@Component({
  imports: [],
  selector: 'app-todo-list-component',
  styleUrl: './todo-list-component.css',
  templateUrl: './todo-list-component.html',
})
export class TodoListComponent implements OnInit {
  readonly todoService = inject(ProductComponentService);
  readonly listTodos = signal<Todo[]>([]);
  readonly chargement = signal(false);

  ngOnInit(): void {
    void this.chargerTodos();
  }

  async chargerTodos(): Promise<void> {
    this.chargement.set(true);

    try {
      const todos = await this.todoService.getTodos();
      this.listTodos.set(todos);
    } finally {
      this.chargement.set(false);
    }
  }

  async modifierEtat(id: number, completed: boolean): Promise<void> {
    this.listTodos.update((taches) =>
      taches.map((tache) => (tache.id === id ? { ...tache, completed } : tache)),
    );
    await this.todoService.modifierEtatTodo(id, completed);
  }
}
