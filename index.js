const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');

    function addTask() {
      const taskText = taskInput.value.trim();//it will remove extra spaces in a text
      if (taskText === '') return;

      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = taskText;

      // Actions container
      const actions = document.createElement('div');
      actions.classList.add('actions');

      // Complete button
      const completeBtn = document.createElement('button');
      completeBtn.textContent = "✔";
      completeBtn.onclick = () => li.classList.toggle('completed');

      // Edit button
      const editBtn = document.createElement('button');
      editBtn.textContent = "✎";
      editBtn.onclick = () => {
        const newTask = prompt("Edit task:", span.textContent);
        if (newTask) span.textContent = newTask;
      };

      // Delete button
      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = "✖";
      deleteBtn.classList.add('delete');
      deleteBtn.onclick = () => li.remove();

      actions.appendChild(completeBtn);
      actions.appendChild(editBtn);
      actions.appendChild(deleteBtn);

      li.appendChild(span);
      li.appendChild(actions);

      taskList.appendChild(li);
      taskInput.value = '';
    }