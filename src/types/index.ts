export interface User {
  id: string;
  email: string;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  userId: string;
  createdAt: string;
}

export interface AuthResponse {
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
  };
}

export interface UserResponse {
  message: string;
  data: User;
}

export interface PaginatedResponse<T> {
  message: string;
  data: {
    data: T[];
    total: number;
    page: number;
    limit: number;
  };
}

export interface ApiResponse<T> {
  message: string;
  data: T;
}
