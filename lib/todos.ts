import { Todo } from "@/types/todo";

const STORAGE_KEY = "simple-todo.tasks";
const EMPTY_TODOS: Todo[] = [];
const listeners = new Set<() => void>();
let cachedRaw = "";
let cachedTodos: Todo[] = EMPTY_TODOS;

function isTodo(value: unknown): value is Todo {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === "string" &&
    typeof candidate.title === "string" &&
    typeof candidate.completed === "boolean" &&
    typeof candidate.createdAt === "string" &&
    typeof candidate.updatedAt === "string"
  );
}

export function normalizeTitle(title: string) {
  return title.trim().replace(/\s+/g, " ");
}

export function isValidTitle(title: string) {
  return normalizeTitle(title).length > 0;
}

export function loadTodos(): Todo[] {
  if (typeof window === "undefined") {
    return EMPTY_TODOS;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    cachedRaw = "";
    cachedTodos = EMPTY_TODOS;
    return cachedTodos;
  }

  if (raw === cachedRaw) {
    return cachedTodos;
  }

  try {
    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      cachedRaw = "";
      cachedTodos = EMPTY_TODOS;
      return cachedTodos;
    }

    cachedRaw = raw;
    cachedTodos = parsed.filter(isTodo);
    return cachedTodos;
  } catch {
    cachedRaw = "";
    cachedTodos = EMPTY_TODOS;
    return cachedTodos;
  }
}

export function saveTodos(todos: Todo[]) {
  if (typeof window === "undefined") {
    return;
  }

  const raw = JSON.stringify(todos);
  cachedRaw = raw;
  cachedTodos = todos;
  window.localStorage.setItem(STORAGE_KEY, raw);
}

function emitChange() {
  listeners.forEach((listener) => listener());
}

export function createTodo(title: string): Todo {
  const now = new Date().toISOString();

  return {
    id: crypto.randomUUID(),
    title: normalizeTitle(title),
    completed: false,
    createdAt: now,
    updatedAt: now,
  };
}

export function updateTodoTitle(todos: Todo[], id: string, title: string): Todo[] {
  const normalizedTitle = normalizeTitle(title);

  return todos.map((todo) =>
    todo.id === id
      ? { ...todo, title: normalizedTitle, updatedAt: new Date().toISOString() }
      : todo,
  );
}

export function toggleTodoStatus(todos: Todo[], id: string): Todo[] {
  return todos.map((todo) =>
    todo.id === id
      ? {
          ...todo,
          completed: !todo.completed,
          updatedAt: new Date().toISOString(),
        }
      : todo,
  );
}

export function removeTodo(todos: Todo[], id: string): Todo[] {
  return todos.filter((todo) => todo.id !== id);
}

export function subscribeToTodos(listener: () => void) {
  listeners.add(listener);

  if (typeof window === "undefined") {
    return () => {
      listeners.delete(listener);
    };
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      listener();
    }
  };

  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

export function getTodosSnapshot() {
  return loadTodos();
}

export function getTodosServerSnapshot() {
  return EMPTY_TODOS;
}

export function addTodo(title: string) {
  const nextTodos = [createTodo(title), ...loadTodos()];
  saveTodos(nextTodos);
  emitChange();
}

export function editTodo(id: string, title: string) {
  const nextTodos = updateTodoTitle(loadTodos(), id, title);
  saveTodos(nextTodos);
  emitChange();
}

export function toggleTodo(id: string) {
  const nextTodos = toggleTodoStatus(loadTodos(), id);
  saveTodos(nextTodos);
  emitChange();
}

export function deleteTodo(id: string) {
  const nextTodos = removeTodo(loadTodos(), id);
  saveTodos(nextTodos);
  emitChange();
}
