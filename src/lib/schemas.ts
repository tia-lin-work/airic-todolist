// Todo type definitions
export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export interface CreateTodo {
  text: string;
}

// Simple validation functions
export const validateTodo = (text: string): { success: boolean; error?: string } => {
  if (!text || text.trim().length === 0) {
    return { success: false, error: '待辦事項不能為空' };
  }
  return { success: true };
};