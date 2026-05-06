import { DioAccount } from "./DioAccount"

export class CompanyAccount extends DioAccount {

  constructor(name: string, accountNumber: number){
    super(name, accountNumber)
  }

  getLoan = (value: number): string => {
    this.validateStatus()
    
    if(value <= 0){
      throw new Error('valor de empréstimo não disponível')
    }

    this.balance += value

    return('o  valor da requisição do empréstimo já está disponível na sua conta')
}

}
