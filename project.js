
// ATM System

let balance = 0;

let setPin = Number(prompt("Set your ATM PIN: "));

console.log("PIN set successfully!");

let enteredPin = Number(prompt("Enter your ATM PIN: "));

if(enteredPin === setPin){

  console.log("PIN verified successfully! Welcome to ATM.");

  // Deposit
  function depositBalance(){
    let amount = Number(prompt("Enter your deposit amount: "));

    if(amount <= 0 || isNaN(amount)){
      console.log("Invalid amount.");
    }
    else{
      balance = balance + amount;
      console.log("Amount deposited successfully!");
    }
  }

  // Withdraw
  function withdrawAmount(){
    let amount = Number(prompt("Enter your withdraw amount: "));

    if(amount <= 0 || isNaN(amount)){
      console.log("Invalid amount.");
    }
    else if(balance < amount){
      console.log("Insufficient balance.");
    }
    else{
      balance = balance - amount;
      console.log(`${amount} withdrawn successfully!`);
      console.log("Your remaining balance is: " + balance);
    }
  }

  // Check Balance
  function checkBalance(){
    console.log("Your current balance is: " + balance);
  }

  console.log("1. Deposit amount");
  console.log("2. Withdraw amount");
  console.log("3. Check balance");
  console.log("4. For exit");

  let choice;

  do{
    choice = Number(prompt("Enter your choice: "));

    switch(choice){

      case 1:{
        depositBalance();
        checkBalance();
        break;
      }

      case 2:{
        withdrawAmount();
        break;
      }

      case 3:{
        checkBalance();
        break;
      }

      case 4:{
        console.log("Thank you for using our ATM!");
        break;
      }

      default:{
        console.log("Invalid choice.");
      }
    }

  }while(choice != 4);

}
else{
  console.log("Incorrect PIN! Access denied.");
}
