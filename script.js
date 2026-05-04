 const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');
    const taskCount = document.getElementById('taskCount');
    const filterAll = document.getElementById('filterAll');
    const filterActive = document.getElementById('filterActive');
    const filterCompleted = document.getElementById('filterCompleted');
    const clearCompletedBtn = document.getElementById('clearCompleted');

    let tasks = [];
    let currentFilter = 'All';


    document.addEventListener('DOMContentLoaded', loadTasks);

    function saveTasks() {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function loadTasks() {
      const storedTasks = localStorage.getItem('tasks');
      if (storedTasks) tasks = JSON.parse(storedTasks);
      applyFilter();
    }

    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', e => {
      if (e.key === 'Enter') addTask();
    });

    function addTask() {
      const text = taskInput.value.trim();
      if (!text) return;
      const task = { id: Date.now(), text, completed: false };
      tasks.push(task);
      taskInput.value = '';
      saveTasks();
      applyFilter();
    }

    function showTasks(filteredTasks) {
      taskList.innerHTML = '';
      if (filteredTasks.length === 0) {
        taskList.innerHTML = '<li>Your to-do list is empty!</li>';
        taskCount.textContent = '0 items left';
        return;
      }
      filteredTasks.forEach(task => {
        const li = document.createElement('li');
        if (task.completed) li.classList.add('completed');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => toggleTask(task.id));

        const span = document.createElement('span');
        span.textContent = task.text;

        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.addEventListener('click', () => deleteTask(task.id));

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(delBtn);
        taskList.appendChild(li);
      });
      updateTaskCount();
    }

    function toggleTask(id) {
      tasks = tasks.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      );
      saveTasks();
      applyFilter();
    }

    function deleteTask(id) {
      tasks = tasks.filter(t => t.id !== id);
      saveTasks();
      applyFilter();
    }

    function updateTaskCount() {
      const activeCount = tasks.filter(t => !t.completed).length;
      taskCount.textContent = `${activeCount} items left`;
    }

    function applyFilter() {
      let filteredTasks = [];
      if (currentFilter === 'All') filteredTasks = tasks;
      else if (currentFilter === 'Active')
        filteredTasks = tasks.filter(t => !t.completed);
      else if (currentFilter === 'Completed')
        filteredTasks = tasks.filter(t => t.completed);

      showTasks(filteredTasks);
    }

    filterAll.addEventListener('click', () => {
      currentFilter = 'All';
      applyFilter();
    });
    filterActive.addEventListener('click', () => {
      currentFilter = 'Active';
      applyFilter();
    });
    filterCompleted.addEventListener('click', () => {
      currentFilter = 'Completed';
      applyFilter();
    });

    clearCompletedBtn.addEventListener('click', () => {
      tasks = tasks.filter(t => !t.completed);
      saveTasks();
      applyFilter();
    });
  
