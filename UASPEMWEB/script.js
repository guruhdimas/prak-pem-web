/* =========================================
   ASTERA PRO
   Financial Intelligence Dashboard
========================================= */


let transactions = 
JSON.parse(
    localStorage.getItem("astera_transactions")
) || [];



let financeChart;



// =========================================
// SAVE DATA
// =========================================

function saveData(){

    localStorage.setItem(
        "astera_transactions",
        JSON.stringify(transactions)
    );

}





// =========================================
// ADD TRANSACTION
// =========================================


function addTransaction(){


    let name =
    document.getElementById("name").value;


    let type =
    document.getElementById("type").value;


    let amount =
    Number(
        document.getElementById("amount").value
    );


    let category =
    document.getElementById("category").value;


    let date =
    document.getElementById("date").value;


    let note =
    document.getElementById("note").value;



    if(name === "" || amount <= 0){

        alert("Mohon isi data transaksi!");

        return;

    }



    let data = {


        id: Date.now(),


        name:name,


        type:type,


        amount:amount,


        category:category,


        date:date,


        note:note


    };



    transactions.push(data);



    saveData();


    clearForm();


    render();


}





// =========================================
// CLEAR FORM
// =========================================


function clearForm(){


    document.getElementById("name").value="";

    document.getElementById("amount").value="";

    document.getElementById("note").value="";


}






// =========================================
// DELETE TRANSACTION
// =========================================


function deleteTransaction(id){


    transactions = transactions.filter(
        item => item.id !== id
    );


    saveData();


    render();


}





// =========================================
// EDIT TRANSACTION
// =========================================


function editTransaction(id){


    let item =
    transactions.find(
        data => data.id === id
    );



    document.getElementById("name").value =
    item.name;


    document.getElementById("type").value =
    item.type;


    document.getElementById("amount").value =
    item.amount;


    document.getElementById("category").value =
    item.category;


    document.getElementById("date").value =
    item.date;


    document.getElementById("note").value =
    item.note;



    deleteTransaction(id);


}







// =========================================
// RENDER TABLE
// =========================================


function render(){


    let list =
    document.getElementById("list");


    list.innerHTML="";



    let keyword =
    document
    .getElementById("search")
    .value
    .toLowerCase();



    let filter =
    document
    .getElementById("filter")
    .value;





    let result =
    transactions.filter(item=>{


        let searchMatch =
        item.name
        .toLowerCase()
        .includes(keyword);



        let filterMatch =
        filter === "all"
        ?
        true
        :
        item.type === filter;



        return searchMatch && filterMatch;


    });







    result.forEach(item=>{


        list.innerHTML += `


        <tr>


        <td>
        ${item.name}
        </td>



        <td>
        ${item.type}
        </td>



        <td>
        Rp ${item.amount.toLocaleString("id-ID")}
        </td>



        <td>
        ${item.category}
        </td>



        <td>
        ${item.date}
        </td>



        <td>


        <button 
        class="edit"
        onclick="editTransaction(${item.id})">

        Edit

        </button>



        <button 
        class="delete"
        onclick="deleteTransaction(${item.id})">

        Delete

        </button>


        </td>



        </tr>


        `;



    });



    updateDashboard();


}







// =========================================
// UPDATE DASHBOARD
// =========================================


function updateDashboard(){


    let income = 0;

    let expense = 0;



    transactions.forEach(item=>{


        if(item.type === "income"){


            income += item.amount;


        }
        else{


            expense += item.amount;


        }


    });




    let balance =
    income - expense;



    let saving =
    income === 0
    ?
    0
    :
    Math.round(
        (balance/income)*100
    );






    document.getElementById("income")
    .innerHTML =
    "Rp " + income.toLocaleString("id-ID");



    document.getElementById("expense")
    .innerHTML =
    "Rp " + expense.toLocaleString("id-ID");



    document.getElementById("balance")
    .innerHTML =
    "Rp " + balance.toLocaleString("id-ID");



    document.getElementById("saving")
    .innerHTML =
    saving + "%";



    updateChart();



}







// =========================================
// CHART
// =========================================


function updateChart(){


    let income = 0;

    let expense = 0;



    transactions.forEach(item=>{


        if(item.type==="income")

            income += item.amount;


        else

            expense += item.amount;



    });




    let ctx =
    document.getElementById(
        "financeChart"
    );



    if(financeChart){

        financeChart.destroy();

    }





    financeChart = new Chart(ctx,{


        type:"doughnut",



        data:{


            labels:[

                "Income",

                "Expense"

            ],



            datasets:[{


                data:[

                    income,

                    expense

                ],



                borderWidth:1


            }]


        },



        options:{


            responsive:true,


            plugins:{


                legend:{


                    labels:{


                        color:"white"


                    }


                }


            }


        }



    });



}








// =========================================
// EXPORT CSV
// =========================================


function exportCSV(){



    if(transactions.length===0){


        alert(
            "Belum ada transaksi"
        );


        return;


    }



    let csv =

    "Name,Type,Amount,Category,Date\n";




    transactions.forEach(item=>{


        csv +=

        `${item.name},${item.type},${item.amount},${item.category},${item.date}\n`;


    });





    let blob =
    new Blob(
        [csv],
        {
            type:"text/csv"
        }
    );



    let url =
    URL.createObjectURL(blob);



    let link =
    document.createElement("a");



    link.href=url;



    link.download =
    "ASTERA_Financial_Report.csv";



    link.click();



}







// =========================================
// RESET DATA
// =========================================


function clearAllData(){



    let confirmDelete =
    confirm(
        "Hapus semua data transaksi?"
    );



    if(confirmDelete){


        transactions=[];


        saveData();


        render();



        alert(
            "Data berhasil dihapus"
        );


    }


}







// =========================================
// SIDEBAR ACTIVE MENU
// =========================================


document
.querySelectorAll(".menu-link")
.forEach(link=>{


    link.addEventListener(
        "click",
        function(){


            document
            .querySelectorAll(".menu-link")
            .forEach(item=>{


                item.classList.remove(
                    "active"
                );


            });



            this.classList.add(
                "active"
            );



        }
    );


});






// INITIAL LOAD

render();