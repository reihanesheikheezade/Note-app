function TodoList() {
  return (
    <div className="bg-bodyColor-100 w-96 p-4 space-y-4 mt-6">
      <h1 className="text-2xl font-bold text-primaryColor">Todolist</h1>
      <div className="flex flex-col gap-y-3">
        <span className="text-primaryColor block text-left">Filter by status</span>
        <select className="w-52 px-1.5 py-1.5 bg-transparent text-primaryColor border-2 border-primaryColor rounded-lg">
          <option selected value="all">
            All
          </option>
          <option value="completed">Completed</option>
          <option value="uncompleted">Uncompleted</option>
        </select>
      </div>
    </div>
  );
}

export default TodoList;
