function show(id){
 document.querySelectorAll(".page").forEach(p=>p.style.display="none");
 document.getElementById(id).style.display="block";
}

// EMPLOYEE
async function addEmployee(){
 await addDoc(collection(db,"employees"),{
   name:empName.value,
   desig:empDesig.value,
   salary:empSalary.value
 });
 alert("Saved");
}

// ATTENDANCE
async function saveAttendance(){
 await addDoc(collection(db,"attendance"),{
   date:attDate.value,
   emp:attEmp.value,
   status:attStatus.value
 });
}

// PAYROLL
function calcDays(){
 let d1=new Date(pFrom.value);
 let d2=new Date(pTo.value);
 pDays.value=((d2-d1)/(1000*60*60*24))+1;
}

function calcSalary(){
 let per=pSalary.value/30;
 let gross=per*pDays.value;
 pNet.value=(gross+Number(pAllow.value||0)-Number(pAdv.value||0)).toFixed(0);
}

async function savePayroll(){
 await addDoc(collection(db,"payroll"),{
   name:pName.value,
   days:pDays.value,
   net:pNet.value
 });
}

// PRODUCTION
async function saveProduction(){
 await addDoc(collection(db,"production"),{
   date:prodDate.value,
   eggs:eggs.value,
   feed:feed.value,
   mort:mort.value
 });
}

// INVENTORY
async function addInventory(){
 await addDoc(collection(db,"inventory"),{
   item:itemName.value,
   qty:qty.value
 });
}

// SALES
async function saveSale(){
 let total = saleQty.value * saleRate.value;

 await addDoc(collection(db,"sales"),{
   item:saleItem.value,
   qty:saleQty.value,
   rate:saleRate.value,
   total:total
 });
}

// EXPENSES
async function saveExpense(){
 await addDoc(collection(db,"expenses"),{
   type:expType.value,
   amt:expAmt.value
 });
}