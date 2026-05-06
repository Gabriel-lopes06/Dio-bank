export abstract class DioAccount {
  private name: string
  private readonly accountNumber: number
  private balance: number = 0
  private status: boolean = true

  constructor(name: string, accountNumber: number){
    this.name = name
    this.accountNumber = accountNumber
  }

  setBalance = (value: number): void => {
    this.balance += value
  } 

  setName = (name: string): void => {
    this.name = name
    console.log('Nome alterado com sucesso!')
  }

  getName = (): string => {
    return this.name
  }

  deposit = (value: number): string => {
    this.validateStatus()
    
    if(value <= 0){
      return('valor inválido')
    }

    this.balance += value

    return(`você depositou ${value} reais.`)
  }

  withdraw = (value:number): string => {
    this.validateStatus()
      
    if(value <= 0){
      return('valor de saque inválido')
    }

    if(value > this.balance){
      return('valor de saque maior que saldo bancário')
    }

    this.balance -= value

    return(`você sacou ${value} reais.`)
  }

  getBalance = (): void => {
    console.log(this.balance)
  }
/* troquei o validate status de private para protected, já que eu gostaria que a minha
CompanyAccount só herde o validate status, sem precisar de herdar atributos que não gostaria. */
  protected validateStatus = (): boolean => {
    if (this.status) {
      return this.status
    }

    throw new Error('Conta inválida')
  }
}
