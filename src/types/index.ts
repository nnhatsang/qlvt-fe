export interface ChildProps {
  children: React.ReactNode;
}

export interface IError extends Error {
  response: { data: { code: string; message: string } };
}
