 function get_data(){
             let using_data = JSON.parse(localStorage.getItem("collection")) || [];
             
             var tbody = document.getElementById('table_body');
             tbody.innerHTML = "";
             
             using_data.forEach((item,index)=>{

                 var table_row=document.createElement("tr");

                 var td_si_no=document.createElement("td");
                 td_si_no.innerHTML=index+1;

                 var td_user_name=document.createElement("td");
                  td_user_name.innerHTML=item.user_name;

                 var td_company_name=document.createElement("td");
                 td_company_name.innerHTML=item.company_name;

                  var td_date_from=document.createElement("td");
                  td_date_from.innerHTML=item.date;

                  var td_date_to=document.createElement("td");
                  td_date_to.innerHTML=item.date;

                  var td_product_name=document.createElement("td");
                   td_product_name.innerHTML= `
                                        Veg: ${item.veg}kg,
                                        Plastic: ${item.plastic}kg,
                                        Bottle: ${item.bottle}kg
                                    `;

                 table_row.append(td_si_no);
                 table_row.append(td_user_name);
                 table_row.append(td_company_name);
                 table_row.append(td_date_from);
                 table_row.append(td_date_to);
                 table_row.append(td_product_name);

                tbody.append(table_row);

             })  

        }
window.onload = get_data;

function filter_data_name() {
    const input = document.getElementById("search_input").value.toLowerCase();
    const rows = document.querySelectorAll("#table_body tr");

    rows.forEach(row => {
        const userName = row.children[1].innerText.toLowerCase();

        if (userName.includes(input)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}
function filter_data_company() {
    const input = document.getElementById("company_input").value.toLowerCase();
    const rows = document.querySelectorAll("#table_body tr");

    rows.forEach(row => {
        const companyName = row.children[2].innerText.toLowerCase();

        if (companyName.includes(input)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}