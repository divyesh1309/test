const taskinput = document.getElementById('taskinput');  // Input field for task

const addtask= document.getElementById('addtask'); // Button to add task

const tasklist = document.getElementById('tasklist'); // List to display tasks


// Function to add a task

function addtasktoList() {

    const taskText = taskinput.value.trim(); // Get the input value and trim whitespace

    if (taskText === '') { // Check if the input is empty
        alert('Please enter a task.'); // Alert if empty
        return; // Exit the function
    }

    const listItem = document.createElement('li'); // Create a new list item
    listItem.textContent = taskText; // Set the text of the list item

    const deleteButton = document.createElement('button'); // Create a delete button
    deleteButton.textContent = 'Delete'; // Set button text
    deleteButton.onclick = function() { // Add click event to delete button
        tasklist.removeChild(listItem); // Remove the list item from the task list
    };

    listItem.appendChild(deleteButton); // Append the delete button to the list item
    tasklist.appendChild(listItem); // Append the list item to the task list

    taskinput.value = ''; // Clear the input field after adding the task
}

addtask.addEventListener('click', addtasktoList);