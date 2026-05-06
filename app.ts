import { PeopleAccount } from "./class/PeopleAccount"
import { CompanyAccount } from "./class/CompanyAccount"
import { PlusAccount } from "./class/PlusAccount"

// PeopleAccount
const peopleAccount = new PeopleAccount(123456789, 'Gabriel', 1)

console.log(peopleAccount.deposit(100))
peopleAccount.getBalance()

console.log(peopleAccount.withdraw(50))
peopleAccount.getBalance()

// CompanyAccount
const companyAccount = new CompanyAccount('DIO Company', 2)

console.log(companyAccount.deposit(200))
companyAccount.getBalance()

console.log(companyAccount.getLoan(1000))
companyAccount.getBalance()

// PlusAccount
const plusAccount = new PlusAccount('Gabriel Plus', 3)

console.log(plusAccount.deposit(100))
plusAccount.getBalance()

console.log(plusAccount.withdraw(30))
plusAccount.getBalance()