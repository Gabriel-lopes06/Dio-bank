import { DioAccount } from "./DioAccount"

export class PlusAccount extends DioAccount{
    
constructor(name: string, accountNumber: number){
   super(name, accountNumber)
}

deposit = (value: number): string => {
    this.validateStatus()
    
    if(value <= 0){
      return('valor inválido')
    }

    this.setBalance(value + 10) 

    return(`você depositou com sucesso.`)
  }
}
