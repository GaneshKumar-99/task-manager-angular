import { Component } from '@angular/core';
import { TaskFormat } from 'src/app/types/task-format';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.css'],
})
export class MainComponent {
  tasks: TaskFormat[] = [];
  activeTab: 'All' | 'Completed' | 'Pending' = 'All';
  selectedTask: TaskFormat | null = null;
  showModal = false;

  onAddTask(taskInput: any) {
    if (!taskInput.value.trim()) {
      alert('Please enter a task');
      return;
    }
    this.tasks.push({
      title: taskInput.value,
      completed: false,
    });
    taskInput.reset();
  }

  setTab(tab: 'All' | 'Completed' | 'Pending') {
    this.activeTab = tab;
  }

  get filteredTask() {
    if (this.activeTab === 'Pending') {
      return this.tasks.filter((task) => !task.completed);
    }
    if (this.activeTab === 'Completed') {
      return this.tasks.filter((task) => task.completed);
    }

    return this.tasks;
  }

  askComplete(task: TaskFormat) {
    this.selectedTask = task;
    this.showModal = true;
  }

  confirmComplete() {
    if (this.selectedTask) {
      this.selectedTask.completed = true;
    }
    this.closeModal();
  }

  closeModal(){
    this.showModal = false;
    this.selectedTask = null;
  }

  deleteTask(task: TaskFormat) {
    this.tasks = this.tasks.filter((t) => t !== task);
  }
}
