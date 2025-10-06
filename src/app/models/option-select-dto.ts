export class optionselectdto{
        value: number;
        text: string;
  
        constructor(
            value: number = 0,
            text: string = '',
        ) {
            this.value = value;
            this.text = text;
        }
    }