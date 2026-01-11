const btn = document.getElementById("add-btn");
const mod = document.getElementById("modal");
const input = document.getElementById("input");
const foot= document.getElementById("footer")

btn.addEventListener("click", () => {
  const inp = input.value.trim();
  if (!inp) return;

  // Task container
  const newDiv = document.createElement("div");
  newDiv.classList.add(
    "flex",
    "items-center",
    "gap-3",
    "bg-white",
    "p-3",
    "rounded-lg",
    "shadow-md",
    "hover:shadow-lg",
    "transition"
  );

  // Checkbox
  const check = document.createElement("input");
  check.type = "checkbox";
  check.classList.add("h-5", "w-5", "cursor-pointer");

  // Task text
  const taskText = document.createElement("span");
  taskText.textContent = inp;
  taskText.contentEditable = "false";
  taskText.classList.add("flex-1", "text-gray-800", "select-none");

  // Checkbox logic
  check.addEventListener("change", () => {
    taskText.classList.toggle("line-through", check.checked);
    taskText.classList.toggle("text-gray-400", check.checked);
    newDiv.classList.toggle("opacity-60", check.checked);
  });

  // Edit button
  let editing = false;
  const edit = document.createElement("button");
  edit.textContent = "✏️";
  edit.classList.add(
    "cursor-pointer",
    "px-2",
    "py-1",
    "rounded",
    "hover:bg-indigo-100",
    "transition"
  );

  edit.addEventListener("click", () => {
    if (!editing) {
      taskText.contentEditable = "true";
      taskText.focus();
      editing = true;
      edit.textContent = "💾";
    } else {
      taskText.contentEditable = "false";
      editing = false;
      edit.textContent = "✏️";
    }
  });

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "❌";
  delBtn.classList.add(
    "text-red-500",
    "hover:text-red-700",
    "px-2",
    "py-1",
    "rounded",
    "hover:bg-red-100",
    "transition",
    "cursor-pointer"
  );

  delBtn.addEventListener("click", () => {
    if (confirm("Delete this task?")) {
      newDiv.remove();
    }
  });

  // Append elements in logical order: checkbox -> task -> edit -> delete
  newDiv.appendChild(check);
  newDiv.appendChild(taskText);
  newDiv.appendChild(edit);
  newDiv.appendChild(delBtn);

  mod.appendChild(newDiv);
  input.value = "";
});

window.addEventListener("load", () => {
  const comms = fetch('https://jsonplaceholder.typicode.com/comments')
  .then((res)=>res.json())
  .then(data=>{data.map((e)=>{
    const showC= document.createElement("span")
    showC.textContent=(e);
    foot.appendChild(showC)
  })})
  

});