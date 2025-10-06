export class fileprocessdto {
  id: number;
  fileName: string;
  records: number;
  status: string;
  success: boolean;
  constructor(
    id: number = 0,
    fileName: string = '',
    records: number = 0,
    status: string = '',
    success: boolean = false
  ) {
    this.id = id;
    this.fileName = fileName;
    this.records = records;
    this.status = status;
    this.success = success;
  }
}
