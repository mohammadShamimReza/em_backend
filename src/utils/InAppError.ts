
export class InAppError extends Error {
  public status: number;
  constructor(status: number, message: string, stack:string = "") {
    super(message);
    this.status = status;
  }

}