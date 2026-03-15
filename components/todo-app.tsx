"use client";

import { FormEvent, useState, useSyncExternalStore } from "react";

import {
  addTodo,
  deleteTodo,
  editTodo,
  getTodosServerSnapshot,
  getTodosSnapshot,
  isValidTitle,
  subscribeToTodos,
  toggleTodo,
} from "@/lib/todos";
import { Todo } from "@/types/todo";

export function TodoApp() {
  const todos = useSyncExternalStore(
    subscribeToTodos,
    getTodosSnapshot,
    getTodosServerSnapshot,
  );
  const [newTitle, setNewTitle] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [error, setError] = useState("");

  function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValidTitle(newTitle)) {
      setError("Task title is required.");
      return;
    }

    addTodo(newTitle);
    setNewTitle("");
    setError("");
  }

  function startEditing(todo: Todo) {
    setEditingId(todo.id);
    setEditingTitle(todo.title);
    setError("");
  }

  function cancelEditing() {
    setEditingId(null);
    setEditingTitle("");
  }

  function submitEdit(id: string) {
    if (!isValidTitle(editingTitle)) {
      setError("Task title is required.");
      return;
    }

    editTodo(id, editingTitle);
    cancelEditing();
    setError("");
  }

  return (
    <div className="container py-4 py-md-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10 col-xl-8">
          <div className="mb-4 text-center text-md-start">
            <span className="badge rounded-pill text-bg-primary px-3 py-2 mb-3">
              Local-first task tracking
            </span>
            <h1 className="display-5 fw-semibold mb-2">Simple Todo</h1>
            <p className="text-secondary mb-0">
              Create, update, complete, and remove tasks with status that stays
              clear at a glance.
            </p>
          </div>

          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body p-4">
              <form className="row g-3 align-items-end" onSubmit={handleCreate}>
                <div className="col-12 col-md">
                  <label className="form-label fw-medium" htmlFor="new-task">
                    New task
                  </label>
                  <input
                    id="new-task"
                    className="form-control form-control-lg"
                    value={newTitle}
                    onChange={(event) => setNewTitle(event.target.value)}
                    placeholder="Enter a task title"
                    maxLength={120}
                  />
                </div>
                <div className="col-12 col-md-auto">
                  <button className="btn btn-primary btn-lg w-100 px-4" type="submit">
                    Add Task
                  </button>
                </div>
              </form>

              {error ? (
                <div className="alert alert-danger mt-3 mb-0 py-2" role="alert">
                  {error}
                </div>
              ) : null}
            </div>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-3 px-1">
            <h2 className="h5 mb-0">Tasks</h2>
            <span className="text-secondary small">
              {todos.length} {todos.length === 1 ? "task" : "tasks"}
            </span>
          </div>

          {todos.length === 0 ? (
            <div className="card border-0 shadow-sm">
              <div className="card-body p-5 text-center">
                <div className="display-6 mb-3">No tasks yet</div>
                <p className="text-secondary mb-0">
                  Add your first task above. It will stay saved in this browser.
                </p>
              </div>
            </div>
          ) : (
            <div className="d-grid gap-3">
              {todos.map((todo) => {
                const isEditing = editingId === todo.id;

                return (
                  <div
                    key={todo.id}
                    className={`card border-0 shadow-sm todo-card ${
                      todo.completed ? "todo-card-completed" : "todo-card-active"
                    }`}
                  >
                    <div className="card-body p-3 p-md-4">
                      <div className="d-flex flex-column flex-md-row gap-3 justify-content-between align-items-md-start">
                        <div className="d-flex align-items-start gap-3 flex-grow-1">
                          <div className="pt-1">
                            <input
                              className="form-check-input todo-checkbox"
                              type="checkbox"
                              checked={todo.completed}
                              onChange={() => toggleTodo(todo.id)}
                              aria-label={`Mark ${todo.title} as ${
                                todo.completed ? "active" : "completed"
                              }`}
                            />
                          </div>

                          <div className="flex-grow-1">
                            <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                              <span
                                className={`badge ${
                                  todo.completed ? "text-bg-success" : "text-bg-warning"
                                }`}
                              >
                                {todo.completed ? "Completed" : "Active"}
                              </span>
                              <span className="text-secondary small">
                                Updated{" "}
                                {new Date(todo.updatedAt).toLocaleString(undefined, {
                                  dateStyle: "medium",
                                  timeStyle: "short",
                                })}
                              </span>
                            </div>

                            {isEditing ? (
                              <form
                                className="d-flex flex-column gap-2"
                                onSubmit={(event) => {
                                  event.preventDefault();
                                  submitEdit(todo.id);
                                }}
                              >
                                <input
                                  className="form-control"
                                  value={editingTitle}
                                  onChange={(event) =>
                                    setEditingTitle(event.target.value)
                                  }
                                  maxLength={120}
                                  autoFocus
                                />
                                <div className="d-flex flex-wrap gap-2">
                                  <button className="btn btn-primary btn-sm" type="submit">
                                    Save
                                  </button>
                                  <button
                                    className="btn btn-outline-secondary btn-sm"
                                    type="button"
                                    onClick={cancelEditing}
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </form>
                            ) : (
                              <>
                                <h3
                                  className={`h5 mb-1 ${
                                    todo.completed ? "text-decoration-line-through" : ""
                                  }`}
                                >
                                  {todo.title}
                                </h3>
                                <p className="text-secondary mb-0 small">
                                  {todo.completed
                                    ? "This task is finished."
                                    : "This task still needs attention."}
                                </p>
                              </>
                            )}
                          </div>
                        </div>

                        {!isEditing ? (
                          <div className="d-flex flex-row flex-md-column gap-2">
                            <button
                              className="btn btn-outline-primary btn-sm"
                              type="button"
                              onClick={() => startEditing(todo)}
                            >
                              Edit
                            </button>
                            <button
                              className="btn btn-outline-danger btn-sm"
                              type="button"
                              onClick={() => deleteTodo(todo.id)}
                            >
                              Delete
                            </button>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-4 small text-secondary text-center text-md-start">
            Tasks are saved in your browser using local storage.
          </div>
        </div>
      </div>
    </div>
  );
}
