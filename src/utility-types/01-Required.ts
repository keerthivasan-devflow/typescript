interface Todo {
  title: string;
  description: string;
  completed: boolean;
  createdAt: number;
}

type TodoPreview = Required<Todo>;

let todo: TodoPreview = {
  title: "The Jungle Book",
  description: "It describes nature of wild-life animals",
  completed: true,
  createdAt: Date.now(),
};
